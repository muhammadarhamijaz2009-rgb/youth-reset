import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RefreshCw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _errorInfo: ErrorInfo) {
    // Error handled gracefully by fallback UI
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-canvas px-6 py-16 text-center text-ink">
          <div className="max-w-md rounded-2xl border border-outline-variant bg-surface p-8 shadow-card">
            <p className="font-display text-sm font-bold tracking-[0.06em] text-primary">
              YOUTH RESET
            </p>
            <h1 className="mt-3 font-display text-2xl font-bold text-ink">
              Something went wrong displaying this page
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Please reload the page to return to the website. If the issue continues, navigate back
              to the home page.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-container"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Reload page</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
