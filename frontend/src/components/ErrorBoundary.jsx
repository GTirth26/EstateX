import React from 'react';
import { FiAlertTriangle, FiRefreshCw, FiHome } from 'react-icons/fi';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("EstateX AI Error Boundary caught an exception:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  handleGoHome = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#07111f] text-white flex flex-col justify-center items-center p-6 font-mono">
          <div className="max-w-md w-full p-8 rounded-3xl bg-[#101d30] border border-blue-400/30 text-center space-y-6 shadow-2xl backdrop-blur-xl">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-400/30 text-amber-400 flex items-center justify-center mx-auto text-3xl">
              <FiAlertTriangle />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] text-blue-400 uppercase tracking-widest block font-bold">System Self-Healing Alert</span>
              <h1 className="text-2xl font-extrabold uppercase font-display text-white">EstateX AI Recovery Interface</h1>
              <p className="text-xs text-gray-300 leading-relaxed">
                An unexpected component exception occurred. The platform isolated the anomaly to prevent data corruption.
              </p>
            </div>

            {this.state.error?.message && (
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-left font-mono text-[10px] text-rose-300 break-words">
                <strong>Diagnostic Signal:</strong> {this.state.error.message}
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <button
                onClick={this.handleReset}
                className="flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <FiRefreshCw size={14} /> Try Again
              </button>
              <button
                onClick={this.handleGoHome}
                className="flex-1 py-3 px-4 rounded-xl bg-white/5 border border-white/15 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <FiHome size={14} /> Return Home
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
