import React, { useState } from 'react';
import api from '../api';

export default function CourseInstanceForm({ onInstanceAdded }) {
  const [courseId, setCourseId] = useState('');
  const [courseyear, setYear] = useState('');
  const [semester, setSemester] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!courseId || !courseyear || !semester) {
      setMessage('❌ Please fill all fields.');
      return;
    }

    api.post(`/instances?courseId=${courseId}&courseyear=${courseyear}&semester=${semester}`)
      .then(() => {
        setMessage('✅ Course instance created successfully!');
        setCourseId('');
        setYear('');
        setSemester('');
        if (onInstanceAdded) onInstanceAdded();
      })
      .catch(err => {
        console.error(err);
        setMessage('❌ Error creating course instance');
      });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto mb-10 p-8 bg-white/80 backdrop-blur-md shadow-xl rounded-2xl border border-pink-100"
    >
      <h2 className="text-3xl font-semibold mb-6 text-gray-800 text-center">📅 Add Course Instance</h2>

      {message && (
        <p className={`mb-4 text-sm font-medium text-center ${
          message.startsWith('✅') ? 'text-green-600' : 'text-red-600'
        }`}>
          {message}
        </p>
      )}

      <div className="mb-5">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Course ID</label>
        <input
          type="text"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-400"
          value={courseId}
          onChange={(e) => setCourseId(e.target.value)}
          placeholder="e.g., JAVA101"
          required
        />
      </div>

      <div className="mb-5">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Year</label>
        <input
          type="number"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-400"
          value={courseyear}
          onChange={(e) => setYear(e.target.value)}
          placeholder="e.g., 2025"
          required
        />
      </div>

      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Semester</label>
        <input
          type="number"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-400"
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          placeholder="e.g., 1"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-lg font-semibold transition"
      >
        ➕ Create Instance
      </button>
    </form>
  );
}
