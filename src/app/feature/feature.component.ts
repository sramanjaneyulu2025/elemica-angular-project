import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-feature',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section>
      <h2>Feature Component</h2>
      <button (click)="notifyParent()">Notify Parent</button>
    </section>
  `
})
export class FeatureComponent {
  @Output() notify = new EventEmitter<string>();

  notifyParent() {
    this.notify.emit('Hello Parent! This is FeatureComponent.');
  }
}
