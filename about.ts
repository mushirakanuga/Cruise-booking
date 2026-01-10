import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,              // 👈 required for standalone components
  imports: [],                   // keep empty unless you need directives
  templateUrl: './about.html',
  styleUrls: ['./about.css'],    // 👈 must be plural
})
export class About {
               // 👈 now accessible in template
}
