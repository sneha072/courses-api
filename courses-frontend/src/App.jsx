import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import CourseForm from './components/CourseForm';
import CourseList from './components/CourseList';
import CourseInstanceForm from './components/CourseInstanceForm';
import CourseInstanceList from './components/CourseInstanceList';

import './App.css';
import './index.css';

export default function App() {
  const [refreshCourses, setRefreshCourses] = useState(0);
  const [refreshInstances, setRefreshInstances] = useState(0);

  return (
    <Router>
      {/* Beautiful Gradient Background */}
      <div className="min-h-screen bg-gradient-to-br from-yellow-100 via-pink-200 to-pink-300">

        {/* Elegant Navbar with Glass Effect */}
        <nav className="bg-white/60 backdrop-blur-md shadow-md px-8 py-4 flex justify-between items-center rounded-b-xl">
          <h1 className="text-2xl font-bold text-gray-800">🎓 Course Portal</h1>
          <div className="space-x-6 text-md font-medium">
            <Link to="/" className="text-gray-700 hover:text-pink-600 transition">Course Management</Link>
            <Link to="/instances" className="text-gray-700 hover:text-pink-600 transition">Instance Management</Link>
          </div>
        </nav>

        {/* Main Content */}
        <main className="p-6 max-w-4xl mx-auto">
          <Routes>
            <Route
              path="/"
              element={
                <div className="bg-white bg-opacity-80 p-6 rounded-lg shadow-lg mt-6">
                  <h2 className="text-2xl font-semibold text-gray-800 mb-4">📘 Course Management</h2>
                  <CourseForm onCourseAdded={() => setRefreshCourses(r => r + 1)} />
                  <hr className="my-6 border-gray-300" />
                  <CourseList key={refreshCourses} />
                </div>
              }
            />
            <Route
              path="/instances"
              element={
                <div className="bg-white bg-opacity-80 p-6 rounded-lg shadow-lg mt-6">
                  <h2 className="text-2xl font-semibold text-gray-800 mb-4">📅 Course Instance Management</h2>
                  <CourseInstanceForm onInstanceAdded={() => setRefreshInstances(r => r + 1)} />
                  <hr className="my-6 border-gray-300" />
                  <CourseInstanceList key={refreshInstances} />
                </div>
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
