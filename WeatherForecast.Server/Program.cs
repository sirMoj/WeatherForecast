using WeatherForecast.Server.Interfaces;
using WeatherForecast.Server.Services;

namespace WeatherForecast.Server;
public class Program {
    public static void Main(string[] args) {
        var builder = WebApplication.CreateBuilder(args);
        var clientUrl = builder.Configuration["ClientUrl"]!;
        var cors = "AngularWeatherforecast";
        // Add services to the container.

        builder.Services.AddControllers();
        // Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
        builder.Services.AddEndpointsApiExplorer();
        builder.Services.AddSwaggerGen();

        builder.Services.AddHttpClient<IWeatherforcastService, WeatherforecastService>(client => {
            client.BaseAddress = new Uri(builder.Configuration["ApiConfiguration:BaseUrl"]!);
        });

        builder.Services.AddCors(options => {
            options.AddPolicy(cors, policy => {
                policy.WithOrigins(clientUrl)
                .AllowAnyHeader()
                .AllowAnyMethod();
            });
        });

        var app = builder.Build();

        app.UseDefaultFiles();
        app.UseStaticFiles();

        // Configure the HTTP request pipeline.
        if (app.Environment.IsDevelopment()) {
            app.UseSwagger();
            app.UseSwaggerUI();
        }
        app.MapGet("/test-fallback", () => "Fallback works");
        app.UseCors(cors);
        app.UseHttpsRedirection();
        app.UseAuthorization();
        app.MapControllers();
        app.MapFallbackToFile("/index.html");

        app.Run();
    }
}
