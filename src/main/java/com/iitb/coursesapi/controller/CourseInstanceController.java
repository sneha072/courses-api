package com.iitb.coursesapi.controller;

import com.iitb.coursesapi.model.Course;
import com.iitb.coursesapi.model.CourseInstance;
import com.iitb.coursesapi.repository.CourseInstanceRepository;
import com.iitb.coursesapi.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/instances")

public class CourseInstanceController {

    @Autowired
    private CourseInstanceRepository instanceRepo;

    @Autowired
    private CourseRepository courseRepo;

    // 1. Create a new course instance
    @PostMapping
    public ResponseEntity<?> createInstance(
            @RequestParam String courseId,
            @RequestParam int courseyear,
            @RequestParam int semester) {

        Course course = courseRepo.findByCourseId(courseId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.BAD_REQUEST, "Invalid Course ID: " + courseId));

        CourseInstance instance = new CourseInstance(courseyear, semester, course);
        CourseInstance savedInstance = instanceRepo.save(instance);

        return ResponseEntity.status(HttpStatus.CREATED).body(savedInstance);
    }

    // 2. Get all instances by courseyear and semester
    @GetMapping("/{courseyear}/{semester}")
    public ResponseEntity<List<CourseInstance>> getInstances(
            @PathVariable int courseyear,
            @PathVariable int semester) {

        List<CourseInstance> instances = instanceRepo.findByCourseyearAndSemester(courseyear, semester);
        return ResponseEntity.ok(instances);
    }

    // 3. Get a specific instance by courseyear, semester, and courseId
    @GetMapping("/{courseyear}/{semester}/{courseId}")
    public ResponseEntity<?> getInstance(
            @PathVariable int courseyear,
            @PathVariable int semester,
            @PathVariable String courseId) {

        List<CourseInstance> instances = instanceRepo.findByCourseyearAndSemester(courseyear, semester);
        for (CourseInstance instance : instances) {
            if (instance.getCourse().getCourseId().equalsIgnoreCase(courseId)) {
                return ResponseEntity.ok(instance);
            }
        }

        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body("Course instance not found for courseId: " + courseId);
    }

    // 4. Delete a specific course instance
    @DeleteMapping("/{courseyear}/{semester}/{courseId}")
    public ResponseEntity<?> deleteInstance(
            @PathVariable int courseyear,
            @PathVariable int semester,
            @PathVariable String courseId) {

        List<CourseInstance> instances = instanceRepo.findByCourseyearAndSemester(courseyear, semester);
        for (CourseInstance instance : instances) {
            if (instance.getCourse().getCourseId().equalsIgnoreCase(courseId)) {
                instanceRepo.delete(instance);
                return ResponseEntity.ok("Course instance deleted successfully.");
            }
        }

        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body("Course instance not found for deletion.");
    }
}
