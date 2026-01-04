package com.example.camerabooking.repository;

import com.example.camerabooking.model.Photographer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PhotographerRepository extends JpaRepository<Photographer, Long> {
    List<Photographer> findByActiveTrueAndCompanyCode(String companyCode);

    List<Photographer> findByCompanyCode(String companyCode);

    java.util.Optional<Photographer> findByEmailAndCompanyCode(String email, String companyCode);
}
