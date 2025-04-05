import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-adhesion',
  standalone: true,
  imports: [FormsModule,NgIf],
  templateUrl: './adhesion.component.html',
  styleUrl: './adhesion.component.css'
})
export class AdhesionComponent {

  onSubmit(lform:NgForm){
    console.log(lform.value)
  }
}
