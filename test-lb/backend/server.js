const express = require("express");
const app = express();

const os = require("os");

const PORT = process.env.PORT || 3000;
const BACKEND_ID = process.env.BACKEND_ID || 'backend-local';

app.get("/api/info", (req, res) => {
    res.json({
        backend_id: BACKEND_ID,
        hostname: os.hostname(),
        time: new Date().toISOString
    });
});

app.get("/api/health", (req, res) => {
    res.status(200).send("ok");
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
