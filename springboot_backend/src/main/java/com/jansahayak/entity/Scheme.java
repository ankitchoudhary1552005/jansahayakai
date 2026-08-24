package com.jansahayak.entity;

import jakarta.persistence.*;
import java.util.List;

@Entity
@Table(name = "schemes")
public class Scheme {

    @Id
    private String id;

    @Column(nullable = false)
    private String title;

    private String category;
    private String targetAudience;
    private Integer minAge;
    private Integer maxAge;
    private String gender;

    @ElementCollection
    private List<String> occupation;

    private String maxIncomeCategory;

    @ElementCollection
    private List<String> socialCategory;

    private String state;
    private String benefitAmount;

    @Column(length = 2000)
    private String description;

    @Column(length = 2000)
    private String eligibilityExplanation;

    @ElementCollection
    private List<String> documentsRequired;

    private String officialLink;
    private String icon;

    public Scheme() {}

    public Scheme(String id, String title, String category, String targetAudience, Integer minAge, Integer maxAge, String gender, List<String> occupation, String maxIncomeCategory, List<String> socialCategory, String state, String benefitAmount, String description, String eligibilityExplanation, List<String> documentsRequired, String officialLink, String icon) {
        this.id = id;
        this.title = title;
        this.category = category;
        this.targetAudience = targetAudience;
        this.minAge = minAge;
        this.maxAge = maxAge;
        this.gender = gender;
        this.occupation = occupation;
        this.maxIncomeCategory = maxIncomeCategory;
        this.socialCategory = socialCategory;
        this.state = state;
        this.benefitAmount = benefitAmount;
        this.description = description;
        this.eligibilityExplanation = eligibilityExplanation;
        this.documentsRequired = documentsRequired;
        this.officialLink = officialLink;
        this.icon = icon;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getTargetAudience() { return targetAudience; }
    public void setTargetAudience(String targetAudience) { this.targetAudience = targetAudience; }

    public Integer getMinAge() { return minAge; }
    public void setMinAge(Integer minAge) { this.minAge = minAge; }

    public Integer getMaxAge() { return maxAge; }
    public void setMaxAge(Integer maxAge) { this.maxAge = maxAge; }

    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }

    public List<String> getOccupation() { return occupation; }
    public void setOccupation(List<String> occupation) { this.occupation = occupation; }

    public String getMaxIncomeCategory() { return maxIncomeCategory; }
    public void setMaxIncomeCategory(String maxIncomeCategory) { this.maxIncomeCategory = maxIncomeCategory; }

    public List<String> getSocialCategory() { return socialCategory; }
    public void setSocialCategory(List<String> socialCategory) { this.socialCategory = socialCategory; }

    public String getState() { return state; }
    public void setState(String state) { this.state = state; }

    public String getBenefitAmount() { return benefitAmount; }
    public void setBenefitAmount(String benefitAmount) { this.benefitAmount = benefitAmount; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getEligibilityExplanation() { return eligibilityExplanation; }
    public void setEligibilityExplanation(String eligibilityExplanation) { this.eligibilityExplanation = eligibilityExplanation; }

    public List<String> getDocumentsRequired() { return documentsRequired; }
    public void setDocumentsRequired(List<String> documentsRequired) { this.documentsRequired = documentsRequired; }

    public String getOfficialLink() { return officialLink; }
    public void setOfficialLink(String officialLink) { this.officialLink = officialLink; }

    public String getIcon() { return icon; }
    public void setIcon(String icon) { this.icon = icon; }
}
