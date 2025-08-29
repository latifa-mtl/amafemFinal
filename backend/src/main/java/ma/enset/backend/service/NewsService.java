package ma.enset.backend.service;

import ma.enset.backend.dtos.NewsDto;
import ma.enset.backend.entities.News;
import ma.enset.backend.repository.NewsRepository;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

/**
 * @author admin
 **/
@Service
public class NewsService {

    private final NewsRepository newsRepository;

    public NewsService(NewsRepository newsRepository) {
        this.newsRepository = newsRepository;
    }


    private NewsDto mapToDto(News news) {
        NewsDto dto = new NewsDto();
        dto.setId(news.getId());
        dto.setTitle(news.getTitle());
        dto.setDescription(news.getDescription());
        dto.setCategory(news.getCategory());
        dto.setDate(news.getDate());
        dto.setImageData(news.getImageData());
        dto.setCreatedAt(news.getCreatedAt());
        dto.setUpdatedAt(news.getUpdatedAt());
        return dto;
    }

    private News mapToEntity(NewsDto dto) {
        News news = new News();
        news.setId(dto.getId());
        news.setTitle(dto.getTitle());
        news.setDescription(dto.getDescription());
        news.setCategory(dto.getCategory());
        news.setDate(dto.getDate());
        news.setImageData(dto.getImageData());
        return news;
    }

    public NewsDto createNews(NewsDto dto) {
        News news = mapToEntity(dto);
        return mapToDto(newsRepository.save(news));
    }

    public NewsDto updateNews(Long id, NewsDto dto) {
        News existingNews = newsRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("News not found"));

        existingNews.setTitle(dto.getTitle());
        existingNews.setDescription(dto.getDescription());
        existingNews.setCategory(dto.getCategory());
        existingNews.setDate(dto.getDate());
        existingNews.setImageData(dto.getImageData());

        return mapToDto(newsRepository.save(existingNews));
    }

    public void deleteNews(Long id) {
        newsRepository.deleteById(id);
    }

    public NewsDto getNewsById(Long id) {
        News news = newsRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("News not found"));
        return mapToDto(news);
    }

    public List<NewsDto> getAllNews() {
        return newsRepository.findAll()
                .stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    public List<News> getRecentNews(int limit) {
        Pageable pageable = PageRequest.of(0, limit, Sort.by("createdAt").descending());
        return newsRepository.findAll(pageable).getContent();
    }

    //get all categories
    public List<String> getAllDistinctCategories() {
        return newsRepository.findDistinctCategories();
    }

}
