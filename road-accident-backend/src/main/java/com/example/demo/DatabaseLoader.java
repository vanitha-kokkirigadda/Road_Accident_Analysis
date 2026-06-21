package com.example.demo;

import com.example.demo.model.Accident;
import com.example.demo.repository.AccidentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.Arrays;

@Component
public class DatabaseLoader implements CommandLineRunner {

    private final AccidentRepository repository;

    public DatabaseLoader(AccidentRepository repository) {
        this.repository = repository;
    }

    @Override
    public void run(String... args) throws Exception {
        if (repository.count() == 0) {
            LocalDate today = LocalDate.now();
            LocalDate lastMonth = today.minusMonths(1);

            Accident a1 = new Accident();
            a1.setDate(today.minusDays(9));
            a1.setTime(LocalTime.of(14, 30));
            a1.setLocation("Main St & 5th Ave");
            a1.setVehicleType("Car");
            a1.setCause("Speeding");
            a1.setSeverity("Severe");
            a1.setInjuries(2);
            a1.setDeaths(0);

            Accident a2 = new Accident();
            a2.setDate(today.minusDays(16));
            a2.setTime(LocalTime.of(8, 15));
            a2.setLocation("Highway 42");
            a2.setVehicleType("Truck");
            a2.setCause("Weather Conditions");
            a2.setSeverity("Fatal");
            a2.setInjuries(1);
            a2.setDeaths(1);

            Accident a3 = new Accident();
            a3.setDate(lastMonth.withDayOfMonth(22));
            a3.setTime(LocalTime.of(19, 0));
            a3.setLocation("Downtown Square");
            a3.setVehicleType("Pedestrian");
            a3.setCause("Distracted Driving");
            a3.setSeverity("Minor");
            a3.setInjuries(1);
            a3.setDeaths(0);

            Accident a4 = new Accident();
            a4.setDate(lastMonth.withDayOfMonth(10));
            a4.setTime(LocalTime.of(22, 45));
            a4.setLocation("River Road Bridge");
            a4.setVehicleType("Motorcycle");
            a4.setCause("Drunk Driving");
            a4.setSeverity("Severe");
            a4.setInjuries(3);
            a4.setDeaths(0);

            Accident a5 = new Accident();
            a5.setDate(LocalDate.of(2026, 5, 5));
            a5.setTime(LocalTime.of(11, 20));
            a5.setLocation("Oak Lane");
            a5.setVehicleType("Bicycle");
            a5.setCause("Reckless Driving");
            a5.setSeverity("Minor");
            a5.setInjuries(1);
            a5.setDeaths(0);

            repository.saveAll(Arrays.asList(a1, a2, a3, a4, a5));
            System.out.println("Loaded default accidents into the mysql database.");
        }
    }
}
