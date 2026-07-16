using Microsoft.AspNetCore.Mvc;
using WeatherForecast.Server.Interfaces;

namespace WeatherForecast.Server.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class WeatherForecastController : ControllerBase
    {
        private static readonly string[] Summaries = new[]
        {
            "Freezing", "Bracing", "Chilly", "Cool", "Mild", "Warm", "Balmy", "Hot", "Sweltering", "Scorching"
        };

        private readonly ILogger<WeatherForecastController> _logger;
        private readonly IWeatherforcastService _weatherforcastService;


        public WeatherForecastController(
            ILogger<WeatherForecastController> logger,
            IWeatherforcastService weatherforcastService)
        {
            _logger = logger;
            _weatherforcastService = weatherforcastService;
        }

        [HttpGet(Name = "GetWeatherForecast")]
        public IEnumerable<WeatherForecast> Get()
        {
            return Enumerable.Range(1, 5).Select(index => new WeatherForecast {
                Date = DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
                TemperatureC = Random.Shared.Next(-20, 55),
                Summary = Summaries[Random.Shared.Next(Summaries.Length)]
            })
            .ToArray();
        }

        [HttpGet("GetWeatheforecastCurrent")]
        public async Task<IActionResult> GetWeatherforecastCurrent() {
            var response = await _weatherforcastService.GetWeatherforecast();
            return Ok(response);
        }
    }
}
