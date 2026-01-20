import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bmi',
  imports: [FormsModule, CommonModule],
  templateUrl: './bmi.component.html',
  styleUrl: './bmi.component.scss'
})
export class BmiComponent {
  height: number = 0;
  weight: number = 0;
  bmi: number = 0;
  bmiStatus: string = '';

  calculate() {
    if(this.height<=0||this.weight<=0){
      alert('請輸入正確的身高體重');
      return;
    }

    this.bmi = this.weight / ((this.height / 100) ** 2);

    if (this.bmi < 18.5) {
      this.bmiStatus = "過輕";
    } else if (this.bmi < 24) {
      this.bmiStatus = "標準";
    } else if (this.bmi < 27) {
      this.bmiStatus = "過重";
    } else {
      this.bmiStatus = "肥胖";
    }
  }
}
