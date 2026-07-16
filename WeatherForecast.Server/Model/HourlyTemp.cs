namespace WeatherForecast.Server.Model;

public class Hourly {

    public List<string> time { get; set; } = new List<string>();
    public List<double> temperature_2m { get; set; } = new List<double>();

}
