# BrushForge-3D

**[Open online](https://flaakira.github.io/brushforge/)** · **[Download for Windows](https://github.com/flaakira/brushforge/releases/latest/download/BrushForge-Setup.exe)** · **[Stats](https://flaakira.github.io/brushforge/stats.html)**

A simple, Paint-like editor for 3D printing files. It opens and saves STL and 3MF (and opens OBJ), and works offline: your files never leave your computer.

- Move, rotate, resize, combine and cut parts, or erase loose sections one by one
- Color whole parts, single sections or faces; colors are kept in 3MF for Bambu Studio
- Words: click any face to place text, then edit its wording, font, size and depth at any time
- Negative: turn any item into a cutter that removes material from the parts it touches, like Negative Part in Bambu Studio
- Center, drop to bed, and stack one item on any side of another
- Shape gallery (full shape or outline only) and free drawing
- Image to 3D: turn a logo or drawing into a part, cut colors out, and link loose sections so it prints in one piece
- Spinning ornament: put a drawing or a 3D model inside three rings that spin, and save it ready to print on the Bambu Lab A1
- Print check: looks for floating or off-bed parts, thin walls and unsupported areas, with a picture of each spot in red; it never blocks saving
- Copy and paste parts with Ctrl+C and Ctrl+V
- Editable step history
- Save a project file (`.brushforge`) that keeps everything editable, or export 3MF and STL for printing
- Continue the last project when you open the app (a copy is kept on your computer only)
- Side tabs collapse or close to give the drawing more room
- Built-in help: click **?** and point at or click any option, or type a question
- 10 languages: English, Mandarin Chinese, Hindi, Spanish, Arabic, French, Bengali, Portuguese (Brazil), Russian and Indonesian; light and dark mode

## Use it online

**[Open BrushForge-3D in your browser](https://flaakira.github.io/brushforge/)**: nothing to install. Your files are not uploaded; everything runs on your computer. Works best on a computer with Chrome or Edge.

The online page counts visits and download clicks anonymously, with an approximate country taken from the time zone (see **Privacy** at the bottom of the page). The installed app counts nothing.

## Install on Windows

**[Download BrushForge-Setup.exe](https://github.com/flaakira/brushforge/releases/latest/download/BrushForge-Setup.exe)** and run it. (The "Download ZIP" button only contains the source code.) Requires Windows with Google Chrome or Microsoft Edge.
The installer is not digitally signed, so Windows may show an "unknown publisher" warning.

From version 1.2, the installed app has an **Updates** button that checks for a new version and installs it. It only goes online when you click it.

## Build

On Windows, with Node.js and Python installed: `npm install`, then `python build.py`.

Third-party licenses: `LICENCAS.txt`. Not affiliated with Microsoft or Bambu Lab. Notas em português: `LEIA-ME.md`.
