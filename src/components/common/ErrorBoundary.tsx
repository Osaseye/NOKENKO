import React, { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { Button } from '@/components/common/Button';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className='flex flex-col items-center justify-center min-h-screen bg-[#f6f7f8] p-6 text-center font-display'>
          <div className='size-24 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-8 border border-red-200 shadow-sm'>
            <span className='material-symbols-outlined text-5xl'>error</span>
          </div>
          <h1 className='text-3xl font-bold text-[#0e171b] mb-4'>Something went wrong</h1>
          <p className='text-[#4e7f97] mb-8 max-w-md text-lg'>
            An unexpected error occurred. You can try refreshing the page or navigating back to safety.
          </p>
          <div className='flex gap-4'>
              <Button onClick={() => window.location.reload()} variant='primary'>
                Refresh Page
              </Button>
              <Button onClick={() => window.location.href = '/'} variant='outline'>
                Return Home
              </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
