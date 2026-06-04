import './App.css';
import React from 'react';
import {useEffect} from 'react';

function MyComponent() {
  console.log("creating function component");
  useEffect(() => {
    console.log("useEffect");
  });
  return (
    <>
      {console.log("rendering")}
      <h1>Hello, Effect!</h1>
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