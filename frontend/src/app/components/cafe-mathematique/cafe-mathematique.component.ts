import { Component, OnInit } from '@angular/core';
import { CafeMathematique } from '../../models/cafeMathematique.model';
import { CafeMathematiqueService } from '../../services/cafeMathematique.service';
import { RouterLink } from '@angular/router';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cafe-mathematique',
  standalone: true,
  imports: [RouterLink, NgFor, NgIf ,FormsModule],
  templateUrl: './cafe-mathematique.component.html',
  styleUrl: './cafe-mathematique.component.css'
})
export class CafeMathematiqueComponent implements OnInit{
  cafes: CafeMathematique[] = [];
  filteredCafes: CafeMathematique[] = [];
  loading = true;
  error = '';
  searchTerm = '';
  selectedCategory = 'Toutes';
  categories: string[] = [];  
  // Pagination
  currentPage = 1;
  itemsPerPage = 6;
  totalPages = 0;

  constructor(private cafeMathematiqueService: CafeMathematiqueService) {}

  ngOnInit(): void {
    this.loadCafes();
    this.loadCategories();
  }

  loadCafes(): void {
    this.loading = true;
    this.error = '';
    
    this.cafeMathematiqueService.getAll().subscribe({
      next: (data) => {
        this.cafes = data;
        this.filteredCafes = data;
        this.updatePagination();
        this.loading = false;
      },
      error: () => {
        this.error = 'Erreur lors du chargement des cafés mathématiques.';
        this.loading = false;
      }
    });
  }

  loadCategories(): void {
    this.cafeMathematiqueService.getCategories().subscribe({
      next: (data) => {
        this.categories = ['Toutes', ...data.filter(c => !!c)];
      },
      error: () => {
        this.categories = ['Toutes']; 
      }
    });
  }


  filterCafes(): void {
    this.filteredCafes = this.cafes.filter(cafe =>
      cafe.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      cafe.description.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
    
    if (this.selectedCategory !== 'Toutes') {
      this.filteredCafes = this.filteredCafes.filter(cafe => 
        cafe.category === this.selectedCategory
      );
    }
    
    this.currentPage = 1;
    this.updatePagination();
  }

  filterByCategory(category: string): void {
    this.selectedCategory = category;
    this.filterCafes();
  }

  updatePagination(): void {
    this.totalPages = Math.ceil(this.filteredCafes.length / this.itemsPerPage);
  }

  getCurrentPageCafes(): CafeMathematique[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.filteredCafes.slice(startIndex, endIndex);
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  formatDate(date: string): { day: string; month: string } {
    const dateObj = new Date(date);
    const day = dateObj.getDate().toString().padStart(2, '0');
    const month = dateObj.toLocaleDateString('fr-FR', { month: 'short' });
    return { day, month };
  }

  shareCafe(cafe: CafeMathematique, platform: string): void {
    const url = `${window.location.origin}/cafe-mathematique/${cafe.id}`;
    const text = `${cafe.title} - ${cafe.description.substring(0, 100)}...`;
    
    switch (platform) {
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
        break;
    }
  }
}
