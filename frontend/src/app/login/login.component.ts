import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, NgModel, ReactiveFormsModule, Validators } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { Router } from '@angular/router';
// import { AuthService } from '../../services/auth.service'; // You'll need to create this service

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
     CommonModule,
    ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    // private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const { email, password } = this.loginForm.value;

    // this.authService.login(email, password).subscribe({
    //   next: () => {
    //     this.router.navigate(['/dashboard']); // Redirect to your desired route after login
    //   },
    //   error: (err) => {
    //     this.errorMessage = err.message || 'Login failed. Please try again.';
    //     this.isLoading = false;
    //   },
    //   complete: () => {
    //     this.isLoading = false;
    //   }
    // });
  }

  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }
}