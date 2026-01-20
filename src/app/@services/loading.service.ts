import { Injectable } from '@angular/core';
import { Subject, BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  //建立一個可被訂閱的值(不用帶初始值)
  //值 是布林類型
  private loading$=new Subject<boolean>();
  //建立一個可被訂閱的值(要帶初始值)
  //值 是布林類型
  private loading2$=new BehaviorSubject<boolean>(false);
  //.asObservable()是用來開放可被訂閱的變數的訂閱功能(不能修改值)
  _loading$=this.loading$.asObservable();
  _loading2$=this.loading2$.asObservable();
  constructor() { }
  show(){
    this.loading$.next(true);
    // this.loading2$.next(true);
  }
  hide(){
    this.loading$.next(false);
    // this.loading2$.next(false);
  }

}
