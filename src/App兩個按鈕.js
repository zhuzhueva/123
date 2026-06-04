import './App.css';
import React, { useState } from 'react';
import { useEffect } from 'react';

function MyComponent() {
  console.log("creating function component");
  const[count1,setCount]=useState(0);
  const[count2,setCount2]=useState(0);
  useEffect(()=>{
    console.log("useEffect1 executed");
  },[count1]);

  useEffect(()=>{
    console.log("useEffect2 executed");
  },[count2]);

  const addCount=(()=>{
    console.log("button clicked.");
    setCount(count1 + 1);
  });

  const addCount2=(()=>{
    console.log("button clicked.");
    setCount2(count2 + 1);
  });
return (
  <>
    {console.log('rendering')}
    <h1>Count 1: {count1}</h1>
    <h1>Count 2: {count2}</h1>
    <button onClick={addCount}>Add Count 1</button>
    <button onClick={addCount2}>Add Count 2</button>
  </>
);}

function App() {
  return (
    <div className="App">
      <MyComponent/>
    </div>
  );
}


export default App;