import { backgroundColor } from './../../../node_modules/chart.js/dist/plugins/plugin.tooltip.d';
import { ChartData } from './../../../node_modules/chart.js/dist/types/index.d';
import { Component, OnInit } from '@angular/core';
import Chart from 'chart.js/auto';
@Component({
  selector: 'app-chart',
  imports: [],
  templateUrl: './chart.component.html',
  styleUrl: './chart.component.scss'
})
export class ChartComponent {


  chartArray = [
    {
      id: '1',
      labels: ['餐費', '交通費', '租金'],
      label: '支出比',
      data: [12000, 3000, 9000],
      backgroundColor: [
        'rgb(255, 99, 132)',
        'rgb(54, 162, 235)',
        'rgb(255, 205, 86)',
      ]
    },
    {
      id: '2',
      labels: ['早餐', '午餐', '晚餐'],
      label: '費用',
      data: [30, 120, 180],
      backgroundColor: [
        '#894343ff',
        '#894374ff',
        '#24c251ff',
      ],
    }
  ];


//  chart = new Chart(ctx, {
//   //pie是圓餅圖,doughnut是環狀圖
//   type: 'pie',
//   data: data,

ngOnInit(): void {
  for (let chartData of this.chartArray){
  let ctx = document.getElementById('chart') as HTMLCanvasElement;
  }
  let data = {
    labels:ChartData.labels,
    datasets:[
      {
        labels:chartData.label,
        data:chartData.label,
        backgroundColor:chartData.backgroundColor,
        //設定hover時的偏移量，滑鼠移上去表會偏移，方便觀看選種的項目
        hoverOffset: 4,
      }
    ]


  }









}









}
