using Microsoft.AspNetCore.WebUtilities;
using Newtonsoft.Json;
using WeatherForecast.Server.Interfaces;
using WeatherForecast.Server.Model;

namespace WeatherForecast.Server.Services;

public class WeatherforecastService : IWeatherforcastService {
    private readonly HttpClient _httpClient;
    private readonly IConfiguration _configuration;
    public WeatherforecastService(HttpClient httpClient, IConfiguration configuration) {
        this._httpClient = httpClient;
        this._configuration = configuration;
    }

    public async Task<WeatherforecastResponseModel> GetWeatherforecast() {
        Dictionary<string, string> param = new Dictionary<string, string> {
            ["latitude"] = _configuration["ApiConfiguration:latitude"]!.ToString(),
            ["longitude"] = _configuration["ApiConfiguration:longitude"]!.ToString(),
            ["hourly"] = _configuration["ApiConfiguration:hourly"]!.ToString(),
            ["timezone"] = _configuration["ApiConfiguration:timezone"]!.ToString(),
            //["forecast_days"] = _configuration["ApiConfiguration:forecast_days"]!.ToString(),
            //["current"] = _configuration["ApiConfiguration:current"]!.ToString(),
            ["daily"] = _configuration["ApiConfiguration:daily"]!.ToString()
        };

        try {
            var queryParameter = QueryHelpers.AddQueryString(_httpClient.BaseAddress!.ToString(), param!);
            HttpResponseMessage response = await _httpClient.GetAsync(queryParameter);

            if (response.IsSuccessStatusCode) {
                var content = await response.Content.ReadAsStringAsync();
                WeatherforecastResponseModel? responseModel = JsonConvert.DeserializeObject<WeatherforecastResponseModel>(content);
                if (responseModel == null) {
                    throw new Exception("Failed to deserialize weather info.");
                }
                return responseModel;
            }
        } catch (Exception e){
            throw new Exception($"Faile get weather info:{e.Message}");
        }
        return new WeatherforecastResponseModel();
    }
}
