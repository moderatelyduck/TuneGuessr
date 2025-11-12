# PLAN — “Guess the Song: Video Game Edition” (Angular)

This document is the implementation plan for our Angular quiz app that uses the Spotify Web API and a Wordle-style reveal mechanic. It consolidates the class README/requirements with our team’s feature set and the Figma reference UI.

> **TL;DR (MVP)**: Single-round “guess the song” from a curated *video-game OST* playlist pulled via Spotify API. Player chooses how much audio context (1–10 seconds). Less context ⇒ higher potential score. One optional **Year** hint. Local persistence for **Settings** and **Leaderboard**. SFX hooks included with placeholders.

---

## 1) References
- Project overview + guidance (class docs)
  - *Angular Group Project: Who's Who* (overview & tech pointers)
  - *Business Requirements for Who's Who* (configuration page, audio toggle, game over, leaderboard persistence)
- External: Spotify Web API (playlist + tracks), optional Howler.js for audio UX

---

## 2) Figma Reference UI
We’ll use this as a style/interaction guide for controls and screen flow (not pixel-perfect):
![Start Menu mock](./assets/img/start.png)
![Settings mock](./assets/img/settings.png)
![Main Game mock](./assets/img/game.png)
![How to Play mock](./assets/img/tutorial.png)

Key widgets we’ll implement on the **Main** screen:
- Play / Pause / Stop
- Replay (restart from current starting point)
- Slider to choose **allowed song context (1–10 s)**
- Time readout
- Input field for the guess + Submit
- Dropdown for **Year hint**
- Global: Back/Home, Settings (hamburger), Dark/Light toggle

---

## 3) Scope

### Core Gameplay (MVP)
1. **Fetch a random track** from our curated Spotify playlist of video-game songs.
2. **Pick a random starting point** and **gate playback** by the player-selected context (1–10 s).
3. Player types the song title (optionally artist) and submits.
4. **Scoring**: `score = floor(100 / secondsAllowed)`
   - 1 s ⇒ 100 pts; 10 s ⇒ 10 pts (ceiling/floor choice finalized during testing; default `floor`).
5. **Hint (once)**: reveal the **release year** (–X pts penalty, default −3 pts).
6. **End of round**: show result (correct/incorrect), reveal full song, award points, and let player enter name to save to **Leaderboard**.

### Nice-to-Have (post-MVP)
- **Streaks** & average response time
- Daily challenge (seeded song)
- Multi-round game sessions (party mode)
- Additional hint types (genre, platform, first letter)
- Keyboard controls (Space = play/pause, Enter = submit)
- Custom playlist URL for party mode

---

## 4) Screens & Navigation

| Route | Screen | Purpose | Primary Elements |
|---|---|---|---|
| `/` | **Start** | Entry & nav hub | Play button, How-to-Play, Settings, Stats/Leaderboard |
| `/play` | **Main** | Play a round | Visualizer, play/pause/stop, replay, 1–10s slider, hint control, guess input, submit |
| `/settings` | **Settings** | Configure and persist | Volume, Dark/Light, Hard-mode toggles (Pitch-up, Speed-up), SFX enable/disable |
| `/how` | **Tutorial** | Static how-to | Controls explainer, scoring, hints |
| `/stats` | **Leaderboard/Stats** | Persisted high scores | Games played/won, best & avg score, optional total time played |
| `/gameover` | **Game Over** | End-of-round | Final score, name entry, play again/home |

> **Persistence**: Settings + Leaderboard stored locally (`localStorage`). Optional migration to `IndexedDB` if we exceed size or want structured queries.

---

## 5) Data & API

### Spotify Data Model (simplified)
```ts
export interface TrackMeta {
  id: string;
  name: string;           // Track title
  artists: string[];      // Display joined with ", "
  previewUrl?: string;    // 30s preview when available
  durationMs: number;     // For random start points
  albumYear?: number;     // For hint (from album.release_date)
  albumArt: string;       // For result/visuals
}
