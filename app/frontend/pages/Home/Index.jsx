import React from "react";

export default function Index({ message }) {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-indigo-600 mb-4">Home Page</h1>
      <p className="text-lg mb-4">{message}</p>
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-2">Congratulations!</h2>
        <p>
          You have successfully set up a Rails application with:
        </p>
        <ul className="list-disc ml-6 mt-2">
          <li>Inertia.js for SPA navigation</li>
          <li>React for UI components</li>
          <li>Vite for fast bundling</li>
          <li>Tailwind CSS for styling</li>
        </ul>
      </div>
    </div>
  );
}