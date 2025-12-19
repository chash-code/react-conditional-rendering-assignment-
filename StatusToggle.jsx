import { useState } from 'react';

// ComponentA - Shows when status is true
function ComponentA() {
  return (
    <div className="bg-green-100 border-2 border-green-500 rounded-lg p-8 text-center">
      <h2 className="text-3xl font-bold text-green-700 mb-2">Component A</h2>
      <p className="text-xl text-green-600">Status is TRUE</p>
    </div>
  );
}

// ComponentB - Shows when status is false
function ComponentB() {
  return (
    <div className="bg-red-100 border-2 border-red-500 rounded-lg p-8 text-center">
      <h2 className="text-3xl font-bold text-red-700 mb-2">Component B</h2>
      <p className="text-xl text-red-600">Status is FALSE</p>
    </div>
  );
}

// Main Component
export default function StatusToggle() {
  const [status, setStatus] = useState(false);

  const toggleStatus = () => {
    setStatus(!status);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 to-purple-600">
      <div className="bg-white rounded-2xl shadow-2xl p-10 max-w-md w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Status Toggle
        </h1>
        
        <div className="mb-6">
          <div className="bg-gray-100 rounded-lg p-4 mb-4 text-center">
            <p className="text-sm text-gray-600 mb-1">Current Status:</p>
            <p className="text-2xl font-bold text-gray-800">
              {status ? 'TRUE' : 'FALSE'}
            </p>
          </div>
          
          {status ? <ComponentA /> : <ComponentB />}
        </div>
        
        <button 
          onClick={toggleStatus}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg"
        >
          Toggle Status
        </button>
      </div>
    </div>
  );
}
