package ma.enset.backend.controller;

import ma.enset.backend.dtos.DashboardDto;
import ma.enset.backend.entities.Activity;
import ma.enset.backend.entities.News;
import ma.enset.backend.repository.ActivityRepository;
import ma.enset.backend.repository.CafeMathematiqueRepository;
import ma.enset.backend.repository.DemandeAdhesionRepository;
import ma.enset.backend.repository.NewsRepository;
import ma.enset.backend.service.DashboardService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * @author admin
 **/
@RestController
@RequestMapping("/mydashboard")
@CrossOrigin(origins = "http://localhost:4200")
public class DashboardController {
    private final DashboardService dashboardService;


    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping
    public DashboardDto getDashboardData() {
        return dashboardService.getDashboardData();
    }
}
