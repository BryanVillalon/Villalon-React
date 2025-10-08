function Car(props) {
  return (
    <h2>I am a {props.brand}!</h2>
  );
}
                                    
function Car1(props) {
  return (
    <h2>I am a {props.color} {props.brand} {props.model}!</h2>
  );
}

function Car2(props) {
  return (
    <>
      <h2>My favorite car is a {props.carinfo.name} {props.carinfo.model}!</h2>
      <p>But it has to from {props.years[0]}, {props.years[1]}, or {props.years[2]}.</p>
    </>
  );
}

let x = [1964, 1965, 1966];
let y = {name: "Ford", model: "Mustang"};


const carInfo1 = ["Ford", "Mustang"];
function Props(){
    return(
        <>
        {/*Example 1*/}
        <Car brand="Ford" />

        {/*Example 2*/}
        <Car1 brand="Ford" model="Mustang" color="red" />

        {/*Example 3*/}
        <Car2 years={x} carinfo={y} />
        </>
    );
}

export default Props