import { Routes } from '@angular/router';
import { FirstComponent } from './first/first.component';
import { SecondComponent } from './second/second.component';
import { ChildAComponent } from './first/child-a/child-a.component';
import { LvlcalculatorComponent } from './lvlcalculator/lvlcalculator.component';
import { ResumeComponent } from './resume/resume.component';
import { BmiComponent } from './bmi/bmi.component';
import { ToDoListDetailComponent } from './to-do-list-detail/to-do-list-detail.component';
import { ToDoListAddComponent } from './to-do-list-add/to-do-list-add.component';
import { ToDoListComponent } from './to-do-list/to-do-list.component';
import { ApiHWComponent } from './api-hw/api-hw.component';
import { WeatherDetailComponent } from './weather-detail/weather-detail.component';
import { SurveyComponent } from './survey/survey.component';


export const routes: Routes = [
//path設定urL的網址 component設定這個網址要呈現哪個頁面的內容
  {path: "first", component: FirstComponent,
    children:[{
      path:'child-a',component: ChildAComponent }
    ]
  },
  {path:"second",component:SecondComponent},
  {path:"lvlcalculator",component:LvlcalculatorComponent},
  {path:"resume",component:ResumeComponent},
  {path:"bmi",component:BmiComponent},
  {path:"to-do-list",component:ToDoListComponent},
  {path:"to-do-list-add",component:ToDoListAddComponent},
  {path:"to-do-list-detail",component:ToDoListDetailComponent},
  {path:"api-hw",component:ApiHWComponent},
  {path: "weather-detail/:name", component:WeatherDetailComponent },
  {path: "survey", component:WeatherDetailComponent }



// {path: "second", component: SecondComponent},
//重新導向設定 path是去設定條件 redirectTo去設定符合條件你要導向到哪個網址
// pathMatch去設定你是要完全符合(full)條件還是開頭符合(prefix)
  // {path: "abc", redirectTo: "/first",pathMatch:"full"},

//path如果是** 是用來設定錯誤畫面的 component也是設定要呈現什麼內容
//要記得如果要設定錯誤畫面要放在路由設定的最底下
//   {path:"**",component:SecondComponent}
 ]
