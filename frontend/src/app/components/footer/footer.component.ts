import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit {
  currentYear: number;
newsletterForm: any;
  // newsletterForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.currentYear = new Date().getFullYear();
  }

  ngOnInit(): void {
    // this.newsletterForm = this.fb.group({
    //   email: ['', [Validators.required, Validators.email]]
    // });
  }

  onNewsletterSubmit() {
    // if (this.newsletterForm.valid) {
    //   console.log('Newsletter submitted:', this.newsletterForm.value.email);
    //   // Here you would typically send the email to your backend
    //   this.newsletterForm.reset();
    // }
  }
}