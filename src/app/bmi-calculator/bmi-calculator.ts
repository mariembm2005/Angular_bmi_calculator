import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-bmi-calculator',
  imports: [FormsModule],
  templateUrl: './bmi-calculator.html',
  styleUrl: './bmi-calculator.css'
})
export class BmiCalculator {
  weight: number | null = null;
  height: number | null = null;
  bmi: number | null = null;
  status: string = '';
  calculateBMI(): void {
    if (this.weight == null || this.height == null) {
      alert('Please enter both weight and height!');
      return;
    }
    const heightMeters = this.height / 100;
    this.bmi = +(this.weight / (heightMeters * heightMeters)).toFixed(2);
    if (this.bmi < 18.5) { this.status = "Underweight"; }
    else if (this.bmi < 24.9) { this.status = "Normal weight"; }
    else if (this.bmi < 29.9) { this.status = "Overweight"; }
    else { this.status = "Obesity"; }
  }
}
