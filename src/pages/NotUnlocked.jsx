import React from 'react';
import { Lock } from 'lucide-react';

const NotUnlocked = ({ pageName }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-8">
      <div className="text-center">
        <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-gray-100 mb-6">
          <Lock className="h-12 w-12 text-gray-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          {pageName} - Not Unlocked Yet
        </h2>
        <p className="text-gray-600 max-w-md">
          This section is currently locked and under development. Please check back later or contact your administrator for access.
        </p>
      </div>
    </div>
  );
};

export default NotUnlocked;