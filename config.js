module.exports = {
    mapboxToken: process.env.MAPBOX_TOKEN || "",
    weatherKey: process.env.WEATHER_KEY || "",
    mapboxUrl: process.env.MAPBOX_URL || "https://api.mapbox.com/geocoding/v5/mapbox.places/",
    weatherUrl: process.env.WEATHER_URL || "https://api.weatherapi.com/v1/current.json",
    timeout: 10000 
}