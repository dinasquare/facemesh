# Face Mesh (React + TensorFlow.js)

Real-time face landmark detection in the browser using:
- React + Vite
- TensorFlow.js
- `@tensorflow-models/face-landmarks-detection`
- Webcam input via `react-webcam`

The app draws face mesh landmarks on a canvas layered over the webcam feed.

## Features

- Live webcam capture
- Face landmark detection loop with `requestAnimationFrame`
- Canvas overlay for mesh drawing
- Uses `MediaPipeFaceMesh` model via TensorFlow.js runtime

## Tech Stack

- React 19
- Vite 7
- TensorFlow.js 4
- `@tensorflow-models/face-landmarks-detection` 1.x
- `react-webcam`

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Start development server

```bash
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

### 3) Allow camera access

When prompted by the browser, allow webcam permissions.

## Available Scripts

- `npm run dev`: Start local dev server
- `npm run build`: Production build
- `npm run preview`: Preview production build locally
- `npm run lint`: Run ESLint

## How It Works

1. `App.jsx` creates webcam and canvas refs.
2. On mount, the app initializes TensorFlow.js and creates the face detector.
3. A detection loop runs with `requestAnimationFrame`.
4. Each frame:
   - reads webcam video dimensions
   - runs `detector.estimateFaces(...)`
   - clears canvas and draws mesh points/triangles via `drawMesh(...)`
5. On unmount, animation frames are cancelled.

## Project Structure

```text
src/
  App.jsx          # Webcam + detector setup + render loop
  utilities.jsx    # Mesh drawing helpers and triangulation data
  App.css          # App styles
  main.jsx         # React entry point
```

## Runtime Options

Current configuration uses TensorFlow.js runtime:

```js
const detectorConfig = {
  runtime: "tfjs",
  refineLandmarks: true,
};
```

You can switch to MediaPipe runtime if needed:

```js
const detectorConfig = {
  runtime: "mediapipe",
  solutionPath: "https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh",
  refineLandmarks: true,
};
```

## Troubleshooting

- `TypeError: facemesh.load is not a function`
  - Use `faceLandmarksDetection.createDetector(...)` (new API), not `load(...)`.

- Camera does not show
  - Confirm browser camera permissions.
  - Serve over `localhost` (or HTTPS in non-local environments).
  - Make sure no other app is exclusively locking the camera.

- Blank canvas / no landmarks
  - Wait for `video.readyState === 4` before detection.
  - Check browser console for model loading errors.
  - Verify `drawMesh` is called with returned `faces`.

## Notes

- The production JS bundle is large due to TensorFlow/model dependencies.
- This project is intended as a real-time face mesh demo/starter.
