import './App.css';
import { React, useState,useRef } from 'react';

function App(){
  const [title, setTitle] = useState('');
  const [pw, setPw] = useState('');
  const [color, setColor] = useState('#000000');
  const submit = e => {
    e.preventDefault();
    console.log("submit");
    console.log("title:"+title+".password"+pw+".color:"+color);
    setTitle("");
    setPw("");
    setColor("#000000");
  }
  return (
    <div className="App">
      <form onSubmit={submit}>
        請輸入帳號:<input value={title}
          onChange={event => setTitle(event.target.value)}
          type="text" placeholder="帳號" required/><br/>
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
