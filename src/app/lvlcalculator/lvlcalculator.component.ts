import { FormsModule } from '@angular/forms';
import { Component } from '@angular/core';
import { RouterOutlet, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-lvlcalculator',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './lvlcalculator.component.html',
  styleUrl: './lvlcalculator.component.scss'
})
export class LvlcalculatorComponent {
  constructor(private  activatedRoute:ActivatedRoute){}
  title = 'upgradegame';

  lvl:number=1;
  attack:number=10;
  defence:number=10;
  newlvl:number=0;
//能不能輸入框內沒有初始直 直接輸入
// newlvl: number | null = null;
  ngOnInit(): void {
        console.log(this.activatedRoute.snapshot.paramMap.get('name'));
        console.log(this.activatedRoute.snapshot.queryParamMap.get('name'));
      }



  lvlUp(){
      this.lvl=this.lvl+1;
      console.log(this.lvl);
      this.attack=this.lvl*3;
      this.defence=this.lvl*2;
  }
  lvlDown(){
      if(this.lvl>=1){
        this.lvl=this.lvl-1;
      console.log(this.lvl);
      this.attack=this.lvl*3;
      this.defence=this.lvl*2;
      }else{
        alert('等級不能小於1')
      }

  }
  changeLvl(){
    if(this.newlvl !== null &&this.newlvl<=0){
      alert('請輸入正整數');
      return;
    }
    this.lvl=this.newlvl;
    this.attack=this.newlvl*3;
    this.defence=this.newlvl*2;
  }
  restart(){
    this.lvl=1;
    this.attack=10;
    this.defence=10;
    this.newlvl = 0;
  }



}


