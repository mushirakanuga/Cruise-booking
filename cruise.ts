import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // 

@Component({
  selector: 'app-cruise',
  standalone: true,
  imports: [CommonModule],   // ✅ REQUIRED
  templateUrl: './cruise.html',
  styleUrl: './cruise.css'
})
export class Cruise {

  cruises = [
  {
    title: 'Mumbai - At Sea - Mumbai',
    duration: '2N/3D',
    ship: 'EMPRESS',
    ports: 'Mumbai | Mumbai',
    price: 39560,
    image: 'assets\cr2.avif',
    offers: ['Kids Sail Free']
  },
  {
    title: 'Mumbai - At Sea - Kochi',
    duration: '2N/3D',
    ship: 'EMPRESS',
    ports: 'Mumbai | Kochi',
    price: 30176,
    image: 'assets/cr1.jpg',
    offers: [
      'Exclusive Value Fare',
      '2nd Guest Free',
      '3rd / 4th Pax Free'
    ]
  },
  {
    title: 'Mumbai - Kochi - Lakshadweep - Mumbai',
    duration: '5N/6D',
    ship: 'EMPRESS',
    ports: 'Mumbai | Kochi | Lakshadweep | Mumbai',
    price: 84456,
    image: 'assets/cr3.webp',   // ✅ FIXED
    offers: ['Exclusive Value Fare']
  },
  {
    title: 'Mumbai  - Lakshadweep - Mumbai',
    duration: '5N/6D',
    ship: 'EMPRESS',
    ports: 'Mumbai |  Lakshadweep | Mumbai',
    price: 84456,
    image: 'assets/cr3.webp',   // ✅ FIXED
    offers: ['Exclusive Value Fare']
  },
  {
    title: 'Kochi  - At Sea - Mumbai',
    duration: '5N/6D',
    ship: 'EMPRESS',
    ports: ' Kochi | Mumbai',
    price: 84456,
    image: 'assets/cr3.webp',   // ✅ FIXED
    offers: ['Exclusive Value Fare']
  }
  
  
];
}