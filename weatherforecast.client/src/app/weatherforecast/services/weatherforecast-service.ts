import { Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { weatherforecastDto } from '../dto/wheatherforecast-dto';

@Injectable({
  providedIn: 'root'
})
export class weatherforecastService{
  private _url = "https://localhost:7026/WeatherForecast";
  
  constructor(private _httpclient: HttpClient) { }

  httpGet(): Observable<weatherforecastDto> {
    return this._httpclient.get<weatherforecastDto>(this._url + '/GetWeatheforecastCurrent');
  }
}
