package com.sauban.portfolio.controller;

import com.sauban.portfolio.model.PortfolioModels.*;
import com.sauban.portfolio.service.ContactService;
import com.sauban.portfolio.service.PortfolioDataService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class PortfolioController {

    private final PortfolioDataService dataService;
    private final ContactService contactService;

    public PortfolioController(PortfolioDataService dataService, ContactService contactService) {
        this.dataService = dataService;
        this.contactService = contactService;
    }

    @GetMapping("/health")
    public Map<String, Object> health() {
        return Map.of(
                "status", "UP",
                "service", "sauban-portfolio-backend",
                "timestamp", Instant.now().toString()
        );
    }

    @GetMapping("/profile")
    public Profile getProfile() {
        return dataService.getProfile();
    }

    @GetMapping("/projects")
    public List<Project> getProjects(@RequestParam(required = false) String category) {
        return dataService.getProjects(category);
    }

    @GetMapping("/projects/{slug}")
    public ResponseEntity<Project> getProject(@PathVariable String slug) {
        return dataService.getProjectBySlug(slug)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/skills")
    public SkillsPayload getSkills() {
        return dataService.getSkills();
    }

    @GetMapping("/hobbies")
    public List<HobbyStop> getHobbies() {
        return dataService.getHobbies();
    }

    @GetMapping("/specs")
    public List<TechSpec> getSpecs() {
        return dataService.getSpecs();
    }

    @PostMapping("/contact")
    public ResponseEntity<ContactResponse> submitContact(@Valid @RequestBody ContactRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(contactService.saveMessage(request));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> handleValidation(MethodArgumentNotValidException ex) {
        Map<String, String> fieldErrors = new HashMap<>();
        ex.getBindingResult().getFieldErrors()
                .forEach(err -> fieldErrors.put(err.getField(), err.getDefaultMessage()));
        return ResponseEntity.badRequest().body(Map.of(
                "success", false,
                "error", "Validation failed",
                "fields", fieldErrors
        ));
    }
}
