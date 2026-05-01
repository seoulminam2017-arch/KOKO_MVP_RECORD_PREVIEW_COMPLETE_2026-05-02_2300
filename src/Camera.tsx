import { useEffect, useRef, useState } from 'react';

type CameraProps = {
  onBack: () => void;
  onRecorded: (videoUrl: string) => void;
};

export default function Camera({ onBack, onRecorded }: CameraProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);

  const [isRecording, setIsRecording] = useState(false);
  const [recordTime, setRecordTime] = useState(0);

  useEffect(() => {
    async function startCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });

        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        alert('카메라 권한을 허용해주세요.');
      }
    }

    startCamera();

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }

      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  function startTimer() {
    setRecordTime(0);

    timerRef.current = window.setInterval(() => {
      setRecordTime((prev) => {
        if (prev >= 9) {
          stopRecording();
          return 10;
        }

        return prev + 1;
      });
    }, 1000);
  }

  function stopTimer() {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }

  function stopRecording() {
    stopTimer();

    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      recorderRef.current.stop();
    }

    setIsRecording(false);
  }

  function handleRecordClick() {
    if (!streamRef.current) {
      alert('카메라가 아직 준비되지 않았습니다.');
      return;
    }

    if (!isRecording) {
      chunksRef.current = [];

      const recorder = new MediaRecorder(streamRef.current);

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const recordedBlob = new Blob(chunksRef.current, {
          type: 'video/webm',
        });

        const recordedUrl = URL.createObjectURL(recordedBlob);
        onRecorded(recordedUrl);
      };

      recorderRef.current = recorder;
      recorder.start();

      setIsRecording(true);
      startTimer();
    } else {
      stopRecording();
    }
  }

  const timerText = `00:${String(recordTime).padStart(2, '0')}`;

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        background: 'black',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <style>
        {`
          @keyframes kokoPulse {
            0% { box-shadow: 0 0 10px rgba(255,0,0,0.6); }
            50% { box-shadow: 0 0 45px rgba(255,0,0,1); }
            100% { box-shadow: 0 0 10px rgba(255,0,0,0.6); }
          }
        `}
      </style>

      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      <button
        onClick={onBack}
        style={{
          position: 'absolute',
          top: 20,
          left: 20,
          zIndex: 10,
          color: 'white',
          background: 'rgba(0,0,0,0.5)',
          border: '1px solid white',
          borderRadius: 20,
          padding: '8px 12px',
          cursor: 'pointer',
        }}
      >
        Back
      </button>

      {isRecording && (
        <div
          style={{
            position: 'absolute',
            top: 25,
            right: 25,
            zIndex: 20,
            color: '#ff0000',
            fontSize: 16,
            fontWeight: 900,
            letterSpacing: 1,
          }}
        >
          ● REC&nbsp;&nbsp;{timerText}
        </div>
      )}

      <div
        style={{
          position: 'absolute',
          bottom: 60,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 20,
          width: 105,
          height: 105,
          borderRadius: '50%',
          border: '4px solid white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'rgba(0,0,0,0.15)',
        }}
      >
        <button
          onClick={handleRecordClick}
          style={{
            width: isRecording ? 46 : 72,
            height: isRecording ? 46 : 72,
            borderRadius: isRecording ? 12 : '50%',
            border: 'none',
            background: '#ff0000',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
            animation: isRecording ? 'kokoPulse 1s infinite' : 'none',
          }}
        />
      </div>
    </div>
  );
}
