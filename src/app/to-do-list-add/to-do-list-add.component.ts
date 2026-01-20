import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-to-do-list-add',
  imports: [
    FormsModule,
    RouterOutlet
  ],
  templateUrl: './to-do-list-add.component.html',
  styleUrl: './to-do-list-add.component.scss'
})
export class ToDoListAddComponent {
    newList: string='';
    booleanData:boolean=false;
    checkBoxData=[
      {name:'選項的名稱',checkBoolea:true},
      {name:'選項的名稱2',checkBoolea:false},
    ]


}
