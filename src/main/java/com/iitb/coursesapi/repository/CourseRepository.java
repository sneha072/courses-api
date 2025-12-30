package com.iitb.coursesapi.repository;

import com.iitb.coursesapi.model.Course;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional; // 🔥 Required for Optional

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {

    // ✅ Used to check if a course exists
    boolean existsByCourseId(String courseId);

    // ✅ 🔥 Used in CourseInstanceController to get the Course object
    Optional<Course> findByCourseId(String courseId);
}
