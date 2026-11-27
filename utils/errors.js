// Turns a low-level `request` error into a friendly message.
const describeNetworkError = (error, service) => {
    switch (error.code) {
        case "ENOTFOUND":
        case "EAI_AGAIN":
            return `Network error: cannot reach the ${service} service. Check your internet connection.`
        case "ETIMEDOUT":
        case "ESOCKETTIMEDOUT":
            return `Network error: the ${service} service took too long to respond. Try again later.`
        case "ECONNREFUSED":
        case "ECONNRESET":
            return `Network error: the ${service} service refused or dropped the connection.`
        default:
            return `Network error: unable to connect to the ${service} service (${error.code || error.message}).`
    }
}

module.exports = { describeNetworkError }
