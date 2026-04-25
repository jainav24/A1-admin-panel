import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-bg-primary text-white p-8 text-center font-inter">
          <div className="glass-card p-12 max-w-lg border-danger/20 shadow-2xl shadow-danger/5">
            <div className="w-20 h-20 bg-danger/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl text-danger">⚠️</span>
            </div>
            <h1 className="text-3xl font-black mb-4 uppercase tracking-tighter">System Crash Detected</h1>
            <p className="text-text-secondary mb-8 leading-relaxed">
              An unexpected error occurred in the management console. Our engineers have been notified.
            </p>
            <div className="bg-black/40 p-4 rounded-xl mb-8 text-left overflow-auto max-h-40 border border-white/5">
               <code className="text-xs text-danger/80">{this.state.error?.toString()}</code>
            </div>
            <button 
              onClick={() => window.location.reload()}
              className="w-full btn-primary py-4 uppercase tracking-widest font-black"
            >
              Restart Console
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
