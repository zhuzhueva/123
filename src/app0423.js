import './App.css';
function App() {
  return (
    <div className="App">
      <div className="card">
        <h1 className="title">ฅ 卡片練習 ฅ</h1>
        <p className="subtitle">
          這是一個簡單的UI卡片展示。
        </p>
        <div className="content">
          <p>
            學生姓名：林尹筑
          </p>
          <p>
            學號：C113156120
          </p>
        </div>

        <div className="button-group">
          <button className="btn pink">按我</button>
          <button className="btn blue">再按我</button>
        </div>
      </div>
    </div>
  );
}
export default App;