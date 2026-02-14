import { useState } from 'react'
import './App.css'
import { useEffect } from 'react';

function App() {

  const [text, setText] = useState('');

  // var 1 : on every render
  // useEffect(()=>{
  //   console.log("UI RENDERING DONE");
  // });

  //var 2 : on first render
  // useEffect(()=>{
  //   console.log("UI RENDERING DONE");
  // }, []);

  //var 3 : on first render + dependency array
  // useEffect(()=>{
  //   console.log("UI RENDERING DONE");
  // }, [text]);

  //var 4 : on cleaning up
  useEffect(()=>{
    console.log("added event listner");

    return(()=>{
      console.log("removed event listner");
    })
  }, [text]);

  function changeHandler(event){
    setText(event.target.value)
    console.log(text);
  }

  return (
    <div>
      <input type='text' onChange={changeHandler}></input>
    </div>
  )
}

export default App
