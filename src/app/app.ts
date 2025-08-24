import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SharedComponent } from '../shared/shared.component';
import { FeatureComponent } from './feature/feature.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, SharedComponent, FeatureComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Angular Demo App';
  inputValue = '';

  showAlert(msg: string) {
    window.alert(msg);
  }

  handleChildEvent(value: string) {
    console.log('Received from child:', value);
    window.alert('Child says: ' + value);
  }
}
