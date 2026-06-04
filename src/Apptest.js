import './App.css';
import { React, useState,useRef } from 'react';

function App(){
  //useState
  const [name, setName] = useState('');
  const [colorState, setColorState] = useState('#000000');
  //useRef
  const txtAge = useRef();
  const txtcolorRef = useRef();
  //顯示結果
  const [result, setResult] = useState('');
  const submit = e => {
    e.preventDefault();
    //useState的值
    const username = name;
    const Statecolor = colorState;
    //useRef的值
    const userage = txtAge.current.value;
    const refcolor = txtcolorRef.current.value;
    console.log("姓名:"+"username");
    console.log("年齡:"+"userAge");
    console.log("useState 顏色:"+"Statecolor");
    console.log("useRef 顏色:"+"refColor");
  }
  return (
    <div className="App">
      <h1>useState vs useRef</h1>
      <form onSubmit={submit}>
        <h2>useState範例</h2>
        姓名:
        <input 
          type="text" value={name}
          onChange={e => setName(e.target.value)}
        />
        <p>即時顯示姓名</p>
        <br/>
        顏色:
        <input 
          type="color" value={colorState}
          onChange={e => setColorState(e.target.value)}
        />
        {/*即時顯示*/}
        <p>即時顯示顏色編碼: {colorState}</p>
        <div style={{width:"120px", height:"40px", backgroundColor:colorState, border:"1px solid #000"}}></div><hr/>
        {/*useRef範例*/}
        <h2>useRef範例</h2>
        年齡:<input type="number" ref={txtAge} placeholder="請輸入年齡"/><br/><br/>
        顏色:<input type="color" ref={txtcolorRef} defaultValue="#000000"/><br/>

        請輸入密碼:<input value={pw}
          onChange={event => setPw(event.target.value)}
          type="password" name="password" placeholder="密碼"/><br/>

        <input value={color}
        onChange={event => setColor(event.target.value)}
        type="color" 
        required/><br/>
        <input type="submit" title="送出"/><br/>
      </form>
    </div>
  );
}

export default App;
