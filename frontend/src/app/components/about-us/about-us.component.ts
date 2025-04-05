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
      name:"Yamna Ghabar",
      post:"Présidente"
    },
    {
      img:"https://amafem.org/wp-content/uploads/2022/01/1.jpg",
      name:"Yamna Ghabar",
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
      img:"https://amafem.org/wp-content/uploads/2022/01/3.jpg",
      name:"Salem Nafiri",
      post:"Secrétaire Général"
    },
    {
      img:"https://amafem.org/wp-content/uploads/2022/01/3.jpg",
      name:"Salem Nafiri",
      post:"Secrétaire Général"
    }
  ]
}
