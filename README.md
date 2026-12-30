# THE BIRTHDAY QUEST — A Journey Made With Love

A magical, pink-and-purple interactive birthday adventure website crafted as a personal gift for your sister (**December 30, 2026**).

---

## Project Structure

```text
birthday-quest/
├── index.html          # Main application markup (Welcome, Map, 7 Levels, Modals)
├── style.css           # Magical pink/purple glassmorphic theme & animations
├── script.js           # Central CONFIG + full game logic + LocalStorage state
├── README.md           # Setup & personalisation instructions
└── assets/
    ├── photos/         # photo1.jpg .. photo18.jpg
    ├── audio/          # birthday-music.mp3
    ├── video/          # video-message.mp4
    └── icons/          # Custom SVG icons (crown, butterfly, favicon)
```

---

## 1. How to Run Using VS Code Live Server

1. Open **Visual Studio Code**.
2. Go to **File → Open Folder...** and select the `birthday-quest` folder.
3. Make sure the **Live Server** extension (`ritwickdey.LiveServer`) is installed.
4. Open `index.html` and click **Go Live** in the bottom-right status bar (or right-click `index.html` → **Open with Live Server**).
5. The website will open automatically in your browser (e.g., `http://127.0.0.1:5500/`).

> **Why Live Server?** Opening via a local server ensures smooth media loading, relative paths, and LocalStorage persistence across chapters.

---

## 2. How to Personalise Everything (`script.js`)

Open `script.js` and edit the `CONFIG` object at the very top of the file:

- `sisterName`: Change `"My Sister"` to her real name.
- `birthdayDate`: Defaults to `"December 30, 2026"`.
- `secretCode`: Defaults to `"LOVE30"` (used in Level 6).
- `photos` & `photoCaptions`: List your 18 photo filenames and their heartfelt captions.
- `quizQuestions` & `quizSurpriseMessage`: Customise the Level 3 multiple-choice questions, answers, and final message.
- `treasureClues` & `treasureSecretMessage`: Customise the Level 4 riddles, accepted answers, and hints.
- `specialMoments`: Edit the Level 5 timeline chapters and captions.
- `secretMessage`: Edit the Level 6 secret vault message.
- `birthdayLetter`: Write your personal multi-paragraph birthday letter for Level 7.

---

## 3. How to Add Your Photos

1. Prepare **18 photos** (JPG, JPEG, PNG, or WebP).
2. Rename them to `photo1.jpg`, `photo2.jpg`, ..., `photo18.jpg` (or keep your own filenames and update `CONFIG.photos` in `script.js`).
3. Copy them into `birthday-quest/assets/photos/`, replacing the starter placeholder images.
4. Update `CONFIG.photoCaptions` in `script.js` to match each photo!

---

## 4. How to Add Background Music

1. Choose an `.mp3` song file.
2. Rename it to `birthday-music.mp3`.
3. Place it at:
   ```text
   birthday-quest/assets/audio/birthday-music.mp3
   ```
4. Music never autoplays before user interaction. Clicking **Music: OFF** on the Welcome screen or top bar starts your song and keeps it playing smoothly across every level.
5. If no MP3 file is present yet, the site gracefully plays a gentle built-in Web Audio music-box melody instead.

---

## 5. How to Add Your Personal Video Message

1. Record or export your personal birthday video in `.mp4` format (H.264/AAC recommended for all browsers).
2. Rename it to `video-message.mp4`.
3. Place it at:
   ```text
   birthday-quest/assets/video/video-message.mp4
   ```
4. In **Level 7 (The Grand Birthday Finale)**, the video frame provides play/pause, seek bar, and volume controls. If no file is present yet, a styled placeholder message appears gracefully.

---

## 6. Resetting Game Progress

Progress unlocks levels 1 → 7 sequentially and is stored in browser `localStorage`. You can reset progress anytime from the **Adventure Map** using the **Reset Progress** button.
