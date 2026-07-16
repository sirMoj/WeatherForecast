using WeatherForecast.Server.Model;

namespace WeatherForecast.Server.Interfaces;

public interface IWeatherforcastService {
    Task<WeatherforecastResponseModel> GetWeatherforecast();
}
