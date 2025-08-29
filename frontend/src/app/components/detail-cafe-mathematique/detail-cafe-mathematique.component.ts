import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CafeMathematique } from '../../models/cafeMathematique.model';
import { CafeMathematiqueService } from '../../services/cafeMathematique.service';
import { DatePipe, NgIf } from '@angular/common';

@Component({
  selector: 'app-detail-cafe-mathematique',
  standalone: true,
  imports: [NgIf, DatePipe, RouterLink],
  templateUrl: './detail-cafe-mathematique.component.html',
  styleUrl: './detail-cafe-mathematique.component.css'
})
export class DetailCafeMathematiqueComponent implements OnInit {

  cafeDetail: CafeMathematique | null = null;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private cafeMathematiqueService: CafeMathematiqueService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? +idParam : null;

    if (id !== null) {
      this.cafeMathematiqueService.getById(id).subscribe({
        next: (data) => {
          this.cafeDetail = data;
          this.loading = false;
        },
        error: () => {
          this.error = 'Erreur lors du chargement du café mathématique.';
          this.loading = false;
        }
      });
    } else {
      this.error = 'ID invalide.';
      this.loading = false;
    }
  }

  

}
