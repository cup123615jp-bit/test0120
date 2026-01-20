import { ExampleService } from './../@services/example.service';
import {  ActivatedRoute ,RouterOutlet } from '@angular/router';
import { Component , OnInit} from '@angular/core';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
@Component({
  selector: 'app-first',
  imports: [RouterOutlet],
  templateUrl: './first.component.html',
  styleUrl: './first.component.scss'
})
export class FirstComponent {
    // constructor(private activatedRoute:ActivatedRoute){}
    // ngOnInit(): void {
    //     //router帶值
    //     console.log(this.activatedRoute.snapshot.paramMap.get('name'));
    //     //網址帶值(url)
    //     console.log(this.activatedRoute.snapshot.queryParamMap.get('name'));
    // }
    // constructor(private routerOutlet:RouterOutlet){}
    //用來傳遞資料跟切換頁面
    // constructor(private exampleService:ExampleService){}
    // ngOnInit(): void {
    //   this.exampleService.userName2=this.userName;
    // }

    input(){

    }


    }

