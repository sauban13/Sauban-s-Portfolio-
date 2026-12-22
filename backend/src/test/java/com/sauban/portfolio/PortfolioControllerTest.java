package com.sauban.portfolio;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class PortfolioControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void healthEndpointReturnsUp() throws Exception {
        mockMvc.perform(get("/api/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("UP"));
    }

    @Test
    void profileReturnsSaubanDetails() throws Exception {
        mockMvc.perform(get("/api/profile"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Sauban Adil Khan"))
                .andExpect(jsonPath("$.githubUrl").value("https://github.com/sauban13"));
    }

    @Test
    void projectsReturnsFullStackFilter() throws Exception {
        mockMvc.perform(get("/api/projects").param("category", "Full Stack"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].slug").value("resume-analyser-ai"));
    }

    @Test
    void skillsIncludesAngularAndSpringBoot() throws Exception {
        mockMvc.perform(get("/api/skills"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.categories[0].skills[0].name").value("Angular"))
                .andExpect(jsonPath("$.categories[1].skills[1].name").value("Spring Boot"));
    }

    @Test
    void contactAcceptsValidSubmissionAndRejectsInvalid() throws Exception {
        String validJson = """
                {
                  "name": "Recruiter Test",
                  "email": "recruiter@example.com",
                  "topic": "Hiring / Role",
                  "message": "Hi Sauban, loved your Spring Boot and Angular 3D portfolio!"
                }
                """;
        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(validJson))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.success").value(true));

        String invalidJson = """
                { "name": "", "email": "not-an-email", "topic": "", "message": "short" }
                """;
        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidJson))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.success").value(false));
    }
}
