import { Component, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/globals.css';
import App from './App.jsx';

class RootErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-black p-6 text-center text-zinc-100">
          <h1 className="font-display text-2xl font-bold text-white">
            HARISHKUMAR R
          </h1>
          <p className="mt-2 font-mono text-xs text-sky-400">
            {this.state.error.message || 'Something went wrong loading the scene.'}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-5 rounded-full border border-white/20 px-5 py-2 font-mono text-xs uppercase hover:bg-white/10"
          >
            Reload
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RootErrorBoundary>
      <App />
    </RootErrorBoundary>
  </StrictMode>
);
