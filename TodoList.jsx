import { useState, useEffect } from 'react';

// TodoCard Component - Separate component as required
function TodoCard({ userId, title, completed }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-3 border-l-4 border-blue-500 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-gray-500 mb-1">User ID: {userId}</p>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          completed 
            ? 'bg-green-100 text-green-700' 
            : 'bg-yellow-100 text-yellow-700'
        }`}>
          {completed ? 'Completed' : 'Pending'}
        </span>
      </div>
    </div>
  );
}

// TodosList Component - The main component that fetches and displays todos
function TodosList() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch first 15 todos
    fetch('https://jsonplaceholder.typicode.com/todos')
      .then(response => response.json())
      .then(data => {
        const first15Todos = data.slice(0, 15);
        setTodos(first15Todos);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching todos:', error);
        setLoading(false);
      });

    // Cleanup function
    return () => {
      alert('cleanup worked');
    };
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl font-semibold text-gray-700">Loading todos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Todo List</h1>
          <p className="text-gray-600">First 15 todos from API</p>
        </div>
        
        <div className="bg-gray-50 rounded-xl p-6">
          {todos.map((todo) => (
            <TodoCard 
              key={todo.id}
              userId={todo.userId}
              title={todo.title}
              completed={todo.completed}
            />
          ))}
        </div>
        
        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Total Todos: {todos.length}</p>
        </div>
      </div>
    </div>
  );
}

// Main App Component with Unmount Button
export default function App() {
  const [showTodos, setShowTodos] = useState(true);

  const unmountTodos = () => {
    setShowTodos(false);
  };

  return (
    <div className="min-h-screen">
      {showTodos ? (
        <div>
          <div className="fixed top-4 right-4 z-10">
            <button 
              onClick={unmountTodos}
              className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Unmount Todos
            </button>
          </div>
          <TodosList />
        </div>
      ) : (
        <div className="flex items-center justify-center min-h-screen bg-gray-900">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-white mb-4">TodosList Component Unmounted</h2>
            <p className="text-xl text-gray-300 mb-6">Check the alert that appeared!</p>
            <button 
              onClick={() => setShowTodos(true)}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Mount Todos Again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
