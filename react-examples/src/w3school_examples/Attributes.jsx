function Attributes(){
                                    
    const x = "myclass";

                                  
    const myfunc = () => {
        alert('Hello World');
    };

                                    
    const mystyles = {  
        color: "red",
        fontSize: "20px",
        backgroundColor: "lightyellow",
    };


    return(
        <>
        {/*Example 1*/}
        <h1 className={x}>Hello World</h1>

        {/*Example 2*/}
        <button onClick={myfunc}>Click me</button>

        {/*Example 3*/}
        <button onClick={myfunc} disabled>Click me</button>

        {/*Example 4*/}
        <h1 style={mystyles}>My car</h1>
        </>
        
    );
}

export default Attributes