import { Component, OnInit } from '@angular/core';
import { CafeMathematique } from '../../../models/cafeMathematique.model';
import { CafeMathematiqueService } from '../../../services/cafeMathematique.service';
import { FormsModule } from '@angular/forms';
import { NgClass, NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-g-cafe-mathematique',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf, NgClass],
  templateUrl: './g-cafe-mathematique.component.html',
  styleUrl: './g-cafe-mathematique.component.css'
})
export class GCafeMathematiqueComponent implements OnInit {
  selectedCafe: CafeMathematique | null = null;
  showModal = false;
  showAddModal = false;
  isLoading = false;
  searchTerm = '';
  isEditMode = false; // Nouveau: pour distinguer création/modification
  categories: string[] = []; 
  // categoryMode: 'select' | 'input' = 'select';

  newCafe: CafeMathematique = {
    title: '',
    date: '',
    category: '',
    description: '',
    image: ''
  };

  filteredCafes: CafeMathematique[] = [];
  cafesMathematiques: CafeMathematique[] = [];
  selectedFile: File | null = null;

  constructor(private cafeMathematiqueService: CafeMathematiqueService) { }

  ngOnInit(): void {
    this.loadCafes();
    this.loadCategories();

  }

  loadCafes(): void {
    this.isLoading = true;
    this.cafeMathematiqueService.getAll().subscribe({
      next: (cafes) => {
        this.cafesMathematiques = cafes;
        this.filteredCafes = cafes;
        this.isLoading = false;
        this.onSearch();
      },
      error: (error) => {
        console.error('Erreur lors du chargement des cafés mathématiques:', error);
        this.isLoading = false;
      }
    });
  }

  loadCategories(): void {
  this.cafeMathematiqueService.getCategories().subscribe({
    next: (data) => {
      this.categories = data.filter(c => !!c);
    },
    error: () => {
      this.categories = []; 
    }
  });
  }


  onSearch(): void {
    if (this.searchTerm.trim() === '') {
      this.filteredCafes = this.cafesMathematiques;
    } else {
      this.filteredCafes = this.cafesMathematiques.filter(cafe =>
        cafe.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        cafe.category.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
  }

  viewDetails(cafe: CafeMathematique): void {
    this.selectedCafe = { ...cafe };
    this.showModal = true;
  }

  editCafe(cafe: CafeMathematique): void {
    this.selectedCafe = { ...cafe };
    this.newCafe = { ...cafe }; // Copie complète incluant l'ID
    this.selectedFile = null;
    this.isEditMode = true; // Mode édition
    this.showAddModal = true;
  }

  deleteCafe(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce café mathématique ?')) {
      this.cafeMathematiqueService.delete(id).subscribe({
        next: () => {
          this.loadCafes();
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
          alert('Erreur lors de la suppression du café mathématique');
        }
      });
    }
  }

  openAddModal(): void {
    this.resetForm();
    this.selectedCafe = null;
    this.selectedFile = null;
    this.isEditMode = false; // Mode création
    this.showAddModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedCafe = null;
  }

  closeAddModal(): void {
    this.showAddModal = false;
    this.selectedCafe = null;
    this.selectedFile = null;
    this.isEditMode = false;
    this.resetForm();
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  // Méthode principale améliorée
  submitCafe(): void {
    if (!this.validateForm()) {
      return;
    }

    if (this.isEditMode && this.selectedCafe?.id) {
      this.updateCafe();
    } else {
      this.createCafe();
    }
  }

  // Nouvelle méthode pour la création
  private createCafe(): void {
    if (!this.selectedFile) {
      alert('Veuillez sélectionner une image.');
      return;
    }

    const formData = new FormData();
    formData.append('title', this.newCafe.title);
    formData.append('date', this.formatDateForBackend(this.newCafe.date));
    formData.append('category', this.newCafe.category);
    formData.append('description', this.newCafe.description);
    formData.append('image', this.selectedFile);

    this.cafeMathematiqueService.saveFormData(formData).subscribe({
      next: () => {
        this.loadCafes();
        this.closeAddModal();
      },
      error: (error) => {
        console.error('Erreur lors de la création du café mathématique:', error);
      }
    });
  }

  // Nouvelle méthode pour la mise à jour
  private updateCafe(): void {
    // Vérifier que nous avons bien un ID pour la modification
    const cafeId = this.newCafe.id || this.selectedCafe?.id;
    
    if (!cafeId) {
      console.error('ID du café manquant pour la modification');
      return;
    }

    console.log('Modification du café avec ID:', cafeId); // Debug

    const formData = new FormData();
    formData.append('title', this.newCafe.title);
    formData.append('date', this.formatDateForBackend(this.newCafe.date));
    formData.append('category', this.newCafe.category);
    formData.append('description', this.newCafe.description);

    // Ajouter l'image seulement si un fichier est sélectionné
    if (this.selectedFile) {
      formData.append('image', this.selectedFile);
      console.log('Nouvelle image ajoutée au FormData'); // Debug
    } else {
      console.log('Aucune nouvelle image, conservation de l\'existante'); // Debug
    }

    this.cafeMathematiqueService.updateFormData(cafeId, formData).subscribe({
      next: (updatedCafe) => {
        console.log('Café modifié avec succès:', updatedCafe); // Debug
        this.loadCafes();
        this.closeAddModal();
      },
      error: (error) => {
        console.error('Erreur lors de la modification du café mathématique:', error);
      }
    });
  }

  // Nouvelle méthode de validation
  formErrors: any = {};

private validateForm(): boolean {
  this.formErrors = {}; // Réinitialiser les erreurs

  if (!this.newCafe.title?.trim()) {
    this.formErrors.title = true;
  }
  if (!this.newCafe.date) {
    this.formErrors.date = true;
  }
  if (!this.newCafe.category?.trim()) {
    this.formErrors.category = true;
  }
  if (!this.newCafe.description?.trim()) {
    this.formErrors.description = true;
  }
  if (!this.isEditMode && !this.selectedFile) {
    this.formErrors.image = true;
  }

  return Object.keys(this.formErrors).length === 0;
}

  // Nouvelle méthode pour formater la date
  private formatDateForBackend(date: Date | string): string {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toISOString();
  }

  resetForm(): void {
    this.newCafe = {
      title: '',
      date: '',
      category: '',
      description: '',
      image: ''
    };
  }


  formatDate(date: string): string {
    const d = new Date(date);
    return d.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }
}