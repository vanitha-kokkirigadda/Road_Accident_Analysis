package com.example.demo.repository;

import com.example.demo.model.Accident;
import org.springframework.data.jpa.repository.*;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface AccidentRepository extends JpaRepository<Accident, Long> {

    @Query("SELECT a.location, COUNT(a) FROM Accident a GROUP BY a.location ORDER BY COUNT(a) DESC")
    List<Object[]> countByLocation();

    @Query("SELECT a.cause, COUNT(a) FROM Accident a GROUP BY a.cause ORDER BY COUNT(a) DESC")
    List<Object[]> countByCause();

    @Query("SELECT a.severity, COUNT(a) FROM Accident a GROUP BY a.severity ORDER BY COUNT(a) DESC")
    List<Object[]> countBySeverity();
}
