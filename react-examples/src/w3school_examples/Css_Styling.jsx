
const Header = () => {
  return (
    <>
      <h1 style={{color: "red"}}>Hello Style!</h1>
      <p>Add a little style!</p>
    </>
  );
}

import styles from './my-style.module.css'; 
  
const Car = () => {
  return <h1 className={styles.bigred}>Hello Car!</h1>;
}


function Css_Styling(){
    return(
        <>
        {/*Example 1*/}
        <Header />
        {/*Example 2*/}
        <Car />
        </>
    );
}

export default Css_Styling