import { CommonModule, NgFor, NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NewsService } from '../../../services/news.service';
import { News } from '../../../models/news.model';

@Component({
  selector: 'app-g-news',
  standalone: true,
  imports: [NgFor, NgIf, CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './g-news.component.html',
  styleUrl: './g-news.component.css'
})
export class GNewsComponent implements OnInit{

  news: News[] = [];
  selectedNews: News | null = null;
  newsForm!: FormGroup;
  isEditing = false;
  showModal = false;
  showDetails = false;
  loading = false;
  error: string | null = null;
  searchTerm = '';
  selectedFile: File | null = null;
  isEditMode = false;

  categories = [
    'Formations',
    'Publications',
    'Événements',
    'Communiqués',
    'Actualités',
    'Recherche'
  ];

  newNews : News = {
    title: '',
    description: '',
    category: 'string',
    date: new Date()
  } 

  constructor(
    private newsService: NewsService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadNews();
  }

  private initForm(): void {
    this.newsForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      category: ['', Validators.required],
      date: ['', Validators.required],
      imageUrl: ['']
    });
  }

  loadNews(): void {
    this.loading = true;
    this.error = null;
    this.news = [];

    this.newsService.getAll().subscribe({
      next: (news) => {
        this.news = Array.isArray(news) ? news : [];
        this.loading = false;
      },
      error: (err) => {
        this.error = err.message || 'Erreur lors du chargement des actualités';
        this.loading = false;
      }
    });
  }

  openAddModal(): void {
    this.isEditing = false;
    this.isEditMode = false;
    this.selectedNews = null;
    this.selectedFile = null;
    this.newNews = {
      title: '',
      description: '',
      category: '',
      date: new Date()
    };
    this.showModal = true;
    this.showDetails = false;
  }

  openEditModal(news: News): void {
    this.isEditing = true;
    this.isEditMode = true;
    this.selectedNews = news;
    this.selectedFile = null;

    // Initialiser newNews avec les données de l'actualité sélectionnée
    this.newNews = {
      title: news.title,
      description: news.description,
      category: news.category,
      date: news.date
    };

    const formattedDate = news.date ? new Date(news.date).toISOString().slice(0, 16) : '';

    this.newsForm.patchValue({
      title: news.title,
      description: news.description,
      category: news.category,
      date: formattedDate
    });

    this.showModal = true;
    this.showDetails = false;
  }

  onOverlayClick(event: Event, modalType: 'view' | 'add'): void {
    if (event.target === event.currentTarget) {
      this.closeModal();
    }
  }

  viewDetails(news: News): void {
    this.selectedNews = news;
    this.showDetails = true;
    this.showModal = false;
  }

  closeModal(): void {
    this.showModal = false;
    this.showDetails = false;
    this.selectedNews = null;
    this.selectedFile = null;
    this.newsForm.reset();
    this.newNews = {
      title: '',
      description: '',
      category: '',
      date: new Date()
    };
  }

  closeDetailsOverlay(event: Event): void {
    if (event.target === event.currentTarget) {
      this.closeModal();
    }
  }

  onSubmit(): void {
    if (this.isEditMode && this.selectedNews?.id) {
      this.updateActivity();
    } else {
      this.createActivity();
    }
  }

  private createActivity(): void {
    if (!this.validateForm()) {
      return;
    }

    if (!this.selectedFile) {
      alert('Veuillez sélectionner une image.');
      return;
    }

    const formData = new FormData();
    formData.append('title', this.newsForm.get('title')?.value);
    formData.append('description', this.newsForm.get('description')?.value);
    formData.append('category', this.newsForm.get('category')?.value);
    
    const dateStr = this.formatDateForBackend(this.newsForm.get('date')?.value);
    formData.append('date', dateStr);
    
    formData.append('image', this.selectedFile);

    this.newsService.create(formData).subscribe({
      next: () => {
        this.loadNews();
        this.closeModal();
      },
      error: (error) => {
        console.error('Erreur lors de la création de l\'actualité:', error);
        this.error = 'Erreur lors de la création de l\'actualité';
      }
    });
  }

  private updateActivity(): void {
    if (!this.selectedNews?.id) return;

    if (!this.validateForm()) {
      return;
    }

    const formData = new FormData();
    formData.append('title', this.newsForm.get('title')?.value);
    formData.append('description', this.newsForm.get('description')?.value);
    formData.append('category', this.newsForm.get('category')?.value);
    
    const dateStr = this.formatDateForBackend(this.newsForm.get('date')?.value);
    formData.append('date', dateStr);

    // Ajouter l'image seulement si une nouvelle est sélectionnée
    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
    }

    // Appeler la méthode update du service, qui doit gérer FormData côté backend
    this.newsService.update(this.selectedNews.id, formData).subscribe({
      next: () => {
        this.loadNews();
        this.closeModal();
      },
      error: (error) => {
        console.error('Erreur lors de la modification de l\'actualité:', error);
        this.error = 'Erreur lors de la modification de l\'actualité';
      }
    });
}


  private validateForm(): boolean {
    if (!this.newsForm.get('title')?.value?.trim()) {
      alert('Le titre est obligatoire.');
      return false;
    }
    if (!this.newsForm.get('description')?.value?.trim()) {
      alert('La description est obligatoire.');
      return false;
    }
    if (!this.newsForm.get('category')?.value) {
      alert('La catégorie est obligatoire.');
      return false;
    }
    if (!this.newsForm.get('date')?.value) {
      alert('La date est obligatoire.');
      return false;
    }

    return true;
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      this.selectedFile = file;
    } else {
      alert('Veuillez sélectionner un fichier image valide.');
      event.target.value = '';
    }
  }

  deleteNews(news: News): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer "${news.title}" ?`)) {
      this.newsService.delete(news.id!).subscribe({
        next: () => this.loadNews(),
        error: () => {
          this.error = 'Erreur lors de la suppression';
        }
      });
    }
  }

  get filteredNews(): News[] {
    const term = this.searchTerm.toLowerCase();
    return this.news.filter(n =>
      n.title.toLowerCase().includes(term) ||
      n.category.toLowerCase().includes(term)
    );
  }

  getCategoryClass(category: string): string {
    const categoryClasses: { [key: string]: string } = {
      'Formations': 'category-formations',
      'Publications': 'category-publications',
      'Événements': 'category-events',
      'Communiqués': 'category-communiques',
      'Actualités': 'category-actualites',
      'Recherche': 'category-recherche'
    };
    return categoryClasses[category] || 'category-default';
  }

  formatDate(date: Date | string): string {
    return new Date(date).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  }

  trackByNewsId(index: number, item: News): number {
    return item.id ?? index;
  }

  private formatDateForBackend(date: Date | string): string {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toISOString();
  }
}