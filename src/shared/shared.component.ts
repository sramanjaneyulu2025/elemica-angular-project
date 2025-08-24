import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-shared',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section>
      <h2>Shared Component</h2>
      <p>Shared component works!</p>
    </section>
  `
})
export class SharedComponent {}
