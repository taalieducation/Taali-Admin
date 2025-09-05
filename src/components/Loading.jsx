import React from 'react';

const Loading = () => {

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 flex items-center justify-center p-8">
      <div className="max-w-md w-full text-center">
        
        {/* Logo spinner */}
        <div className="relative mb-12">
          <div className="w-20 h-20 mx-auto">
            <img 
              src="/LogoIcon.png" 
              alt="Loading..." 
              className="w-full h-full object-contain animate-spin"
            />
          </div>
        </div>

        {/* Simple messaging */}
        <div className="space-y-6">
          <h2 className="text-2xl font-light text-slate-800 tracking-wide">
            Loading
          </h2>
          
          {/* Subtle encouragement */}
          <p className="text-slate-600 text-sm font-light leading-relaxed">
            We're crafting the perfect experience for you
          </p>
        </div>
        
      </div>
    </div>
  );
};

export default Loading;