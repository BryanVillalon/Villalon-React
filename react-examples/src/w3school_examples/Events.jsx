function Football() {
  const shoot = () => {
    alert("Great Shot!");
  }

  return (
    <button onClick={shoot}>Take the shot!</button>
  );
}

                                         
function Football1() {
  const shoot = (a) => {
    alert(a);
  }

  return (
    <button onClick={() => shoot("Goal!")}>Take the shot!</button>
  );
}


function Events() {
    return (
        <>
        {/*Example 1*/}
        <Football />
        {/*Example 2*/}
         <Football1 />
        </>
    );
}

export default Events