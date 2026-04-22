import React from 'react';
import { Link } from "react-router";

const Errorpage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-indigo-500 to-purple-600 text-white px-4">
      <div className="text-center">

        {/* 404 Text */}
        <h1 className="text-8xl font-extrabold mb-4 animate-pulse">
          404
        </h1>

        {/* Message */}
        <h2 className="text-2xl md:text-3xl font-semibold mb-2">
          Oops! Page not found
        </h2>

        <p className="mb-6 text-lg text-gray-200">
          The page you are looking for doesn't exist or has been moved.
        </p>

        {/* Button */}
        <Link
          to="/"
          className="inline-block px-6 py-3 bg-white text-indigo-600 font-semibold rounded-full shadow-lg hover:bg-gray-100 transition"
        >
          ⬅ Go Back Home
        </Link>

      </div>
    </div>
  );
};

export default Errorpage;