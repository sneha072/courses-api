import React, { useEffect, useState } from 'react';
import api from '../api';

export default function CourseList() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/courses')
      .then(res => {
        setCourses(res.data);
      })
      .catch(err => {
        console.error(err);
        setError('❌ Failed to load courses');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="max-w-2xl mx-auto mt-6 p-8 bg-white/80 backdrop-blur-md shadow-xl rounded-2xl border border-pink-100">
      <h2 className="text-3xl font-semibold text-center text-gray-800 mb-6">📚 All Courses</h2>

      {loading && (
        <p className="text-gray-600 text-center">⏳ Loading courses…</p>
      )}

      {error && (
        <p className="text-red-600 font-medium text-sm text-center">{error}</p>
      )}

      {!loading && !error && courses.length === 0 && (
        <p className="text-gray-600 text-center">No courses available yet.</p>
      )}

      {!loading && !error && courses.length > 0 && (
        <ul className="list-disc list-inside space-y-3 text-gray-800 px-2">
          {courses.map(course => (
            <li key={course.courseId}>
              <span className="font-semibold text-pink-700">{course.courseId}</span>: {course.title}
              {course.prerequisites?.length > 0 && (
                <p className="text-sm text-gray-600 ml-4">
                  Prerequisites: {course.prerequisites.map(p => p.courseId).join(', ')}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
