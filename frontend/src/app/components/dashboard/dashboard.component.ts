import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet , Router} from '@angular/router';
import { CommonModule } from '@angular/common';
import { User } from '../../models/user.model';
import { AuthService } from '../../services/auth.service';
// import { Router } from 'express';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  userFullName: string = 'Utilisateur';

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe((user: User | null) => {
      this.userFullName = user ? ` ${user.lastName} ${user.firstName}` : 'Utilisateur';
    });
  }

  logout() {
        this.authService.logout();
        this.router.navigate(['/']);
    }
}
