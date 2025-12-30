package com.iitb.coursesapi.controller;

import com.iitb.coursesapi.model.Course;
import com.iitb.coursesapi.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/courses")


public class CourseController {

    @Autowired
    private CourseRepository courseRepo;

    @PostMapping
    public ResponseEntity<?> createCourse(@RequestBody Course course) {
        for (Course prereq : course.getPrerequisites()) {
            if (!courseRepo.existsById(prereq.getId())) {
                return ResponseEntity.badRequest()
                        .body("Invalid prerequisite ID: " + prereq.getId());
            }
        }
        Course saved = courseRepo.save(course);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @GetMapping
    public List<Course> getAllCourses() {
        return courseRepo.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getCourse(@PathVariable Long id) {
        Optional<Course> courseOpt = courseRepo.findById(id);
        if (courseOpt.isPresent()) {
            return ResponseEntity.ok(courseOpt.get());
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Course not found with ID: " + id);
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCourse(@PathVariable Long id) {
        List<Course> all = courseRepo.findAll();
        for (Course c : all) {
            if (c.getPrerequisites().stream().anyMatch(p -> p.getId().equals(id))) {
                return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body("Cannot delete course. It is a prerequisite for other courses.");
            }
        }
        if (!courseRepo.existsById(id)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Course not found with ID: " + id);
        }
        courseRepo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
