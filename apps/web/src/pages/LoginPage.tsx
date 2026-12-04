import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginSchema } from "@taskflow/shared";
import { useAuth } from "../features/auth/AuthContext";
import { AuthLayout } from "../layouts/AuthLayout";
import { ApiClientError } from "../lib/api";

interface FieldErrors {
  email?: string;
  password?: string;
}

export function LoginPage() {
  const { login, networkError } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (field === "email" && !nextErrors.email) {
          nextErrors.email = issue.message;
        }
        if (field === "password" && !nextErrors.password) {
          nextErrors.password = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      await login(parsed.data);
      navigate("/", { replace: true });
    } catch (error) {
      if (error instanceof ApiClientError) {
        setFormError(error.message);
      } else {
        setFormError("Unable to sign in. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const displayError = formError ?? networkError;

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue tracking your tasks and time."
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link
            to="/signup"
            className="font-label text-label-lg text-light-on-surface underline decoration-lime-accent decoration-2 underline-offset-4 hover:opacity-80"
          >
            Create one
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-gutter-lg">
        {displayError ? (
          <div
            role="alert"
            className="rounded-lg bg-status-pending-bg text-on-status-pending-bg px-gutter-md py-gutter-sm font-body text-body-md flex items-center gap-gutter-sm"
          >
            <span
              className="material-symbols-outlined text-title-md shrink-0"
              aria-hidden="true"
            >
              error
            </span>
            <span>{displayError}</span>
          </div>
        ) : null}

        <div className="flex flex-col gap-gutter-xs">
          <label
            htmlFor="login-email"
            className="font-label text-label-lg text-light-on-surface"
          >
            Email
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            disabled={isSubmitting}
            aria-invalid={Boolean(fieldErrors.email)}
            className="w-full rounded-lg border border-light-outline bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-muted focus:border-charcoal-sidebar focus:ring-charcoal-sidebar disabled:opacity-60"
          />
          {fieldErrors.email ? (
            <p className="font-body text-body-sm text-on-status-pending-bg">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <label
            htmlFor="login-password"
            className="font-label text-label-lg text-light-on-surface"
          >
            Password
          </label>
          <input
            id="login-password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            disabled={isSubmitting}
            aria-invalid={Boolean(fieldErrors.password)}
            className="w-full rounded-lg border border-light-outline bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-muted focus:border-charcoal-sidebar focus:ring-charcoal-sidebar disabled:opacity-60"
          />
          {fieldErrors.password ? (
            <p className="font-body text-body-sm text-on-status-pending-bg">
              {fieldErrors.password}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-gutter-xs w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <span
                className="w-4 h-4 rounded-full border-2 border-light-on-primary/30 border-t-light-on-primary animate-spin"
                aria-hidden="true"
              />
              <span>Signing in...</span>
            </>
          ) : (
            <span>Sign In</span>
          )}
        </button>
      </form>
    </AuthLayout>
  );
}
