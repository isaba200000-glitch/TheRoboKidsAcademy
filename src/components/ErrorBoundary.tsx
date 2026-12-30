import { Component, type ErrorInfo, type ReactNode } from 'react';

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F6F7FA] px-6 py-16">
          <div className="max-w-lg w-full bg-white border border-[#D9DEE7] rounded-lg p-8 text-center">
            <h1 className="text-2xl font-bold text-[#101C35] mb-3">
              Something went wrong
            </h1>
            <p className="text-sm text-[#26354D] mb-6 leading-relaxed">
              We encountered an unexpected problem while rendering this page. Please reload to continue browsing Robo Kids Academy.
            </p>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#101C35] bg-[#C5A15B] hover:bg-[#B58F48] rounded-md transition-colors"
            >
              Return to Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
