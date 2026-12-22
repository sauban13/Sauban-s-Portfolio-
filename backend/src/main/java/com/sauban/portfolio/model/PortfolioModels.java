package com.sauban.portfolio.model;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.Instant;
import java.util.List;

public final class PortfolioModels {
    private PortfolioModels() {}

    public record SocialLink(String label, String url, String icon) {}

    public record ExperienceItem(
            String title,
            String organization,
            String location,
            String period,
            String type,
            String summary,
            String accentColor
    ) {}

    public record Profile(
            String name,
            String shortName,
            String headline,
            String subtitle,
            String bio,
            String location,
            String statusEmoji,
            String avatarUrl,
            String githubUrl,
            String linkedinUrl,
            List<SocialLink> socials,
            List<ExperienceItem> highlights
    ) {}

    public record IslandCoord(double x, double z, String color, String roofColor, String style) {}

    public record Project(
            String slug,
            int islandNumber,
            String name,
            String shortName,
            String summary,
            String description,
            String location,
            int year,
            String role,
            String category,
            String primaryLanguage,
            List<String> technologies,
            String githubUrl,
            String liveUrl,
            String coverImage,
            String badgeColor,
            String monogram,
            List<String> highlights,
            IslandCoord island
    ) {}

    public record SkillItem(String name, String category, String level, String color, String icon) {}

    public record SkillCategory(String id, String label, String color, List<SkillItem> skills) {}

    public record SkillsPayload(
            List<ExperienceItem> plaques,
            List<SkillCategory> categories
    ) {}

    public record HobbyStop(
            String id,
            String title,
            String badge,
            String description,
            String color,
            double x,
            double z
    ) {}

    public record TechSpec(String name, String role, String category, String detail) {}

    public record ContactRequest(
            @NotBlank(message = "Name is required")
            @Size(max = 100, message = "Name must be at most 100 characters")
            String name,

            @NotBlank(message = "Email is required")
            @Email(message = "Please provide a valid email address")
            String email,

            @NotBlank(message = "Topic is required")
            String topic,

            @NotBlank(message = "Message is required")
            @Size(min = 10, max = 2000, message = "Message must be between 10 and 2000 characters")
            String message
    ) {}

    public record ContactSubmission(
            String id,
            String name,
            String email,
            String topic,
            String message,
            Instant receivedAt
    ) {}

    public record ContactResponse(
            boolean success,
            String id,
            String message,
            Instant timestamp
    ) {}
}
