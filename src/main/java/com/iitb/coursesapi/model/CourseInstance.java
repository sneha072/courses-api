package com.iitb.coursesapi.model;

import jakarta.persistence.*;

@Entity
@Table(name = "course_instances")
public class CourseInstance {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private int courseyear;

    @Column(nullable = false)
    private int semester;

    // ✅ Reference the course using courseId
    @ManyToOne(optional = false)
    @JoinColumn(name = "course_id", referencedColumnName = "course_id")
    private Course course;

    public CourseInstance() {
    }

    public CourseInstance(int courseyear, int semester, Course course) {
        this.courseyear = courseyear;
        this.semester = semester;
        this.course = course;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public int getcourseyear() {
        return courseyear;
    }

    public void setcoureyear(int courseyear) {
        this.courseyear = courseyear;
    }

    public int getSemester() {
        return semester;
    }

    public void setSemester(int semester) {
        this.semester = semester;
    }

    public Course getCourse() {
        return course;
    }

    public void setCourse(Course course) {
        this.course = course;
    }
}
