package com.example.camerabooking.repository;

import com.example.camerabooking.model.Booking;
import com.example.camerabooking.model.BookingStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookingRepository extends JpaRepository<Booking, Long> {
    List<Booking> findByStatusAndCompanyCode(BookingStatus status, String companyCode);

    List<Booking> findByCustomerId(Long customerId);

    List<Booking> findByCustomerEmail(String customerEmail);

    List<Booking> findByCompanyCode(String companyCode);

    long countByStatusAndCompanyCode(BookingStatus status, String companyCode);

    long countByCompanyCode(String companyCode);

    @org.springframework.data.jpa.repository.Query("SELECT b.bookingDate as label, COUNT(b) as value FROM Booking b WHERE b.companyCode = :companyCode GROUP BY b.bookingDate ORDER BY b.bookingDate")
    List<Object[]> getBookingGrowth(@org.springframework.data.repository.query.Param("companyCode") String companyCode);

    @org.springframework.data.jpa.repository.Query("SELECT b.eventType as name, COUNT(b) as value FROM Booking b WHERE b.companyCode = :companyCode GROUP BY b.eventType")
    List<Object[]> getEventDistribution(
            @org.springframework.data.repository.query.Param("companyCode") String companyCode);

    List<Booking> findByPhotographer(com.example.camerabooking.model.Photographer photographer);
}
