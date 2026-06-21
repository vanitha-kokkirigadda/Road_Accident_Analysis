package com.example.demo.controller;

import com.example.demo.model.Accident;
import com.example.demo.service.AccidentService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/accidents")
public class AccidentController {

    private final AccidentService service;

    public AccidentController(AccidentService service) {
        this.service = service;
    }

    @GetMapping
    public List<Accident> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public Accident get(@PathVariable Long id) { return service.getById(id); }

    @PostMapping
    public Accident create(@Valid @RequestBody Accident a) { return service.create(a); }

    @PutMapping("/{id}")
    public Accident update(@PathVariable Long id, @Valid @RequestBody Accident a) {
        return service.update(id, a);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) { service.delete(id); }

    // Analytics
    @GetMapping("/analytics/location")
    public List<Object[]> byLocation() { return service.byLocation(); }

    @GetMapping("/analytics/cause")
    public List<Object[]> byCause() { return service.byCause(); }

    @GetMapping("/analytics/severity")
    public List<Object[]> bySeverity() { return service.bySeverity(); }
}
