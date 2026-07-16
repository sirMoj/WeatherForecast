using Microsoft.Extensions.Diagnostics.HealthChecks;

namespace WeatherForecast.Server.Model;

public class DailyUnits {

    public string time { get; set; }
    public string weather_code { get; set; }
    public string temperature_2m_max { get; set; }
    public string temperature_2m_min { get; set; }
    public string wind_speed_10m_max { get; set; }
    public string rain_sum { get; set; }
}
