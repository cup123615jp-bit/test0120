import { Component } from '@angular/core';
import { HttpClientService } from '../@service/http-client.service';

@Component({
  selector: 'app-api',
  imports: [],
  templateUrl: './api.component.html',
  styleUrl: './api.component.scss'
})
export class ApiComponent {

    constructor(private http:HttpClientService){}


    ngOnInit(): void {

      // // 呼叫Api的時候 系統不會等待Api回應就執行
      // // 使用訂閱(subscribe)來等Api回應
      // // (res)res是自己取名的區域變數 用來代表Api的內容
      // this.httpClientService.getApi("https://api.freeapi.app/api/v1/public/randomusers")
      // .this.service.function
      //   .subscribe((res)=>{
      //       console.log(res);
      //   });
    let postData={
      userName:'Allen',
      userAge:18,
    }

    this.http
          .postApi('https://api.freeapi.app/api/v1/public/randomusers',postData)
          .subscribe((res:any)=>{
              console.log(res);
          });

    }
}
