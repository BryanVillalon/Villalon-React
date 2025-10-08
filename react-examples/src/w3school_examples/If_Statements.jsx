function If_Statements(){

    const x = 5;
    let y = "Apple";
    if (x < 10) {
        y = "Banana";
    }

                                            
    const x1 = 5;
 

    return(
        <>
        {/* Example 1 */}
        <h1>{y}</h1>

        {/* Example 2 */}
        <h1>{(x1) < 10 ? "Banana" : "Apple"}</h1>

        </>
    )
}

export default If_Statements