import { useState, useEffect } from 'react';

function App(){
  useEffect( () =>{
    console.log("Welcome message displayed.");
  }, [ ]);
  
  

    return (
  <div>
  <h4>Hello, user! Welcome to our site.</h4>
  
  </div>
);
}
export default App;