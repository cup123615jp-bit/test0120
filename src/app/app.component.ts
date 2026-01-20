import { Subject } from 'rxjs';
import { LoadingService } from './@services/loading.service';
import { DialogComponent } from './dialog/dialog.component';
import { User } from './@interface/jason-data';
import { HttpClientService } from './@service/http-client.service';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {Router}from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatProgressSpinner } from "@angular/material/progress-spinner";
import {MatButtonModule} from '@angular/material/button';
import {MatSidenavModule} from '@angular/material/sidenav';
import {MatIconModule} from '@angular/material/icon';
import {MatToolbarModule} from '@angular/material/toolbar';


@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatProgressSpinner,
    MatSidenavModule,
    MatToolbarModule, MatButtonModule, MatIconModule
],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = '0108route';
  readonly dialog =inject(MatDialog);
  loading:boolean=false;

  showFiller = false;

  showDialog(){
    //變數dialogRef，存你開啟的dialog
    let dialogRef=this.dialog.open(DialogComponent,{
      data: 'eric',
      width:'600px',
      height:'500px'
    });
    //偵測dialogRef這個dialog甚麼時候關閉
    dialogRef.afterClosed().subscribe((res)=>{
      if(res){
        console.log(res);
      }
    })
  }

//   //要使用Router套件 所以要宣告一個建構式constructor
//   //constructor(private 自己取名的變數名稱:套件名稱)
   constructor(private router:Router){}

  changePage(url: string){
    this.router.navigate([url]);
//     // this.router.navigateByUrl('/first'); 與上面相同
//   //嵌套路由(又稱子路由)就是你想要見另一個與根元件以外的元件相關的路
//   //   children: [{
//   //     path: 'child-a', component: ChildAComponent
//   // }]
  }
  userArray:Array<User> = [
    {
      userName:'玩家A',
      lev: 18,
      props: [
        {
          propsName:'蘑菇',
          amount: 5
        },
        {
          propsName:'金幣',
          amount: 15
        },
      ]
   }
]

ELEMENT_DATA = [
    { position: 7, name: 'Nitrogen', weight: 14.0067, symbol: 'N' },
    { position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H' },
    { position: 6, name: 'Carbon', weight: 12.0107, symbol: 'C' },
    { position: 2, name: 'Helium', weight: 4.0026, symbol: 'He' },
    { position: 9, name: 'Fluorine', weight: 18.9984, symbol: 'F' },
    { position: 10, name: 'Neon', weight: 20.1797, symbol: 'Ne' },
    { position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li' },
    { position: 8, name: 'Oxygen', weight: 15.9994, symbol: 'O' },
    { position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be' },
    { position: 5, name: 'Boron', weight: 10.811, symbol: 'B' },
  ];

  ngOnInit(): void {
  this.ELEMENT_DATA=this.ELEMENT_DATA.sort((a,b)=>{
    if(a.weight<b.weight){
      return -1;
    }
    if(a.weight>b.weight){
      return 1;
    }
    return 0;
  });

console.log(this.ELEMENT_DATA);
//-----------------------------------------------------------------------------------
  // this.loadingService._loading$.subscribe(res => this.property = res);


}
showLoading(){
  // this.LoadingService.show();
}
subscribe(){

}




// arrayData={5 ,7 ,1 ,3 };
// ngOnInit(): void {
//   this.ELEMENT_DATA=this.ELEMENT_DATA.sort((a,b)=>{
//     if(a.position<b.position){
//       return -1;
//     }
//     if(a.position>b.position){
//       return 1;
//     }
//     return 0;
//   });
// console.log(this.ELEMENT_DATA);

// }





// export class AppComponent implements JsonData{
//     name!:string;
//     age!:number;

//     getName():string{
//       return'';
//     }

  // jasonData:JasonData={
  //   name:'Allen',
  //   age:12
  // }
  // stringData='123';

  // ngOnInit(): void {
  //   console.log(this.jasonData.name);

  // }
  // interface JasonData{
  //   name:string,
  //   age:number
  // }





}


