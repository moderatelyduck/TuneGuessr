# Placeholder Map

The following tokens mark UI areas that depend on runtime data or media we have not finalized yet. Each entry lists the identifier, why it exists, and where to find it inside `designs/screens.html`.

| Identifier | Purpose | Location |
| --- | --- | --- |
| `data-placeholder="playlist-name"` | Real playlist/smart crate name from Spotify API. | Start screen card (around line 47). |
| `data-placeholder="album-art"` | Album artwork pulled from the fetched track. | Play screen, album shell (line 103). |
| `data-placeholder="track-name"` | Track title revealed once the round loads. | Play screen metadata (line 110). |
| `data-placeholder="artist-name"` | Artist/game label for the current track. | Play screen metadata (line 114). |
| `data-placeholder="round-feedback"` | Dynamic attempt/result log entries after submissions. | Play screen log panel (line 168). |
| `data-placeholder="tutorial-media"` | Future looping GIF/video that demonstrates controls. | Tutorial screen info card (line 254). |
| `data-placeholder="top-player"` | Highest scoring player name persisted locally. | Stats screen leaderboard (line 296). |
| `data-placeholder="chart"` | Visualization component once a charting lib is chosen. | Stats screen chart card (line 309). |
| `data-placeholder="seconds-finished"` | Actual seconds the player used before finishing the round. | Game Over screen score detail (line 327). |
| `data-placeholder="round-recap"` | Highlight reel or waveform snapshot for the completed round. | Game Over recap tile (line 339). |

Line numbers correspond to the current revision and may shift with future edits.
