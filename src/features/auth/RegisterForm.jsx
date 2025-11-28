import React from 'react';
import { FcGoogle } from "react-icons/fc";
import { Link } from 'react-router-dom';

const RegisterForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Register attempt');
  };

  return (
    <div className="w-full max-w-3xl bg-white p-8 min-h-96 rounded-lg shadow-xl">
      <h2 className="text-2xl font-semibold text-center mb-1">Register</h2>
      <p className="text-center text-gray-600 mb-6">
        Already registered?{' '}
        <Link to="/login" className="text-blue-600 hover:text-blue-700 font-medium">Login</Link>
      </p>

      {/* Only Google option as requested */}
      <div className="flex flex-col items-center gap-4">
        <button type="button" className="w-64 flex items-center justify-center border border-gray-300 text-gray-700 font-medium text-sm py-3 rounded-full hover:bg-gray-50 transition duration-150 ease-in-out shadow-sm space-x-2">
          <FcGoogle size={22} />
          <span>Continue with Google</span>
        </button>

        <div className="flex items-center w-full max-w-xs my-4">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="px-3 text-gray-500 text-sm">or</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>

        <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
          <input type="email" placeholder="Enter email address" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-500" />
          <button type="submit" className="w-full bg-blue-600 text-white font-medium text-sm py-3 rounded-full hover:bg-blue-700 transition duration-150 ease-in-out shadow-md">
            Continue with email
          </button>
        </form>
      </div>

      <div className="text-center mt-8 text-xs text-gray-500">
        By registering you agree to Frontiers Terms and Conditions and Frontiers Privacy Policy
      </div>
    </div>
  );
};

export default RegisterForm;