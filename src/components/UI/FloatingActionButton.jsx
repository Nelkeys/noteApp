import React from 'react';
import { FaPlus } from 'react-icons/fa'; // ✅ react-icons
import { useNavigate } from 'react-router-dom';

const FloatingActionButton = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate('/create')}
      className="fixed bottom-6 right-6 w-14 h-14 bg-primary-600 hover:bg-primary-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center sm:hidden animate-scale-in z-50"
    >
      <FaPlus className="h-6 w-6" />
    </button>
  );
};

export default FloatingActionButton;
