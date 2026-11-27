const readline = require("readline")
const geocode = require("./utils/geocode")
const forecast = require("./utils/forecast")

const rl = readline.createInterface({ input: process.stdin, output: process.stdout })

rl.question("Enter a country name: ", (answer) => {
    rl.close()
    const country = answer.trim()

    if (!country) {
        console.log("Error: you must enter a country name.")
        process.exitCode = 1
        return
    }

    geocode(country, (error, location) => {
        if (error) {
            console.log("Error: " + error)
            process.exitCode = 1
            return
        }

        forecast(location.latitude, location.longitude, (error, weather) => {
            if (error) {
                console.log("Error: " + error)
                process.exitCode = 1
                return
            }

            console.log("\n========== Result ==========")
            console.log("Country     : " + location.place)
            console.log("Temperature : " + weather.temperature + " °C")
            console.log("Condition   : " + weather.condition)
            console.log("Latitude    : " + location.latitude)
            console.log("Longitude   : " + location.longitude)
            console.log("============================")
        })
    })
})
