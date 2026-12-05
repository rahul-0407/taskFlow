import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { ActiveTimerDto, TimeLogDto } from "@taskflow/shared";
import { ApiClientError, timerApi } from "../../lib/api";
import {
  calculateElapsedSeconds,
  formatElapsedHHMMSS,
} from "../../lib/formatDuration";
import { useAuth } from "../auth/AuthContext";

interface ActiveTimerContextValue {
  activeTimer: ActiveTimerDto | null;
  isLoading: boolean;
  isStarting: boolean;
  isStopping: boolean;
  error: string | null;
  lastStoppedLog: TimeLogDto | null;
  timerRevision: number;
  clearError: () => void;
  refreshActiveTimer: () => Promise<void>;
  startTimer: (taskId: string) => Promise<ActiveTimerDto | null>;
  stopTimer: (taskId?: string) => Promise<TimeLogDto | null>;
}

const ActiveTimerContext = createContext<ActiveTimerContextValue | null>(null);
const ActiveTimerElapsedContext = createContext<number>(0);

export function ActiveTimerProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading: isAuthLoading, refreshUser } = useAuth();

  const [activeTimer, setActiveTimer] = useState<ActiveTimerDto | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isStarting, setIsStarting] = useState<boolean>(false);
  const [isStopping, setIsStopping] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [lastStoppedLog, setLastStoppedLog] = useState<TimeLogDto | null>(null);
  const [timerRevision, setTimerRevision] = useState<number>(0);

  const isStartingRef = useRef(false);
  const isStoppingRef = useRef(false);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const refreshActiveTimer = useCallback(async () => {
    if (!isAuthenticated) {
      setActiveTimer(null);
      setElapsedSeconds(0);
      return;
    }

    setIsLoading(true);
    try {
      const response = await timerApi.getActive();
      const timer = response.data;
      setActiveTimer(timer);
      setElapsedSeconds(timer ? calculateElapsedSeconds(timer.startTime) : 0);
      setError(null);
    } catch (err) {
      if (err instanceof ApiClientError) {
        if (err.status === 401) {
          setActiveTimer(null);
          setElapsedSeconds(0);
          await refreshUser();
          return;
        }
        // Preserve any existing activeTimer state on network/5xx errors
        setError(err.message);
      } else {
        setError("Failed to load active timer.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated, refreshUser]);

  // Hydrate when auth finishes and user is authenticated; clear on logout
  useEffect(() => {
    if (isAuthLoading) {
      return;
    }

    if (!isAuthenticated) {
      setActiveTimer(null);
      setElapsedSeconds(0);
      setError(null);
      setLastStoppedLog(null);
      setIsLoading(false);
      return;
    }

    void refreshActiveTimer();
  }, [isAuthLoading, isAuthenticated, refreshActiveTimer]);

  // Single 1s interval + background-tab visibility/focus resync
  useEffect(() => {
    if (!activeTimer) {
      setElapsedSeconds(0);
      return;
    }

    const syncElapsed = () => {
      setElapsedSeconds(calculateElapsedSeconds(activeTimer.startTime));
    };

    syncElapsed();
    const intervalId = window.setInterval(syncElapsed, 1000);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        syncElapsed();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("focus", syncElapsed);

    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("focus", syncElapsed);
    };
  }, [activeTimer]);

  const startTimer = useCallback(
    async (taskId: string): Promise<ActiveTimerDto | null> => {
      if (isStartingRef.current || isStoppingRef.current) {
        return null;
      }

      if (activeTimer) {
        setError(
          "An active timer is already running. Stop it before starting another."
        );
        return null;
      }

      isStartingRef.current = true;
      setIsStarting(true);
      setError(null);

      try {
        const response = await timerApi.start(taskId);
        const timer = response.data;
        setActiveTimer(timer);
        setElapsedSeconds(calculateElapsedSeconds(timer.startTime));
        setTimerRevision((rev) => rev + 1);
        return timer;
      } catch (err) {
        if (err instanceof ApiClientError) {
          if (err.status === 401) {
            await refreshUser();
            return null;
          }
          if (err.status === 409) {
            await refreshActiveTimer();
          }
          setError(err.message);
        } else {
          setError("Unable to start timer. Please try again.");
        }
        return null;
      } finally {
        isStartingRef.current = false;
        setIsStarting(false);
      }
    },
    [activeTimer, refreshActiveTimer, refreshUser]
  );

  const stopTimer = useCallback(
    async (taskId?: string): Promise<TimeLogDto | null> => {
      const targetTaskId = taskId ?? activeTimer?.taskId;
      if (!targetTaskId || isStoppingRef.current || isStartingRef.current) {
        return null;
      }

      isStoppingRef.current = true;
      setIsStopping(true);
      setError(null);

      try {
        const response = await timerApi.stop(targetTaskId);
        const stoppedLog = response.data;
        setActiveTimer(null);
        setElapsedSeconds(0);
        setLastStoppedLog(stoppedLog);
        setTimerRevision((rev) => rev + 1);
        return stoppedLog;
      } catch (err) {
        if (err instanceof ApiClientError) {
          if (err.status === 401) {
            await refreshUser();
            return null;
          }
          if (err.status === 409) {
            await refreshActiveTimer();
          }
          setError(err.message);
        } else {
          setError("Unable to stop timer. Please try again.");
        }
        return null;
      } finally {
        isStoppingRef.current = false;
        setIsStopping(false);
      }
    },
    [activeTimer, refreshActiveTimer, refreshUser]
  );

  const value = useMemo<ActiveTimerContextValue>(
    () => ({
      activeTimer,
      isLoading,
      isStarting,
      isStopping,
      error,
      lastStoppedLog,
      timerRevision,
      clearError,
      refreshActiveTimer,
      startTimer,
      stopTimer,
    }),
    [
      activeTimer,
      isLoading,
      isStarting,
      isStopping,
      error,
      lastStoppedLog,
      timerRevision,
      clearError,
      refreshActiveTimer,
      startTimer,
      stopTimer,
    ]
  );

  return (
    <ActiveTimerContext.Provider value={value}>
      <ActiveTimerElapsedContext.Provider value={elapsedSeconds}>
        {children}
      </ActiveTimerElapsedContext.Provider>
    </ActiveTimerContext.Provider>
  );
}

export function useActiveTimer(): ActiveTimerContextValue {
  const context = useContext(ActiveTimerContext);
  if (!context) {
    throw new Error("useActiveTimer must be used within an ActiveTimerProvider");
  }
  return context;
}

export function useActiveTimerElapsed(): number {
  return useContext(ActiveTimerElapsedContext);
}

export function ActiveTimerElapsedText() {
  const elapsedSeconds = useActiveTimerElapsed();
  return <>{formatElapsedHHMMSS(elapsedSeconds)}</>;
}
