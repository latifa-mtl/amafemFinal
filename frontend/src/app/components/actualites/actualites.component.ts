import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { News } from '../../models/news.model';
import { NewsService } from '../../services/news.service';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ConfirmationDialogComponent } from '../confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-actualites',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RouterOutlet],
  templateUrl: './actualites.component.html',
  styleUrls: ['./actualites.component.css']
})
export class ActualitesComponent implements OnInit {
  // Data
  allNews: News[] = [];
  filteredNews: News[] = [];
  categories: string[] = [];
  
  // UI states
  loading: boolean = true;
  error: string | null = null;
  searchTerm: string = '';
  selectedCategory: string = 'Tout';
  
  // Pagination
  currentPage: number = 1;
  itemsPerPage: number = 6;
  totalPages: number = 1;

  constructor(private newsService: NewsService) {}

  ngOnInit(): void {
    this.loadNews();
    this.loadCategories();
  }

  loadNews(): void {
    this.loading = true;
    this.error = null;
    
    this.newsService.getAll().subscribe({
      next: (news) => {
        this.allNews = news;
        this.filterNews();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading news:', error);
        this.error = 'Erreur lors du chargement des actualités';
        this.loading = false;
      }
    });
  }

  loadCategories(): void {
    this.newsService.getCategories().subscribe({
      next: (data) => {
        this.categories = ['Toutes', ...data.filter(c => !!c)];
      },
      error: () => {
        this.categories = ['Toutes']; 
      }
    });
  }

  filterNews(): void {
    this.filteredNews = this.allNews.filter(news => {
      const matchesSearch = !this.searchTerm || 
        news.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        news.description.toLowerCase().includes(this.searchTerm.toLowerCase());
      
      const matchesCategory = this.selectedCategory === 'Tout' || 
        news.category === this.selectedCategory;
      
      return matchesSearch && matchesCategory;
    });

    this.updatePagination();
  }

  filterByCategory(category: string): void {
    this.selectedCategory = category;
    this.filterNews();
  }

  updatePagination(): void {
    this.totalPages = Math.ceil(this.filteredNews.length / this.itemsPerPage);
    this.currentPage = Math.min(this.currentPage, this.totalPages);
    if (this.currentPage < 1) this.currentPage = 1;
  }

  getCurrentPageNews(): News[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.filteredNews.slice(startIndex, endIndex);
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  formatDate(date: string | Date): { day: string; month: string } {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    const day = dateObj.getDate().toString().padStart(2, '0');
    const month = dateObj.toLocaleDateString('fr-FR', { month: 'short' });
    return { day, month };
  }

  shareNews(news: News, platform: 'facebook' | 'twitter' | 'linkedin'): void {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(news.title);
    
    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      twitter: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
      linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${url}&title=${text}`
    };

    window.open(shareUrls[platform], '_blank');
  }
}
