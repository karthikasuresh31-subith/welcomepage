import { useState, useEffect } from 'react';

function app() {
  useEffect( () =>{
    console.log("Welcome message displayed");
  }, [ ]);


return (
  <div>
    <h1>Hello user! welcome to our site</h1>
  </div>
);
}
export default app;