'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex items-center justify-center h-full py-20">
      <div className="text-center max-w-md">
        <h2 className="text-xl font-semibold mb-4">Something went wrong</h2>
        <p className="text-red-600 mb-6">
          {error.message || 'Failed to load notes'}
        </p>
        <button
          onClick={() => reset()}
          className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
        >
          Try again
        </button>
      </div>
    </div>
  );
}