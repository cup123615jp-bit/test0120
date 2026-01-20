import { Injectable } from '@angular/core';
import { Subject, BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Prac0119Service {
private loading$=new Subject<boolean>();
private loading2$=new BehaviorSubject<boolean>(false);
  constructor() { }
  _loading$=this.loading$.asObservable();
  _loading2$=this.loading2$.asObservable();
  show(){
    this.loading$.next(true);
    // this.loading2$.next(true);
  }
  hide(){
    this.loading$.next(false);
    // this.loading2$.next(false);
  }
}
