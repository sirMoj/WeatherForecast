namespace WeatherForecast.Server.Model;

public class WeatherforecastResponseModel {
    //public Hourly? hourly { get; set; }
    //public Current? current { get; set; }

    public DailyUnits? daily_units { get; set; }
    public Daily? daily { get; set; }
}
