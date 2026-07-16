namespace WeatherForecast.Server.Model;
public class Current {
    public string? time { get; set; }
    public double? temperature_2m { get; set; }
    public string rain { get; set; } 
    public int is_day { get; set; }
    public string? showers { get; set; }
}
