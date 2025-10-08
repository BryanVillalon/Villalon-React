function Car({color}) {
  return (
    <h2>My car is {color}!</h2>
  );
}


function Car1(props) {
  const {brand, model} = props;
  return (
    <h2>I love my {brand} {model}!</h2>
  );
}



function Props_Destructing() {
    return (
        <>
        {/*Example 1*/}
         <Car brand="Ford" model="Mustang" color="red" year={1969} />
        {/*Example 2*/}
         <Car1 brand="Ford" model="Mustang" color="red" year={1969} />
        </>
    );
}

export default Props_Destructing