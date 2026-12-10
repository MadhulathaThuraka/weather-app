
package com.weatherapp.backend;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;
import java.util.Map;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class WeatherController {

    private final RestTemplate restTemplate = new RestTemplate();

    @GetMapping("/api/weather")
    public Map getWeather(@RequestParam String city) {

        String geoUrl =
            "https://geocoding-api.open-meteo.com/v1/search?name="
            + city.replace(" ", "%20") + "&count=1";

        Map locationData = restTemplate.getForObject(
            geoUrl, Map.class
        );

        var results = (java.util.List<Map>) locationData.get("results");

        if (results == null || results.isEmpty()) {
            throw new RuntimeException("City not found");
        }

        Map location = results.get(0);

        double latitude = ((Number) location.get("latitude")).doubleValue();
        double longitude = ((Number) location.get("longitude")).doubleValue();

        String weatherUrl =
            "https://api.open-meteo.com/v1/forecast?latitude="
            + latitude + "&longitude=" + longitude
            + "&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code"
            + "&daily=weather_code,temperature_2m_max,temperature_2m_min"
            + "&timezone=auto&forecast_days=5";

        Map weatherData = restTemplate.getForObject(
            weatherUrl, Map.class
        );

        return weatherData;
    }
}

