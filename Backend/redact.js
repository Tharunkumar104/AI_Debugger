function redactSensitiveData(text) {
    return text
        .replace(/\b\d{1,3}(\.\d{1,3}){3}\b/g, "[REDACTED_IP]")
        .replace(/(C:\\\\[^ ]+)|(\/[^\s]+)/g, "[REDACTED_PATH]")
        .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[REDACTED_EMAIL]")
        .replace(/apikey=[A-Za-z0-9]+/g, "[REDACTED_API_KEY]")
        .replace(/\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}/g, "[REDACTED_TIMESTAMP]");
}

module.exports = { redactSensitiveData };
