# Country Weather (CLI)

Enter a country name in the terminal and get its **temperature, latitude and longitude**.

- Geocoding API: Mapbox (country name -> latitude/longitude)
- Weather API: WeatherAPI (latitude/longitude -> current temperature)

## Run

```bash
npm install
node app.js
```

```
Enter a country name: Egypt

========== Result ==========
Country     : Egypt
Temperature : 27.3 °C
Condition   : Sunny
Latitude    : 26.49
Longitude   : 29.86
============================
```

## Error handling

| Case | Message |
|---|---|
| Empty input | `you must enter a country name` |
| Country not found | `Country not found: "<name>"` |
| Wrong / expired token or key | `API error (geocoding / weather): ...` |
| No internet, DNS failure, timeout, refused connection | `Network error: ...` |

## Using your own keys (optional)

The lecture keys are used by default. To use yours:

```bash
MAPBOX_TOKEN=xxx WEATHER_KEY=yyy node app.js
```

## Structure

```
app.js            # prompt + display
config.js         # keys / URLs
utils/geocode.js  # country -> lat/lon
utils/forecast.js # lat/lon -> temperature
utils/errors.js   # friendly network error messages
```
