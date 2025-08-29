package ma.enset.backend.service;

import ma.enset.backend.dtos.ActivityDto;
import ma.enset.backend.dtos.CafeMathematiqueDto;
import ma.enset.backend.entities.Activity;
import ma.enset.backend.repository.ActivityRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * @author admin
 **/
@Service
public class ActivityService {
    private final ActivityRepository activityRepository;

    public ActivityService(ActivityRepository activityRepository) {
        this.activityRepository = activityRepository;
    }

    public ActivityDto createActivity(ActivityDto dto) {
        Activity activity = new Activity(
                null,
                dto.title(),
                dto.description(),
                dto.date(),
                dto.image(),
                LocalDateTime.now(),
                LocalDateTime.now(),
                dto.topics() != null ? dto.topics() : new ArrayList<String>()

        );
        Activity saved = activityRepository.save(activity);
        return new ActivityDto(saved);
    }

    public List<ActivityDto> getAllActivities() {
        return activityRepository.findAll()
                .stream()
                .map(ActivityDto::new)
                .collect(Collectors.toList());
    }

    public ActivityDto getActivityById(Long id) {
        Activity activity = activityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Activity not found"));
        return new ActivityDto(activity);
    }

    public ActivityDto updateActivity(Long id, ActivityDto dto) {
        Activity activity = activityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Activity not found"));
        activity.setTitle(dto.title());
        activity.setDescription(dto.description());
        activity.setDate(dto.date());
        activity.setImage(dto.image());
        activity.setTopics(dto.topics()!= null ? dto.topics() : new ArrayList<>());
        activity.setUpdatedAt(LocalDateTime.now());
        Activity updated = activityRepository.save(activity);
        return new ActivityDto(updated);
    }

    public void deleteActivity(Long id) {
        activityRepository.deleteById(id);
    }


    // Tous les topics distincts
    public List<String> getAllDistinctTopics() {
        return activityRepository.findDistinctTopics();
    }

    // Activités par topic
    public List<ActivityDto> getActivitiesByTopic(String topic) {
        return activityRepository.findByTopicsContaining(topic)
                .stream()
                .map(ActivityDto::new)
                .collect(Collectors.toList());
    }

    public List<ActivityDto> getRecentActivities(int limit) {
        return activityRepository.findTopNByOrderByDateDesc(limit)
                .stream()
                .map(ActivityDto::new)
                .collect(Collectors.toList());
    }

    public Optional<ActivityDto> getById(Long id) {
        return activityRepository.findById(id)
                .map(ActivityDto::new);
    }

}
