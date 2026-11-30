import React, { Component, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  registerSW({ immediate: true });
}

interface ErrorBoundaryState {
  error: Error | null;
}

class AppErrorBoundary extends Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  declare props: Readonly<{ children: React.ReactNode }>;
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  handleResetAndReload = () => {
    try {
      const keys = Object.keys(window.localStorage).filter((k) => k.startsWith('stgt_'));
      for (const key of keys) {
        window.localStorage.removeItem(key);
      }
    } catch {
      // ignore storage errors
    }
    window.location.reload();
  };

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen bg-[#FBF9F5] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 flex items-center justify-center p-6">
          <div className="max-w-lg w-full rounded-2xl bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 p-6 space-y-4">
            <h1 className="font-serif text-xl font-semibold">Unable to render page</h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              A runtime error occurred while loading the application. Clearing cached local study
              state and reloading usually resolves stale browser data issues.
            </p>
            <pre className="text-xs font-mono bg-[#F7F5F0] dark:bg-slate-950 border border-stone-200 dark:border-slate-800 rounded-lg p-3 overflow-x-auto text-rose-700 dark:text-rose-400">
              {this.state.error.message || String(this.state.error)}
            </pre>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={this.handleResetAndReload}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white transition-colors cursor-pointer"
              >
                Clear Local Cache &amp; Reload
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-4 py-2 text-xs font-medium rounded-lg border border-stone-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-stone-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Reload
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>
  </StrictMode>,
);
