import { Component } from '@angular/core';
import { HttpClientService } from '../@service/http-client.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-api-hw',
  imports: [
    CommonModule,
  ],
  templateUrl: './api-hw.component.html',
  styleUrl: './api-hw.component.scss'
})
export class ApiHWComponent {

  towns: any[]=[];
  selectedTown: any = null;
  elementNames:any[]=[];
  selectedElementName: any = null;
  allDates: string[] = [];
  selectedDate: string = '';

  constructor(private httpClientService: HttpClientService,private router: Router) {}
    ngOnInit() {
      this.httpClientService.getApiHW()
      .subscribe((res:any) => {
        // console.log('現在抓到的資料是：',res)  //測試用：確認 API 回傳結構
        this.towns = res.records.Locations[0].Location;
        // this.elementNames = res.records.Locations[1].Location;
      });
    }



// WeatherElement ElementName
  goTown(name: string) {
      //從 towns 陣列中找出名字相符的那區
      this.selectedTown = this.towns.find(t => t.LocationName === name);

      //測試用
      console.log('當前選中區域的所有天氣要素：', this.selectedTown.WeatherElement);
    }
      goElementNames(name: string){
      if (this.selectedTown&&this.selectedTown.WeatherElement){
        this.selectedElementName = this.selectedTown.WeatherElement.find(
        (el: any) => el.ElementName === name);
        // --- 這裡會自動抓出日期清單 ---
        const specialElements = ["3小時降雨機率", "天氣現象", "天氣預報綜合描述"];

        if (specialElements.includes(this.selectedElementName.ElementName)) {
          // 同樣抓 StartTime 作為日期分類依據
          const dates = this.selectedElementName.Time.map((t: any) => t.StartTime.slice(5, 10));
          this.allDates = [...new Set(dates)] as string[];
          this.selectedDate = this.allDates[0];

        }else{
          // 抓出所有日期（月/日）
          const dates = this.selectedElementName.Time.map((t: any) => t.DataTime.slice(5, 10));
          // 過濾掉重複的，只留下不重複的日期
          this.allDates = [...new Set(dates)] as string[];
          // 預設選中第一個日期
          this.selectedDate = this.allDates[0];
        }
      }
  }
  // 先判斷ElementName是不是"3小時降雨機率 天氣現象 天氣預報綜合描述"是的話,要抓他StartTime EndTime

  // goElementNames(name: string){
  //     if (this.selectedTown&&this.selectedTown.WeatherElement){
  //       this.selectedElementName = this.selectedTown.WeatherElement.find(
  //       (el: any) => el.ElementName === name);
  //       // --- 這裡會自動抓出日期清單 ---
  //       if (this.selectedElementName) {
  //         // 抓出所有日期（月/日），例如 ["01/15", "01/16"...]
  //         const dates = this.selectedElementName.Time.map((t: any) => t.DataTime.slice(5, 10));
  //         // 過濾掉重複的，只留下不重複的日期
  //         this.allDates = [...new Set(dates)] as string[];
  //         // 預設選中第一個日期
  //         this.selectedDate = this.allDates[0];
  //       }
  //     }
  // }


      // 傳入整個 ElementValue 陣列
  getValue(values: any[]): string {
    if (!values || values.length === 0) return '--';
    const obj = values[0];
    // 自動找尋：第一個不是空的欄位 (排除陣列物件)
    const key = Object.keys(obj).find(k => obj[k] !== '');
    return key ? obj[key] : '--';
  }
  // isActive(selected: any, current: any, key: string): boolean {
  //   return selected?.[key] === current?.[key];
  // }

    //原本的路由跳轉功能
    // this.router.navigate(['/town',name]);
}
