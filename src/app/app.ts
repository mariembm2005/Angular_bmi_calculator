import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BmiCalculator } from './bmi-calculator/bmi-calculator';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, BmiCalculator],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('bmi_calculator');
}
