import React, { useState } from 'react';
import api from '../api';

export default function CourseInstanceList() {
  const [courseyear, setCourseyear] = useState('');
  const [semester, setSemester] = useState('');
  const [instances, setInstances] = useState([]);
  const [error, setError] = useState('');

  const fetchInstances = async () => {
    if (!courseyear || !semester) {
      setError('❌ Please enter both course year and semester.');
      return;
    }

    try {
      // 🔥 CORRECT URL — matches Spring Boot controller
      const res = await api.get(`/instances/${courseyear}/${semester}`);

      setInstances(res.data);
      setError('');
    } catch (err) {
      console.error(err);
      setError('❌ Failed to fetch instances');
      setInstances([]);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-8 bg-white/80 backdrop-blur-md shadow-xl rounded-2xl border border-pink-100">
      <h2 className="text-3xl font-semibold text-center text-gray-800 mb-6">
        📖 View Course Instances
      </h2>

      {error && (
        <p className="text-red-600 font-medium text-sm text-center mb-4">
          {error}
        </p>
      )}

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="number"
          placeholder="Course Year (e.g., 2026)"
          value={courseyear}
          onChange={(e) => setCourseyear(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-400"
        />

        <input
          type="number"
          placeholder="Semester (e.g., 1)"
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-400"
        />

        <button
          onClick={fetchInstances}
          className="px-6 py-2 bg-pink-500 text-white font-semibold rounded-lg hover:bg-pink-600 transition"
        >
          🔍 Fetch
        </button>
      </div>

      {instances.length > 0 ? (
        <ul className="list-disc list-inside text-gray-700 space-y-3 pl-4">
          {instances.map((inst) => (
            <li
              key={`${inst.course.courseId}-${inst.courseyear}-${inst.semester}`}
            >
              <span className="font-semibold text-pink-700">
                {inst.course.courseId}
              </span>
              {' — '}
              {inst.course.title}
              <span className="text-sm text-gray-600 ml-2">
                ({inst.courseyear} / Sem {inst.semester})
              </span>
            </li>
          ))}
        </ul>
      ) : (
        !error && (
          <p className="text-center text-gray-500 text-sm">
            No course instances found.
          </p>
        )
      )}
    </div>
  );
}
