// src/Components/Camera/CameraCapture.jsx
import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Camera.css";

export default function CameraCapture() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const navigate = useNavigate();

  const [stream, setStream] = useState(null);
  const [captured, setCaptured] = useState(null);

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      alert("Camera access denied!");
    }
  };

  const stopCamera = () => {
    if (stream) stream.getTracks().forEach((t) => t.stop());
  };

  const captureImage = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    canvas.width = 300;
    canvas.height = 250;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const dataUrl = canvas.toDataURL("image/png");

    stopCamera();
    setCaptured(dataUrl);
  };

  const useThisPhoto = () => {
    navigate("/student-register", { state: { capturedImage: captured } });
  };

  const retakePhoto = () => {
    setCaptured(null);
    startCamera();
  };

  return (
    <div className="camera-container">
      <h2 className="camera-title">Capture Your Photo</h2>

      {!captured && (
        <>
          <video ref={videoRef} autoPlay className="camera-video" />
          <div className="camera-buttons">
            <button onClick={startCamera}>Start Camera</button>
            <button onClick={captureImage}>Capture</button>
          </div>
        </>
      )}

      {captured && (
        <>
          <img src={captured} alt="Captured" className="captured-image" />
          <div className="camera-buttons">
            <button onClick={retakePhoto}>Retake</button>
            <button onClick={useThisPhoto}>Use Photo</button>
          </div>
        </>
      )}

      <canvas ref={canvasRef} style={{ display: "none" }} />

      <button className="back-btn" onClick={() => navigate("/student-register")}>
        Back To Registration
      </button>
    </div>
  );
}
