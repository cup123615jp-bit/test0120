import { formatDate } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-to-do-list-detail',
  imports: [
    FormsModule
  ],
  templateUrl: './to-do-list-detail.component.html',
  styleUrl: './to-do-list-detail.component.scss'
})
export class ToDoListDetailComponent {

newList: string = '';
isDone: boolean = false;
date:string = formatDate(new Date(), 'M/d/yy hh:mm a','zh-Hant');


delete(){
    this.newList = '';
    this.isDone = false;
  }


}
