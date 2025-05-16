import { CommonModule, NgFor } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about-us.component.html',
  styleUrl: './about-us.component.css'
})
export class AboutUsComponent {


  femmes=[
    {
      img:"https://amafem.org/wp-content/uploads/2022/01/1.jpg",
      name:"Yamna Ghabbar",
      post:"Présidente"
    },
    {
      img:"https://amafem.org/wp-content/uploads/2022/01/2.jpg",
      name:"Noura Yousfi",
      post:"Vice-présidente"
    },
    {
      img:"https://amafem.org/wp-content/uploads/2022/01/3.jpg",
      name:"Salem Nafiri",
      post:"Secrétaire Général"
    },
    {
      img:"https://amafem.org/wp-content/uploads/2022/01/4.jpg",
      name:"Lotfi El Mehdi",
      post:"Assesseur"
    },
    {
      img:"https://amafem.org/wp-content/uploads/2022/01/7.jpg",
      name:"Sara Ouahabi",
      post:"Vise- Secrétaire général chargée de communication"
    },
    {
      img:"http://amafem.org/wp-content/uploads/2025/05/WhatsApp-Image-2025-03-12-at-22.14.13-158x300.jpeg",
      name:"Naima Soukher",
      post:"Trésorière"
    }
  ]
}
