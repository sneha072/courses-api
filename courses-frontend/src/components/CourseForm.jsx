import React, { useEffect, useState } from 'react';
import api from '../api';

export default function CourseForm({ onCourseAdded }) {
  const [title, setTitle] = useState('');
  const [courseId, setCourseId] = useState('');
  const [description, setDescription] = useState('');
  const [prereqs, setPrereqs] = useState([]);
  const [availableCourses, setAvailableCourses] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/courses')
      .then(res => setAvailableCourses(res.data))
      .catch(() => setAvailableCourses([]));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const payload = {
        title,
        courseId,
        description,
        prerequisites: prereqs.map(id => ({ courseId: id }))
      };
      await api.post('/courses', payload);
      setTitle('');
      setCourseId('');
      setDescription('');
      setPrereqs([]);
      onCourseAdded && onCourseAdded();
    } catch (err) {
      setError(err.response?.data || 'Failed to add course');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-xl mx-auto mb-10 p-8 bg-white/80 backdrop-blur-md shadow-xl rounded-2xl border border-pink-100"
    >
      <h2 className="text-3xl font-semibold mb-6 text-gray-800 text-center">🎓 Add New Course</h2>

      {error && <p className="text-red-600 mb-4 text-sm font-medium text-center">{error}</p>}

      <div className="mb-5">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Course ID</label>
        <input
          className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-400"
          value={courseId}
          onChange={e => setCourseId(e.target.value)}
          placeholder="e.g. CS101"
          required
        />
      </div>

      <div className="mb-5">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
        <input
          className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-400"
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="e.g. Introduction to Java"
          required
        />
      </div>

      <div className="mb-5">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
        <textarea
          className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-pink-400"
          value={description}
          onChange={e => setDescription(e.target.value)}
          rows={4}
          placeholder="Brief description of the course"
          required
        />
      </div>

      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">Prerequisites</label>
        <select
          multiple
          className="w-full px-4 py-2 border border-gray-300 rounded-lg h-32 focus:outline-none focus:ring-2 focus:ring-pink-400"
          value={prereqs}
          onChange={e => {
            const selected = Array.from(e.target.selectedOptions).map(o => o.value);
            setPrereqs(selected);
          }}
        >
          {availableCourses.map(c => (
            <option key={c.courseId} value={c.courseId}>
              {c.courseId} — {c.title}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="w-full bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-lg font-semibold tracking-wide transition"
      >
        ➕ Add Course
      </button>
    </form>
  );
}
