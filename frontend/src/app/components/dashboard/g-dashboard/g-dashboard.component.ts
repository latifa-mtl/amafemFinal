import { Component, OnInit } from '@angular/core';
import { DashboardData } from '../../../models/dashboard.model';
import { DashboardService } from '../../../services/dashboard.service';
import { DatePipe, NgFor, NgIf } from '@angular/common';
import { Activity } from '../../../models/activity.model';
import { News } from '../../../models/news.model';

@Component({
  selector: 'app-g-dashboard',
  standalone: true,
  imports: [ NgFor, DatePipe],
  templateUrl: './g-dashboard.component.html',
  styleUrl: './g-dashboard.component.css'
})
export class GDashboardComponent implements OnInit {
  stats!: DashboardData;
  recentNews: News[] = [];
  recentActivities: Activity[] = [];

  constructor(private dashboardService: DashboardService) {}

  

  ngOnInit(): void {
    this.loadStats();
    this.loadRecentNews();
    this.loadRecentActivities();
  }

  loadStats() {
    this.dashboardService.getDashboardData().subscribe(data => this.stats = data);
  }

  loadRecentNews() {
    this.dashboardService.getRecentNews().subscribe(data => this.recentNews = data);
  }

  loadRecentActivities() {
    this.dashboardService.getRecentActivities().subscribe(data => this.recentActivities = data);
  }

}
