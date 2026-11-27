# TheeMusicSensei Music Learning Arcade

A static K–5 music education website featuring six original classroom games. No server, build step, accounts, or external libraries required. Homepage language toggle switches English/Spanish; games retain their existing bilingual cues. Weather Maestro is a visual matching game without audio.

## Run locally
Open index.html in Chrome, or use VS Code Live Server.

## Publish with GitHub Pages
1. Create a public repository named music-learning-arcade.
2. Upload the CONTENTS of this folder (index.html, styles.css, script.js, README.md, games/), not the enclosing folder or ZIP. Commit to main.
3. Settings > Pages > Deploy from a branch > main > /(root) > Save.
4. Open https://YOUR-USERNAME.github.io/music-learning-arcade/ after deployment.
5. Share the homepage or individual games, e.g. games/music-producer-studio.html. Test on a school Chromebook first.

## Project structure
- index.html: game directory and language controls
- styles.css: responsive homepage design
- script.js: language switching
- games/: six self-contained HTML games, with return links

No student data is collected by the game code. Hosting providers may maintain standard access logs. Audio requires user interaction.
