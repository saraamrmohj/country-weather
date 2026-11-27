const request = require("request")
const config = require("../config")
const { describeNetworkError } = require("./errors")

const geocode = (address, callback) => {
    const url =
        config.mapboxUrl + encodeURIComponent(address) + ".json" +
        "?types=country&limit=1&access_token=" + encodeURIComponent(config.mapboxToken)

    request({ url, json: true, timeout: config.timeout }, (error, response) => {
        if (error) {
            callback(describeNetworkError(error, "geocoding"), undefined)
        } else if (response.statusCode === 401 || response.statusCode === 403) {
            callback("API error (geocoding): invalid or unauthorized access token.", undefined)
        } else if (response.body && response.body.message) {
            callback("API error (geocoding): " + response.body.message, undefined)
        } else if (!response.body || !Array.isArray(response.body.features)) {
            callback("API error (geocoding): unexpected response from the service.", undefined)
        } else if (response.body.features.length === 0) {
            callback(`Country not found: "${address}". Check the spelling and try again.`, undefined)
        } else {
            const feature = response.body.features[0]
            callback(undefined, {
                longitude: feature.center[0],
                latitude: feature.center[1],
                place: feature.place_name
            })
        }
    })
}

module.exports = geocode
