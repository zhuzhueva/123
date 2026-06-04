import './App.css';
import React, { useState, useEffect } from 'react';

function MyComponent() {
  console.log('creating component');

  const [count, setCount] = useState(0);

  // component 第一次 render 後執行
  useEffect(() => {
    console.log('useEffect executed');

    setCount((prev) => prev + 1);
  }, []);

  // 按鈕點擊事件
  const addCount = () => {
    console.log('button1 be clicked.');

    setCount((prev) => prev + 1);
  };

  console.log('rendering');

  return (
    <>
      <h1>{count}</h1>

      <button onClick={addCount}>
        Add Count1
      </button>
    </>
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