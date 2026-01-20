import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-select-time',
  imports: [FormsModule],
  templateUrl: './select-time.component.html',
  styleUrl: './select-time.component.scss'
})
export class SelectTimeComponent {
    inputData=string;

    ngOnInit():void {
      let newData='2026/1/2';
      let dateData=new Date(newData);
      this.inputData=dateData.getFullYear()+'-';
      if((dateData.getMonth()+1)<10){
        this.inputData=this.inputData+'0'+(dateData.getMonth()+1)+'-';
      }else{
        this.inputData=this.inputData+(dateData.getMonth()+1)+'-';
      }
      if((dateData.getDate())<10){
        this.inputData=this.inputData+'0'+(dateData.getDate()+1);
      }else{
        this.inputData=this.inputData+(dateData.getDate()+1);
      }
      console.log(this.inputData);
    }
}



