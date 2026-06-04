import './App.css';
import React, { useState, useMemo } from 'react';

function MyComponent() {

  // ===== 商品數量 =====
  const [appleQty, setAppleQty] = useState(1);
  const [strawberryQty, setStrawberryQty] = useState(1);

  // ===== 價格 =====
  const applePrice = 50;
  const strawberryPrice = 80;

  // ===== useMemo 計算總金額 =====
  const totalPrice = useMemo(() => {

    console.log('重新計算購物車總金額');

    return (
      appleQty * applePrice +
      strawberryQty * strawberryPrice
    ).toFixed(2);

  }, [appleQty, strawberryQty]);

  console.log('rendering');

  return (
    <div style={{ padding: '20px' }}>

      <h1>useMemo 雙商品購物車範例</h1>

      <div
        style={{
          display: 'flex',
          gap: '20px',
          marginTop: '20px'
        }}
      >

        {/* 蘋果 */}
        <div
          style={{
            border: '1px solid #ccc',
            padding: '20px',
            width: '200px',
            textAlign: 'center'
          }}
        >
          <h1>🍎</h1>

          <h2>蘋果</h2>

          <p>單價：50 元</p>

          <p>數量：{appleQty}</p>

          <button onClick={() => setAppleQty(appleQty + 1)}>
            增加數量
          </button>

          <button
            onClick={() => {
              if (appleQty > 0) {
                setAppleQty(appleQty - 1);
              }
            }}
          >
            減少數量
          </button>
        </div>

        {/* 草莓 */}
        <div
          style={{
            border: '1px solid #ccc',
            padding: '20px',
            width: '200px',
            textAlign: 'center'
          }}
        >
          <h1>🍓</h1>

          <h2>草莓</h2>

          <p>單價：80 元</p>

          <p>數量：{strawberryQty}</p>

          <button onClick={() => setStrawberryQty(strawberryQty + 1)}>
            增加數量
          </button>

          <button
            onClick={() => {
              if (strawberryQty > 0) {
                setStrawberryQty(strawberryQty - 1);
              }
            }}
          >
            減少數量
          </button>
        </div>

      </div>

      <hr />

      <h2>
        購物車總金額：{totalPrice} 元
      </h2>

    </div>
  );
}

function App() {
  return (
    <div className="App">
      <MyComponent />
    </div>
  );
}

export default App;