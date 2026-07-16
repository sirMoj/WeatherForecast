import { CurrentDto } from "./current-dto";
import { Daily } from "./daily";
import { Dailyunits } from "./dailyunits";
import { hourlyDto } from "./hourly-dto";

export interface weatherforecastDto {
  //hourly: hourlyDto;
  //current: CurrentDto;
  daily_units: Dailyunits;
  daily: Daily;
}
