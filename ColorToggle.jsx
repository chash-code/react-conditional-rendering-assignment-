import { useState } from 'react';

export default function ColorToggle() {
  const [isRed, setIsRed] = useState(true);

  const toggleColor = () => {
    setIsRed(!isRed);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="bg-white rounded-2xl shadow-2xl p-10 max-w-md w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Color Toggle Demo
        </h1>
        
        {/* Colored Div - Using conditional inline styling */}
        <div 
          style={{
            backgroundColor: isRed ? 'red' : 'blue',
            color: 'white',
            transition: 'all 0.3s ease'
          }}
          className="rounded-xl p-12 mb-8 text-center shadow-lg"
        >
          <p className="text-3xl font-bold mb-2">
            {isRed ? 'RED' : 'BLUE'}
          </p>
          <p className="text-lg">
            Click the button to toggle color
          </p>
        </div>
        
        {/* Alternative: Using conditional className */}
        {/* 
        <div 
          className={`rounded-xl p-12 mb-8 text-center shadow-lg text-white ${
            isRed ? 'bg-red-500' : 'bg-blue-500'
          }`}
        >
          <p className="text-3xl font-bold mb-2">
            {isRed ? 'RED' : 'BLUE'}
          </p>
          <p className="text-lg">
            Click the button to toggle color
          </p>
        </div>
        */}
        
        <button 
          onClick={toggleColor}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
        >
          Toggle Color
        </button>
        
        <p className="mt-4 text-center text-sm text-gray-600">
          Current: <span className="font-bold">{isRed ? 'Red' : 'Blue'}</span>
        </p>
      </div>
    </div>
  );
}
