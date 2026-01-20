import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class HttpClientService {
  apiKey='CWA-E661FC54-4AAF-4757-888C-7CE5C390128B';
  url='https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-D0047-065?Authorization=';

  constructor(private httpClient:HttpClient) {}

  //   // 讀取
  //   getApi(url: string) {
  //   return this.httpClient.get(url);
  //   }
  //   // 新增
  //   postApi(url: string, postData: any) {
  //   return this.httpClient.post(url, postData);
  //   }
  //   // 更新
  //   putApi(url: string, putData: any) {
  //   return this.httpClient.put(url, putData);
  //   }
  //   //刪除
  //   delApi(url: string) {
  //   return this.httpClient.delete(url);
  // }

  getApiHW() {
    return this.httpClient.get(`${this.url}${this.apiKey}`)
  }
}
