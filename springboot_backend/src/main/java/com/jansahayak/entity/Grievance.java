package com.jansahayak.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "grievances")
public class Grievance {

    @Id
    private String id; // Ticket ID e.g. GRV-2026-8941

    private String userId;
    private String citizenName;
    private String citizenEmail;
    private String citizenPhone;
    private String category;
    private String schemeName;

    @Column(nullable = false)
    private String subject;

    @Column(length = 2000, nullable = false)
    private String description;

    private String district;
    private String state;
    private String status; // Submitted, Under Review, Resolved, Closed

    @Column(length = 1000)
    private String officerResponse;

    private String officerUpdatedBy;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public Grievance() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    public Grievance(String id, String userId, String citizenName, String citizenEmail, String citizenPhone, String category, String schemeName, String subject, String description, String district, String state, String status) {
        this.id = id;
        this.userId = userId;
        this.citizenName = citizenName;
        this.citizenEmail = citizenEmail;
        this.citizenPhone = citizenPhone;
        this.category = category;
        this.schemeName = schemeName;
        this.subject = subject;
        this.description = description;
        this.district = district;
        this.state = state;
        this.status = status;
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }

    public String getCitizenName() { return citizenName; }
    public void setCitizenName(String citizenName) { this.citizenName = citizenName; }

    public String getCitizenEmail() { return citizenEmail; }
    public void setCitizenEmail(String citizenEmail) { this.citizenEmail = citizenEmail; }

    public String getCitizenPhone() { return citizenPhone; }
    public void setCitizenPhone(String citizenPhone) { this.citizenPhone = citizenPhone; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getSchemeName() { return schemeName; }
    public void setSchemeName(String schemeName) { this.schemeName = schemeName; }

    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getDistrict() { return district; }
    public void setDistrict(String district) { this.district = district; }

    public String getState() { return state; }
    public void setState(String state) { this.state = state; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getOfficerResponse() { return officerResponse; }
    public void setOfficerResponse(String officerResponse) { this.officerResponse = officerResponse; }

    public String getOfficerUpdatedBy() { return officerUpdatedBy; }
    public void setOfficerUpdatedBy(String officerUpdatedBy) { this.officerUpdatedBy = officerUpdatedBy; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
