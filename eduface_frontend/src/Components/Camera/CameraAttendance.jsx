// import React, { useRef, useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import "./Camera.css";

// export default function CameraAttendance() {
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);
//   const navigate = useNavigate();

//   const [stream, setStream] = useState(null);
//   const [captured, setCaptured] = useState(null);

//   useEffect(() => {
//     startCamera();
//     return () => stopCamera();
//   }, []);

//   const startCamera = async () => {
//     try {
//       const mediaStream = await navigator.mediaDevices.getUserMedia({
//         video: true,
//       });
//       setStream(mediaStream);

//       if (videoRef.current) {
//         videoRef.current.srcObject = mediaStream;
//       }
//     } catch (err) {
//       alert("Camera access denied!");
//     }
//   };

//   const stopCamera = () => {
//     if (stream) {
//       stream.getTracks().forEach((t) => t.stop());
//     }
//   };

//   const captureImage = () => {
//     const video = videoRef.current;
//     const canvas = canvasRef.current;

//     canvas.width = 300;
//     canvas.height = 250;

//     const ctx = canvas.getContext("2d");
//     ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

//     const dataUrl = canvas.toDataURL("image/png");

//     stopCamera();
//     setCaptured(dataUrl);
//   };

//   const submitAttendance = async () => {
//   if (!captured) {
//     alert("No image captured!");
//     return;
//   }

//   try {
//     const res = await fetch("http://localhost:5000/api/attendance/mark", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ faceImage: captured })  // ⭐ VERY IMPORTANT
//     });

//     const data = await res.json();
//     alert(data.message);

//     navigate("/student-dashboard");

//   } catch (err) {
//     console.error(err);
//     alert("Attendance failed!");
//   }
// };


//   const retakePhoto = () => {
//     setCaptured(null);
//     startCamera();
//   };

//   return (
//     <div className="camera-container">
//       <h2 className="camera-title">Take Attendance</h2>

//       {!captured && (
//         <>
//           <video ref={videoRef} autoPlay className="camera-video" />
//           <div className="camera-buttons">
//             <button onClick={captureImage}>Capture</button>
//           </div>
//         </>
//       )}

//       {captured && (
//         <>
//           <img src={captured} alt="Captured" className="captured-image" />
//           <div className="camera-buttons">
//             <button onClick={retakePhoto}>Retake</button>
//             <button onClick={submitAttendance}>Submit</button>
//           </div>
//         </>
//       )}

//       <canvas ref={canvasRef} style={{ display: "none" }} />
//     </div>
//   );
// }

import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Camera.css";

export default function CameraAttendance() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const navigate = useNavigate();

  const [stream, setStream] = useState(null);
  const [captured, setCaptured] = useState(null);

  // ----------------------------
  // START CAMERA ON LOAD
  // ----------------------------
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
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
    }
  };

  const captureImage = () => {
    const canvas = canvasRef.current;
    const video = videoRef.current;

    canvas.width = 300;
    canvas.height = 250;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    const dataUrl = canvas.toDataURL("image/png");
    stopCamera();
    setCaptured(dataUrl);
  };

  // ----------------------------
  // SEND IMAGE TO BACKEND
  // ----------------------------
  const submitAttendance = async () => {
    if (!captured) {
      alert("No image captured!");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/attendance/mark", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ faceImage: captured }),
      });

      const data = await res.json();
      alert(data.message);

      navigate("/student-dashboard");
    } catch (err) {
      alert("Attendance failed!");
    }
  };

  const retakePhoto = () => {
    setCaptured(null);
    startCamera();
  };

  return (
    <div className="camera-container">
      <h2 className="camera-title">Take Attendance</h2>

      {!captured && (
        <>
          <video ref={videoRef} autoPlay className="camera-video" />
          <div className="camera-buttons">
            <button onClick={captureImage}>Capture</button>
          </div>
        </>
      )}

      {captured && (
        <>
          <img src={captured} alt="Captured" className="captured-image" />
          <div className="camera-buttons">
            <button onClick={retakePhoto}>Retake</button>
            <button onClick={submitAttendance}>Submit</button>
          </div>
        </>
      )}

      <canvas ref={canvasRef} style={{ display: "none" }} />
    </div>
  );
}
