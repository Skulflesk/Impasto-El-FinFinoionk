 document.getElementById("startOverlay").addEventListener("click", startGame, { once: true });

        function startGame() {

            document.getElementById("startOverlay").style.display = "none";

            // Load modules after click
            const scripts = [
                "bird.js",
                "pipeObstacle.js",
                "challenges.js",
                "challengesColor.js"
            ];

            scripts.forEach(src => {
                const s = document.createElement("script");
                s.type = "module";
                s.src = src;
                document.body.appendChild(s);
            });

        }