'use client';

import { ReactNode } from 'react';
import { useUser } from '@/contexts/UserContext';
import { LogIn, User } from 'lucide-react';

interface ProtectedRouteProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export function ProtectedRoute({ children, fallback }: ProtectedRouteProps) {
  const { isAuthenticated, user } = useUser();

  if (!isAuthenticated) {
    return fallback || (
      <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
            <User className="h-10 w-10 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-4">Authentication Required</h2>
          <p className="text-gray-400 mb-6">
            You need to be signed in to access this feature. Please sign in to continue.
          </p>
          <button className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-6 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105">
            <LogIn className="h-5 w-5" />
            <span>Sign In</span>
          </button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
} 