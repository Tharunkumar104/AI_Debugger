from fastapi import FastAPI
import re

app = FastAPI()

def redact(text):
    text = re.sub(r"\b\d{1,3}(\.\d{1,3}){3}\b", "[REDACTED_IP]", text)
    text = re.sub(r"(C:\\\\[^ ]+)|(\/[^\s]+)", "[REDACTED_PATH]", text)
    text = re.sub(r"[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}", "[REDACTED_EMAIL]", text)
    text = re.sub(r"apikey=[A-Za-z0-9]+", "[REDACTED_API_KEY]", text)
    text = re.sub(r"\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}", "[REDACTED_TIMESTAMP]", text)
    return text

@app.post("/redact")
async def redact_log(body: dict):
    log = body.get("log", "")
    clean = redact(log)
    return {"redacted": clean}
