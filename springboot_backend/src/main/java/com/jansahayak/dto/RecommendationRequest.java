package com.jansahayak.dto;

import java.util.Optional;

public class RecommendationRequest {

    private String janAadhaarNumber;
    private Integer age;
    private String gender;
    private String occupation;
    private String incomeCategory;
    private String socialCategory;
    private String state;
    private Integer familyMembers;

    public RecommendationRequest() {
    }

    public String getJanAadhaarNumber() {
        return janAadhaarNumber;
    }

    public void setJanAadhaarNumber(String janAadhaarNumber) {
        this.janAadhaarNumber = janAadhaarNumber;
    }

    public Integer getAge() {
        return Optional.ofNullable(age).orElse(25);
    }

    public void setAge(Integer age) {
        this.age = age;
    }

    public String getGender() {
        return gender != null ? gender : "All";
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getOccupation() {
        return occupation != null ? occupation : "Other";
    }

    public void setOccupation(String occupation) {
        this.occupation = occupation;
    }

    public String getIncomeCategory() {
        return incomeCategory != null ? incomeCategory : "Low";
    }

    public void setIncomeCategory(String incomeCategory) {
        this.incomeCategory = incomeCategory;
    }

    public String getSocialCategory() {
        return socialCategory != null ? socialCategory : "General";
    }

    public void setSocialCategory(String socialCategory) {
        this.socialCategory = socialCategory;
    }

    public String getState() {
        return state != null ? state : "Rajasthan";
    }

    public void setState(String state) {
        this.state = state;
    }

    public Integer getFamilyMembers() {
        return Optional.ofNullable(familyMembers).orElse(4);
    }

    public void setFamilyMembers(Integer familyMembers) {
        this.familyMembers = familyMembers;
    }
}