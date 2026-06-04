import { useState } from 'react';

function App() {
  const [text, setText] = useState('');
  const [color, setColor] = useState('#000000');

  return (
    <div style={{ padding: '30px' }}>

      {/* 上面輸入區 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '30px',
        }}
      >
        <div>
          請輸入文字：
          <input
            type="text"
            value={text}
            placeholder="請輸入文字"
            onChange={(event) => setText(event.target.value)}
            style={{
              marginLeft: '10px',
              padding: '5px',
              fontSize: '20px',
            }}
          />
        </div>

        <div>
          選擇顏色：
          <input
            type="color"
            value={color}
            onChange={(event) => setColor(event.target.value)}
            style={{
              marginLeft: '10px',
              width: '60px',
              height: '40px',
              cursor: 'pointer',
            }}
          />
        </div>
      </div>

      {/* 顯示文字 */}
      <p
        style={{
          color: color,
          fontSize: '40px',
          marginTop: '20px',
        }}
      >
        {text || '這裡會顯示文字'}
      </p>

    </div>
  );
}

export default App;