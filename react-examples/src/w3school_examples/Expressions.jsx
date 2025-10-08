function Expressions() {
    {/*Example 1*/}
    const myobj = {
        name: "Fiat",
        model: "500",
        color: "white"
    };
  
    return(
    <>
        {/*Example 1*/}
        <h1>My car</h1>
        <p>It has {218 * 1.36} horsepower</p>

        {/*Example 2*/}
        <h1>My car is a {myobj.color} {myobj.name} {myobj.model}</h1>
      
    </>
  );
}

export default Expressions