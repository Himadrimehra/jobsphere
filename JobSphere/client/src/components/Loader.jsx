import React from 'react';

const Loader = () => {
  return (
    <div className="flex justify-center items-center py-8">
      <div className="relative">
        {/* Spinning circle */}
        <div className="loader ease-linear rounded-full border-4 border-t-4 border-gray-200 h-16 w-16"></div>
        {/* Pulsing background effect */}
        <div className="absolute inset-0 rounded-full bg-blue-400 opacity-20 animate-ping"></div>
      </div>
    </div>
  );
};

export default Loader;
