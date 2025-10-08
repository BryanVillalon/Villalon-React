                                   
function Car(props) {
    return <h2>I am a {props.brand}!</h2>;
}

function Components(){
    return(
        <>
        {/* Example 1 */}
        <h1>Who lives in my Garage?</h1>
        <h2>I am a Car!</h2>

        {/* Example 2 */}
        <h1>Who lives in my Garage?</h1>
        <Car brand="Ford" />
        <Car brand="BMW" />
        <Car brand="Toyota" />
        </>


    );
}

export default Components