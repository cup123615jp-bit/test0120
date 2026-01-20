// import{ExampleService} from '@angular/exampleService';
import { Component, Input, output, } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
selector: 'app-second',
imports: [RouterLink],
templateUrl: './second.component.html',
styleUrl: './second.component.scss'
})
export class SecondComponent {
//eInput()告訴系統這個全域變数可能會是外面傳進來的資料
// @Input() inputData2!: string;
    @Input() userName2!: string;
    @Input() userEmail2!: string;
    @Input() userAddress2!: string;
//讓全域變數outputEmit 等於output的函式 並且丢出去的内容格式為string
  outputEmit = output<string>();

  sendData(){
  //觸發outputEmit這個函式中的emit函式並且()內要寫你要丟出去的內容
    this.outputEmit.emit("Allen");
  }
  test(){
    alert('123123');
  }
}
