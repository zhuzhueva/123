import './App.css';

function App() {
  const publicUrl = process.env.PUBLIC_URL || '';
  const videoSrc = `${publicUrl}/2.mp4`;
  const backgroundUrl = `${publicUrl}/1.jpg`;

  return (
    <div
      className="App"
      style={{
        backgroundImage: `url(${backgroundUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
      }}
    >
      <h1>影片播放</h1>
      <video
        controls
        width="720"
        style={{
          maxWidth: '100%',
          borderRadius: '16px',
          boxShadow: '0 12px 30px rgba(0, 0, 0, 0.18)',
        }}
      >
        <source src={videoSrc} type="video/mp4" />
        您的瀏覽器不支援 video 標籤。
      </video>
    </div>
  );
}

export default App;