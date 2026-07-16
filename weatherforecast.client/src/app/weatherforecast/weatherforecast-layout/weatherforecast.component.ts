import { Component, OnInit } from '@angular/core';
import {
  ChartModule,
  DateTimeService,
  LineSeriesService,
  LegendService,
  TooltipService,
  ITooltipRenderEventArgs
} from '@syncfusion/ej2-angular-charts';
import { firstValueFrom } from 'rxjs';
import { weatherforecastService } from '../services/weatherforecast-service';
import { weatherforecastDto } from '../dto/wheatherforecast-dto';
import { WmoWeathercodeEnum } from '../enum/wmo-weathercode-enum';

interface WeatherChartData {
  date: Date;
  temperature: number;
  weather: number;
  weather_description: string;
  wind_speed: number;
  rain_sum: number;
}

const CHART_SERVICES = [
  LineSeriesService,
  DateTimeService,
  LegendService,
  TooltipService
];

@Component({
  selector: 'app-weatherforecast',
  standalone: true,
  imports: [ChartModule],
  providers: CHART_SERVICES,
  templateUrl: './weatherforecast.component.html',
  styleUrls: ['./weatherforecast.component.css'],
})
export class weatherforecastComponent implements OnInit {

  public chartData?: WeatherChartData[];
  public axes?: Object[];
  public title = 'Weather Forecast Chart';
  public primaryXAxis?: Object;
  public primaryYAxis?: Object;
  public tooltip?: Object;

  forecastDto?: weatherforecastDto;

  constructor(
    private _weatherService: weatherforecastService
  ) { }

  async ngOnInit(): Promise<void> {

    this.loadChartsData();

    this.forecastDto = await this.getWeatherForecastAsync();

    this.forecastDtoToChartsData(this.forecastDto);
  }


  private async getWeatherForecastAsync(): Promise<weatherforecastDto> {

    return await firstValueFrom(
      this._weatherService.httpGet()
    );

  }


  private loadChartsData(): void {

    this.primaryXAxis = {
      valueType: 'DateTime',
      labelFormat: 'dd/MM'
    };


    this.primaryYAxis = {
      title: 'Temperature (°C)',
      interval: 2
    };


    this.axes = [

      {
        name: 'windAxis',
        title: 'Wind Speed (km/h)',
        opposedPosition: true,
        placeNextToAxis: true,
        interval: 5,
        labelFormat: '{value} km/h'
      },


      {
        name: 'rainAxis',
        title: 'Rain (mm)',
        opposedPosition: false,
        interval: 2,
        labelFormat: '{value} mm'
      },


      {
        name: 'weatherAxis',
        title: 'Weather Code',
        opposedPosition: true,
        placeNextToAxis: true,
        labelFormat: '{value}'
      }

    ];


    this.tooltip = {
      enable: true,
    };

  }


  private forecastDtoToChartsData(
    forecastdto: weatherforecastDto
  ): void {

    this.chartData = forecastdto.daily.time.map(
      (timeValue, index) => ({
        date: new Date(timeValue),
        temperature: forecastdto.daily.temperature_2m_max[index],
        weather: forecastdto.daily.weather_code[index],
        weather_description: WmoWeathercodeEnum[forecastdto.daily.weather_code[index]]?? 'Unkown',
        wind_speed:forecastdto.daily.wind_speed_10m_max[index],
        rain_sum:forecastdto.daily.rain_sum[index]
      })
    );
  }

  public tooltipRender(args: ITooltipRenderEventArgs): void {
    if (args.series.name === 'Weather Code') {
      const pointIndex = args.point.index;

      if (this.chartData && this.chartData[pointIndex]) {
        const description = this.chartData[pointIndex].weather_description;

        args.text = `Weather: <b>${description}</b>`;
      }
    }
  }

}
