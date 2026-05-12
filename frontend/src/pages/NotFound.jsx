import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh]">
      <AlertTriangle size={64} className="text-amber-500 mb-6" />
      <h1 className="text-4xl font-bold text-slate-100 mb-4">404 - Page Not Found</h1>
      <p className="text-slate-400 mb-8 text-center max-w-md">
        The energy sector you are looking for does not exist or has been disconnected from the grid.
      </p>
      <Link 
        to="/" 
        className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg font-medium transition-colors"
      >
        Return to Dashboard
      </Link>
    </div>
  );
}
