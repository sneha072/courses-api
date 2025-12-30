package com.iitb.coursesapi.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.*;

@Configuration
public class WebConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        System.out.println("✅ Global CORS config loaded!");

        registry.addMapping("/**")
                .allowedOrigins("http://localhost:3000") // React frontend
                .allowedMethods("*") // GET, POST, etc.
                .allowedHeaders("*") // Accept all headers
                .allowCredentials(true); // Allow cookies/auth headers
    }
}
