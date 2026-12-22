package com.sauban.portfolio.service;

import com.sauban.portfolio.model.PortfolioModels.ContactRequest;
import com.sauban.portfolio.model.PortfolioModels.ContactResponse;
import com.sauban.portfolio.model.PortfolioModels.ContactSubmission;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.CopyOnWriteArrayList;

@Service
public class ContactService {
    private static final Logger log = LoggerFactory.getLogger(ContactService.class);
    private final List<ContactSubmission> submissions = new CopyOnWriteArrayList<>();

    public ContactResponse saveMessage(ContactRequest request) {
        String id = UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        Instant now = Instant.now();

        ContactSubmission submission = new ContactSubmission(
                id,
                request.name().trim(),
                request.email().trim(),
                request.topic().trim(),
                request.message().trim(),
                now
        );
        submissions.add(submission);

        log.info("New portfolio inquiry [{}] from {} <{}> — Topic: {}",
                id, submission.name(), submission.email(), submission.topic());

        return new ContactResponse(
                true,
                id,
                "Thanks " + submission.name() + "! Your message has been received by the Spring Boot backend.",
                now
        );
    }

    public int getSubmissionCount() {
        return submissions.size();
    }
}
