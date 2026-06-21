package com.example.demo.service;

import com.example.demo.model.Accident;
import com.example.demo.repository.AccidentRepository;
import com.example.demo.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AccidentService {

    private final AccidentRepository repo;

    public AccidentService(AccidentRepository repo) {
        this.repo = repo;
    }

    public List<Accident> getAll() {
        return repo.findAll();
    }

    public Accident getById(Long id) {
        return repo.findById(id).orElseThrow(() -> new ResourceNotFoundException("Accident not found: " + id));
    }

    public Accident create(Accident a) {
        return repo.save(a);
    }

    public Accident update(Long id, Accident a) {
        Accident existing = getById(id);
        existing.setLocation(a.getLocation());
        existing.setDate(a.getDate());
        existing.setTime(a.getTime());
        existing.setVehicleType(a.getVehicleType());
        existing.setCause(a.getCause());
        existing.setSeverity(a.getSeverity());
        existing.setInjuries(a.getInjuries());
        existing.setDeaths(a.getDeaths());
        return repo.save(existing);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }

    public List<Object[]> byLocation() { return repo.countByLocation(); }
    public List<Object[]> byCause() { return repo.countByCause(); }
    public List<Object[]> bySeverity() { return repo.countBySeverity(); }
}
