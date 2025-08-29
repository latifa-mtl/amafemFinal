import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { NewsService } from '../../services/news.service';
import { DatePipe, NgIf } from '@angular/common';
import { News } from '../../models/news.model';

@Component({
  selector: 'app-detail-actualite',
  standalone: true,
  imports: [NgIf , DatePipe, RouterLink],
  templateUrl: './detail-actualite.component.html',
  styleUrl: './detail-actualite.component.css'
})
export class DetailActualiteComponent implements OnInit{

  actualiteDetail: News | null = null;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private newsService: NewsService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? +idParam : null;

    if (id !== null) {
      this.newsService.getById(id).subscribe({
        next: (data) => {
          this.actualiteDetail = data;
          this.loading = false;
          
        },
        error: () => {
          this.error = 'Erreur lors du chargement de l’actualité.';
          this.loading = false;
        }
      });
    } else {
      this.error = 'ID invalide.';
      this.loading = false;
    }
  }

}
