package ma.enset.backend.service;

import ma.enset.backend.dtos.DashboardDto;
import ma.enset.backend.repository.ActivityRepository;
import ma.enset.backend.repository.CafeMathematiqueRepository;
import ma.enset.backend.repository.DemandeAdhesionRepository;
import ma.enset.backend.repository.NewsRepository;
import org.springframework.stereotype.Service;

/**
 * @author admin
 **/
@Service
public class DashboardService {
    private final NewsRepository newsRepository;
    private final ActivityRepository activityRepository;
    private final DemandeAdhesionRepository adhesionRepository;
    private final CafeMathematiqueRepository cafeMathematiqueRepository;

    public DashboardService(
            NewsRepository newsRepository,
            ActivityRepository activityRepository,
            DemandeAdhesionRepository adhesionRepository,
            CafeMathematiqueRepository cafeMathematiqueRepository
    ) {
        this.newsRepository = newsRepository;
        this.activityRepository = activityRepository;
        this.adhesionRepository = adhesionRepository;
        this.cafeMathematiqueRepository = cafeMathematiqueRepository;
    }

    public DashboardDto getDashboardData() {
        long totalActivities = activityRepository.count();
        long totalNews = newsRepository.count();
        long totalCafes = cafeMathematiqueRepository.count();
        long totalAdhesions = adhesionRepository.count();
        System.out.println(totalNews);

        return new DashboardDto(totalNews,  totalCafes, totalAdhesions,totalActivities);
    }
}
