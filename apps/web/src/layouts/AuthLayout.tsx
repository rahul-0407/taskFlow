import type { ReactNode } from "react";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen w-full bg-light-surface-muted text-light-on-surface font-body flex items-center justify-center p-gutter-lg">
      <div className="w-full max-w-md bg-light-surface rounded-2xl border border-light-outline/60 p-gutter-xl flex flex-col gap-gutter-xl">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center gap-gutter-md">
          <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-charcoal-sidebar text-on-charcoal-sidebar">
            <span className="w-7 h-7 rounded-full bg-lime-accent text-on-lime-accent flex items-center justify-center">
              <span
                className="material-symbols-outlined text-title-md"
                style={{ fontVariationSettings: "'FILL' 1" }}
                aria-hidden="true"
              >
                layers
              </span>
            </span>
            <span className="font-headline text-title-md">TaskFlow</span>
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              {title}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-muted">
              {subtitle}
            </p>
          </div>
        </div>

        {children}

        <div className="pt-gutter-md border-t border-light-outline/60 text-center font-body text-body-md text-light-on-surface-muted">
          {footer}
        </div>
      </div>
    </div>
  );
}
