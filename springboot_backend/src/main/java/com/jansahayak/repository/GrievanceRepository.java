package com.jansahayak.repository;

import com.jansahayak.entity.Grievance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface GrievanceRepository extends JpaRepository<Grievance, String> {
    List<Grievance> findByUserId(String userId);
    List<Grievance> findByStatusIgnoreCase(String status);
    List<Grievance> findByDistrictIgnoreCase(String district);
}
