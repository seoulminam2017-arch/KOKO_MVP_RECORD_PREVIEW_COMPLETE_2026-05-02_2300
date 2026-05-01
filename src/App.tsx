import { useState } from 'react';
import Camera from './Camera';
import Preview from './Preview';

export default function App() {
  const [page, setPage] = useState<'home' | 'camera' | 'preview'>('home');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);

  if (page === 'camera') {
    return (
      <Camera
        onBack={() => setPage('home')}
        onRecorded={(url) => {
          setVideoUrl(url);
          setPage('preview');
        }}
      />
    );
  }

  if (page === 'preview' && videoUrl) {
    return (
      <Preview
        videoUrl={videoUrl}
        onBack={() => setPage('camera')}
        onHome={() => setPage('home')}
      />
    );
  }

  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        background: 'black',
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'Arial, sans-serif',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            "url('https://images.unsplash.com/photo-1485738422979-f5c462d49f74?q=80&w=1200&auto=format&fit=crop')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.75)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 28,
          width: '100%',
          textAlign: 'center',
          fontSize: 24,
          fontWeight: 800,
          letterSpacing: 5,
        }}
      >
        KOKO
      </div>

      <div
        style={{
          position: 'absolute',
          top: 30,
          right: 22,
          fontSize: 24,
        }}
      >
        🌍
      </div>

      <div
        style={{
          position: 'absolute',
          right: 16,
          top: '52%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 24,
        }}
      >
        <div style={{ textAlign: 'center' }}>
          ♡<br />
          12.4K
        </div>
        <div style={{ textAlign: 'center' }}>
          💬
          <br />
          342
        </div>
        <div style={{ textAlign: 'center' }}>
          ↗<br />
          89
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 70,
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          zIndex: 20,
        }}
      >
        <button
          onClick={() => setPage('camera')}
          style={{
            width: 95,
            height: 95,
            borderRadius: '50%',
            border: 'none',
            background: 'linear-gradient(135deg, #ff0000, #ff4d4d)',
            color: 'white',
            fontSize: 24,
            fontWeight: 900,
            boxShadow: '0 0 50px rgba(255,0,0,0.8)',
            cursor: 'pointer',
          }}
        >
          GO
        </button>

        <div
          style={{
            marginTop: 8,
            fontSize: 13,
            fontWeight: 700,
            color: 'white',
            textShadow: '0 0 10px rgba(0,0,0,0.9)',
            textAlign: 'center',
          }}
        >
          Make your video here
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 0,
          width: '100%',
          height: 50,
          background: 'rgba(0,0,0,0.75)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          fontSize: 12,
        }}
      >
        <div>Home</div>
        <div>Explore</div>
        <div>Profile</div>
      </div>
    </div>
  );
}
