const { spawn } = require("child_process");

function getStreamUrls(videoUrl) {
    return new Promise((resolve, reject) => {
        const yt = spawn("yt-dlp", [
            "--js-runtimes", "node",
            "--remote-components", "ejs:github",
            "-f", "bestvideo+bestaudio",
            "-g",
            videoUrl
        ]);

        let data = "";

        yt.stdout.on("data", chunk => {
            data += chunk.toString();
        });

        yt.stderr.on("data", err => {
            console.error("yt-dlp error:", err.toString());
        });

        yt.on("close", code => {
            if (code === 0) {
                const urls = data.trim().split("\n");

                resolve({
                    video: urls[0],  // best video
                    audio: urls[1]   // best audio
                });
            } else {
                reject("Failed to fetch stream URLs");
            }
        });
    });
}

module.exports = { getStreamUrls };