# tinker-gif-maker

A GIF maker plugin for [TINKER](https://github.com/liriliri/tinker), creating and editing animated GIFs from images or existing GIF files.

![Screenshot](./screenshot.png)

## Features

- **GIF import** — open or drag a GIF into the plugin to decode every frame
- **Frame editing** — add, replace, or delete frames from the frame context menu
- **Frame delay** — set a per-frame duration from 10 ms to 25.5 s, optionally applied to all frames
- **Playback preview** — play, pause, and step through frames with the toolbar controls
- **Background color** — pick the background color used by blank frames
- **New project** — start a blank GIF with a custom width and height
- **GIF export** — save the animation as a GIF file

## Usage

1. Click **Open GIF** or drag a GIF into the plugin to load its frames
2. Click a frame in the strip below the preview to select it — right-click for **Add Frame**, **Replace Frame**, **Set Delay**, and **Delete Frame**
3. Use the playback buttons to preview the animation and step through frames
4. Adjust the timing in the **Set Delay** dialog — enable **Apply to all frames** to change the whole animation at once
5. Click **New GIF** to start a blank project with a custom size, and pick a background color for blank frames
6. Click **Export** to save the animation as a GIF file
