import { Component, OnInit } from '@angular/core';
import { HttpClientService } from '../@service/http-client.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-weather-detail',
  imports: [],
  templateUrl: './weather-detail.component.html',
  styleUrl: './weather-detail.component.scss'
})
export class WeatherDetailComponent {
    townName = '';
    data: any;
  constructor(private route: ActivatedRoute, private httpClientService: HttpClientService) {}
  ngOnInit() {
    this.townName = this.route.snapshot.paramMap.get('name') || '';
    this.httpClientService.getApiHW()
    .subscribe((res:any) => {
      const all = res.records.Locations[0].Location;
      this.data = all.find((x: any) => x.locationName === this.townName);
      console.log(res);
    });

  }

}
