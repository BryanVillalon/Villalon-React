                                        function MissedGoal() {
  return <h1>MISSED!</h1>;
}

function MadeGoal() {
  return <h1>Goal!</h1>;
}

function Goal(props) {
  const isGoal = props.isGoal;
  if (isGoal) {
    return <MadeGoal/>;
  }
  return <MissedGoal/>;
}

                                          
function Car(props) { 
  return (
    <>
      {props.brand && <h1>My car is a {props.brand}</h1>}
    </>
  );
}

                                         
function MissedGoal1() {
  return <h1>MISSED!</h1>;
}

function MadeGoal1() {
  return <h1>Goal!</h1>;
}

function Goal1(props) {
  const isGoal = props.isGoal;
  if (isGoal) {
    return <MadeGoal/>;
  }
  return <MissedGoal/>;
}


function Conditionals(){
    return (
        <>
        {/*Example 1 */}
        <Goal isGoal={true} />

        {/*Example 2 */}
        <Car brand="Ford" />

        {/*Example 3 */}
        <Goal isGoal={false} />

        </>
    )
}

export default Conditionals