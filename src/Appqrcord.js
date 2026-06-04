import './App.css';
import { QRCodeSVG, QRCodeCanvas } from 'qrcode.react';

function App() {
  const qrValue = 'https://reactjs.org/';
  const backgroundUrl = `${process.env.PUBLIC_URL}/1.jpg`;

  return (
    <div
      className="App"
      style={{
        backgroundImage: `url(${backgroundUrl})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="qrcode-wrapper">
        <div className="qrcode-item">
          <h2>SVG QR Code</h2>
          <QRCodeSVG value={qrValue} size={200} />
        </div>
        <div className="qrcode-item">
          <h2>Canvas QR Code</h2>
          <QRCodeCanvas value={qrValue} size={200} />
        </div>
      </div>
    </div>
  );
}

export default App;
