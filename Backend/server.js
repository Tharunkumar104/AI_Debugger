const express = require("express");
const cors = require("cors");
const multer = require("multer");
const crypto = require("crypto");
const { analyzeWithAI } = require("./analyze");
const { saveAnalysis, findByHash } = require("./db");

const axios = require("axios");

async function callPythonRedactor(text) {
    const res = await axios.post("http://localhost:8000/redact", {
        log: text
    });
    return res.data.redacted;
}


const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

app.post("/upload", upload.single("file"), async (req, res) => {
    const fileContent = req.file ? require("fs").readFileSync(req.file.path, "utf8") : "";

    // 1) Calculate SHA-256 hash
    const hash = crypto.createHash("sha256").update(fileContent).digest("hex");

    // 2) Check cache
    const cached = await findByHash(hash);
    if (cached) {
        return res.json({ reused: true, analysis: cached });
    }

    // 3) Redact sensitive data
    const redacted = await callPythonRedactor(fileContent);


    // 4) Send to AI
    const analysis = await analyzeWithAI(redacted);

    // 5) Save to DB
    await saveAnalysis(hash, req.file.originalname, fileContent, analysis);

    res.json({ reused: false, analysis });
});

app.get("/history", async (req, res) => {
    const db = require("./db").db;
    db.all("SELECT * FROM logs ORDER BY created_at DESC", [], (err, rows) => {
        res.json(rows);
    });
});

app.listen(5000, () => console.log("Backend running on port 5000"));
