import type { ReactNode } from "react";
import { ErrorBoundary, type FallbackProps } from "react-error-boundary";

function logError(error: unknown, info: { componentStack?: string | null }) {
  console.error("[ErrorBoundary]", error, info.componentStack);
}

function getMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function PageFallback({ error }: FallbackProps) {
  return (
    <div
      role="alert"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 px-6 bg-background text-foreground font-geist select-none"
    >
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-4xl font-bold">
          Something broke<span className="text-muted-foreground">.</span>
        </h1>
        <p className="text-muted-foreground max-w-md text-pretty">
          The page hit an unexpected error.<br />Reloading sometimes fixes it.
        </p>
      </div>

      {import.meta.env.DEV && (
        <pre className="max-w-[min(42rem,100%)] overflow-x-auto rounded-md bg-muted px-4 py-3 text-sm text-muted-foreground">
          {getMessage(error)}
        </pre>
      )}

      <button
        type="button"
        onClick={() => window.location.reload()}
        className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        Reload
      </button>
    </div>
  );
}

export function PageErrorBoundary({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary FallbackComponent={PageFallback} onError={logError}>
      {children}
    </ErrorBoundary>
  );
}

export function CursorErrorBoundary({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary
      fallback={null}
      onError={(error, info) => {
        document.documentElement.classList.add("native-cursor");
        logError(error, info);
      }}
    >
      {children}
    </ErrorBoundary>
  );
}
