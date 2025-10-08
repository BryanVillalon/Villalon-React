import { useState } from 'react';
function FavoriteColor() {
  const [color, setColor] = useState("red");

  return <h1>My favorite color is {color}!</h1>
}

function FavoriteColor1() {
  const [color, setColor] = useState("red");

  return (
    <>
      <h1>My favorite color is {color}!</h1>
      <button
        type="button"
        onClick={() => setColor("blue")}
      >Blue</button>
    </>
  )
}

function Use_State(){
    return(
        <>
        {/*Example 1*/}
        <FavoriteColor />
        {/*Example 2*/}
        <FavoriteColor1 />

        </>
    )
}

export default Use_State