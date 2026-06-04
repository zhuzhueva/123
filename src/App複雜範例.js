import './App.css';
import React, {
  useState,
  useEffect,
  useRef,
  useMemo
} from 'react';

function MyComponent() {

  // ===== state =====
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  // useMemo 範例用
  const [state, setState] = useState(0);
  const [state2, setState2] = useState(0);

  // timer
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  const timerRef = useRef(null);

  // ===== useMemo =====
  const memoizedValue = useMemo(() => {
    console.log('重新產生亂數');

    return (Math.random() * 100).toFixed(3);

  }, [state]);

  // ===== component mount =====
  useEffect(() => {
    console.log('Component mounted');

    alert('歡迎進入系統');
  }, []);

  // ===== count change =====
  useEffect(() => {
    console.log('count changed: ' + count);

    document.title = `目前計數: ${count}`;
  }, [count]);

  // ===== name change =====
  useEffect(() => {
    console.log('name changed: ' + name);
  }, [name]);

  // ===== timer =====
  useEffect(() => {

    if (isRunning) {

      console.log('timer start');

      timerRef.current = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);

    } else {

      console.log('timer stop');

      clearInterval(timerRef.current);
    }

    return () => {
      clearInterval(timerRef.current);
    };

  }, [isRunning]);

  // ===== unmount =====
  useEffect(() => {
    return () => {
      console.log('Component unmounted');

      clearInterval(timerRef.current);
    };
  }, []);

  // ===== function =====
  const addCount = () => {
    setCount(prev => prev + 1);
  };

  const startTimer = () => {
    setIsRunning(true);
  };

  const stopTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setSeconds(0);
    setIsRunning(false);
  };

  console.log('rendering');

  return (
    <div>

      <h1>useEffect + useMemo 範例</h1>

      <hr />

      {/* useMemo */}
      <h1>亂數範例</h1>

      <h2>亂數值: {memoizedValue}</h2>

      <p>state: {state}</p>
      <p>state2: {state2}</p>

      {/* 會重新產生亂數 */}
<button onClick={() => setState(state + 1)}>
  Change state
</button>

<br /><br />

{/* 不會重新產生亂數 */}
<button onClick={() => setState2(state2 + 1)}>
  Don not change state
</button>

      <hr />

      {/* Count */}
      <h2>Count: {count}</h2>

      <button onClick={addCount}>
        Count + 1
      </button>

      <hr />

      {/* Name */}
      <h2>姓名輸入</h2>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="請輸入姓名"
      />

      <h3>目前姓名: {name}</h3>

      <hr />

      {/* Timer */}
      <h2>Timer 計時器</h2>

      <h1>{seconds} 秒</h1>

      <button onClick={startTimer}>開始</button>
      <button onClick={stopTimer}>停止</button>
      <button onClick={resetTimer}>重置</button>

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