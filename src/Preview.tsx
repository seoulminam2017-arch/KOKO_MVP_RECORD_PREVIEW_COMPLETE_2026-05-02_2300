type PreviewProps = {
  videoUrl: string;
  onBack: () => void;
  onHome: () => void;
};

export default function Preview({ videoUrl, onBack, onHome }: PreviewProps) {
  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        background: 'black',
        color: 'white',
        position: 'relative',
        overflow: 'hidden',
        overflowX: 'hidden',
      }}
    >
      <video
        src={videoUrl}
        controls
        autoPlay
        playsInline
        style={{
          position: 'absolute',
          inset: 0,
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
        Re-record
      </button>

      <button
        onClick={onHome}
        style={{
          position: 'absolute',
          bottom: 80,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          color: 'white',
          background: '#ff0000',
          border: 'none',
          borderRadius: 30,
          padding: '14px 34px',
          fontSize: 16,
          fontWeight: 800,
          cursor: 'pointer',
          boxShadow: '0 0 30px rgba(255,0,0,0.7)',
        }}
      >
        Done
      </button>
    </div>
  );
}
