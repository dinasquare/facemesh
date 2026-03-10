import React, { useEffect, useRef } from 'react'
import './App.css'
import * as tf from "@tensorflow/tfjs";
import "@tensorflow/tfjs-backend-webgl";
import * as faceLandmarksDetection from "@tensorflow-models/face-landmarks-detection";
import Webcam from 'react-webcam';
import { drawMesh } from './utilities';

function App() {
  //setup referencves for webcam and canvas
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const requestRef = useRef(); // Tracks the animation frame

  //load facemesh
  const runFacemesh = async () => {

    const model = faceLandmarksDetection.SupportedModels.MediaPipeFaceMesh;

    // create detector
    const detectorConfig = {
      runtime: 'tfjs',
      refineLandmarks: true, //iris tracking
    };
    const detector = await faceLandmarksDetection.createDetector(model, detectorConfig);

    //detection loop
    detect(detector);
  };

  //detect function
  const detect = async (detector) => {
    if (
      webcamRef.current !== null &&
      webcamRef.current.video.readyState === 4
    ) {
      //get video properties
      const video = webcamRef.current.video;
      const videoWidth = webcamRef.current.video.videoWidth;
      const videoHeight = webcamRef.current.video.videoHeight;
      
      // Only update canvas dimensions if they don't match the video

      if (canvasRef.current.width !== videoWidth) {
        webcamRef.current.video.width = videoWidth;
        webcamRef.current.video.height = videoHeight;
        canvasRef.current.width = videoWidth;
        canvasRef.current.height = videoHeight;
      }

      //estimation call
      const faces = await detector.estimateFaces(video, {
        flipHorizontal: false
      });

      if (faces.length > 0) { 
        console.log(faces);
    }

    //get canvas context for drawing
    const ctx = canvasRef.current.getContext("2d");
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    if (faces.length > 0) { 
     drawMesh(faces, ctx);
}
    drawMesh(faces, ctx);
  };

  // Queue up the next frame immediately
    requestRef.current = requestAnimationFrame(() => detect(detector));
  };

  useEffect(() => {
    runFacemesh();
    
    // Cleanup function to stop the loop if the component unmounts
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, []);
  
  return (
      <div className='App'>
        <header className="App-header">
        <Webcam ref = {webcamRef} style={
          {
            position:"relative",
            marginLeft:"auto",
            marginRight:"auto",
            left:0,
            right:0,
            textAlign:"center",
            zIndex:9,
            width:640,
            height:480,
          }
        } />
        <canvas ref = {canvasRef} style={
          {
            position:"absolute",
            marginLeft:"auto",
            marginRight:"auto",
            left:0,           
            right:0,
            textAlign:"center",
            zIndex:9,
            width:640,
            height:480,
          }
        } />  
        </header>
      </div>
  )
}

export default App
