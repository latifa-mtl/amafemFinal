package ma.enset.backend.controller;

import ma.enset.backend.dtos.ActivityDto;
import ma.enset.backend.dtos.CafeMathematiqueDto;
import ma.enset.backend.entities.Activity;
import ma.enset.backend.repository.ActivityRepository;
import ma.enset.backend.service.ActivityService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.NoSuchElementException;

/**
@author admin
**/
@RestController
@RequestMapping("/activities")
@CrossOrigin(origins = "http://localhost:4200")
public class ActivityController {

    private final ActivityService activityService;
    private final ActivityRepository activityRepository;

    public ActivityController(ActivityService activityService, ActivityRepository activityRepository) {
        this.activityService = activityService;
        this.activityRepository = activityRepository;
    }

    @GetMapping
    public ResponseEntity<List<ActivityDto>> getAllActivities() {
        return ResponseEntity.ok(activityService.getAllActivities());
    }


    @PostMapping
    public ResponseEntity<ActivityDto> createActivity(
            @RequestParam String title,
            @RequestParam String description,
            @RequestParam String date,
            @RequestParam MultipartFile image,
            @RequestParam List<String> topics
    ) {
        try {
            DateTimeFormatter formatter = DateTimeFormatter.ISO_DATE_TIME;
            // Construire le DTO
            ActivityDto dto = new ActivityDto(
                    null,
                    title,
                    description,
                    LocalDateTime.parse(date, formatter),
                    image.getBytes(),
                    topics
            );
            ActivityDto created = activityService.createActivity(dto);
            return new ResponseEntity<>(created, HttpStatus.CREATED);
        } catch (IOException e) {
            // Gérer l'exception liée au MultipartFile
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }


    @PutMapping("/{id}")
    public ResponseEntity<ActivityDto> updateActivity(
            @PathVariable Long id,
            @RequestParam String title,
            @RequestParam String description,
            @RequestParam String date,
            @RequestParam(required = false) MultipartFile image,
            @RequestParam List<String> topics
    ) {
        try {
            Activity existingActivity = activityRepository.findById(id)
                    .orElseThrow(() -> new NoSuchElementException("Activity not found with id " + id));
            DateTimeFormatter formatter = DateTimeFormatter.ISO_DATE_TIME;

            byte[] imageData;
            if (image != null && !image.isEmpty()) {
                imageData = image.getBytes();
            } else {
                imageData = existingActivity.getImage(); // conserver ancienne image
            }

            ActivityDto dto = new ActivityDto(
                    id,
                    title,
                    description,
                    LocalDateTime.parse(date, formatter),
                    imageData,
                    topics
            );

            ActivityDto updated = activityService.updateActivity(id, dto);
            return ResponseEntity.ok(updated);
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<ActivityDto> getById(@PathVariable Long id) {
        return activityService.getById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }


    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteActivity(@PathVariable Long id) {
        activityService.deleteActivity(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/topics")
    public ResponseEntity<List<String>> getAllDistinctTopics() {
        return ResponseEntity.ok(activityService.getAllDistinctTopics());
    }


    @GetMapping("/recent")
    public ResponseEntity<List<ActivityDto>> getRecentActivities(
            @RequestParam(defaultValue = "3") int limit
    ) {
        return ResponseEntity.ok(activityService.getRecentActivities(limit));
    }








}
