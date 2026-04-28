const express = require("express");
const { getStreamUrls } = require("./ytService");

const app = express();
const PORT = 3000;

// API endpoint
app.get("/stream", async (req, res) => {
    const url = req.query.url;

    if (!url) {
        return res.status(400).json({ error: "URL is required" });
    }

    try {
        const data = await getStreamUrls(url);

        res.json({
            success: true,
            video: data.video,
            audio: data.audio
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.toString()
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});