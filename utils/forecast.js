const request = require("request")
const config = require("../config")
const { describeNetworkError } = require("./errors")

const forecast = (latitude, longitude, callback) => {
    const url =
        config.weatherUrl + "?key=" + encodeURIComponent(config.weatherKey) +
        "&q=" + latitude + "," + longitude

    request({ url, json: true, timeout: config.timeout }, (error, response) => {
        if (error) {
            callback(describeNetworkError(error, "weather"), undefined)
        } else if (response.body && response.body.error) {
            const e = response.body.error
            const prefix = [1002, 2006, 2007, 2008].includes(e.code) ? "invalid or unusable API key - " : ""
            callback("API error (weather): " + prefix + e.message, undefined)
        } else if (!response.body || !response.body.current) {
            callback("API error (weather): unexpected response from the service.", undefined)
        } else {
            callback(undefined, {
                temperature: response.body.current.temp_c,
                condition: response.body.current.condition.text
            })
        }
    })
}

module.exports = forecast
