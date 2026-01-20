import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
// import ( MatTabsModule ) from '@angular/material/tabs';
// import ( MatButtonModule ) from '@angular/material/button';

@Component({
  selector: 'app-prac0115',
  imports: [FormsModule],
  templateUrl: './prac0115.component.html',
  styleUrl: './prac0115.component.scss'
})
export class Prac0115Component {
//   links = ['First', 'Second', 'Third'):]
//   activeLink = this.links[0];
  selectData!=string;


    selectArray =[
      {name:'Allen',value:'A'},
      {name:'Ben',value:'B'},
      {name:'Eric',value:'E'}
    ];

}


