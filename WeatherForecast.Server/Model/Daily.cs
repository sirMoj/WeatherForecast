namespace WeatherForecast.Server.Model;

public class Daily {
    public List<string> time { get; set; }
    public List<int> weather_code { get; set; }
    public List<double> temperature_2m_max { get; set; } = new List<double>();
    public List<double> temperature_2m_min { get; set; } = new List<double>();
    public List<double> wind_speed_10m_max { get; set; } = new List<double>();
    public List<double> rain_sum { get; set; } = new List<double>();
}
