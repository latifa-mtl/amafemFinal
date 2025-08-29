import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ActivityService } from '../../services/activity.service';
import { Activity } from '../../models/activity.model';
import { DatePipe, NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-detail-activite',
  standalone: true,
  imports: [NgIf, RouterLink, DatePipe, NgFor],
  templateUrl: './detail-activite.component.html',
  styleUrl: './detail-activite.component.css'
})
export class DetailActiviteComponent implements OnInit{

  activityDetail: Activity | null = null;
  loading = true;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private activityService: ActivityService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? +idParam : null;


    if (id !== null) {
      this.activityService.getActivityById(id).subscribe({
        next: (data) => {
          this.activityDetail = data;
          this.loading = false;
          
        },
        error: () => {
          this.error = 'Erreur lors du chargement de l’activiité.';
          this.loading = false;
        }
      });
    } else {
      this.error = 'ID invalide.';
      this.loading = false;
    }
  }
}
