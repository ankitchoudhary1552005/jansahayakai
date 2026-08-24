package com.jansahayak.repository;

import com.jansahayak.entity.Scheme;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SchemeRepository extends JpaRepository<Scheme, String> {
    List<Scheme> findByCategoryIgnoreCase(String category);
    List<Scheme> findByTitleContainingIgnoreCaseOrDescriptionContainingIgnoreCase(String title, String description);
}
