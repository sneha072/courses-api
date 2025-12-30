package com.iitb.coursesapi.model;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "courses")
public class Course {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(name = "course_id", unique = true, nullable = false)
    private String courseId;

    @Column(length = 1000)
    private String description;

    @ManyToMany
    @JoinTable(name = "course_prerequisites", joinColumns = @JoinColumn(name = "course_id_fk"), inverseJoinColumns = @JoinColumn(name = "prerequisite_id_fk"))
    private List<Course> prerequisites = new ArrayList<>();

    public Course() {
    }

    public Course(String title, String courseId, String description) {
        this.title = title;
        this.courseId = courseId;
        this.description = description;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getCourseId() {
        return courseId;
    }

    public void setCourseId(String courseId) {
        this.courseId = courseId;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public List<Course> getPrerequisites() {
        return prerequisites;
    }

    public void setPrerequisites(List<Course> prerequisites) {
        this.prerequisites = prerequisites;
    }
}
