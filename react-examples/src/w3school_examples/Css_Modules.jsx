import styles from './Button.module.css';

function App() {
  return (
    <div>
      <button className={styles.primary}>
        Primary Button
      </button>
      <br/>
      <br/>
      <button className={styles.secondary}>
        Secondary Button
      </button>
    </div>
  );
}

                                      
import styles1 from './MyStyles.module.css';

function App1() {
  return (
    <div>
      <h1 className="myheader">
        My Header
      </h1>
      <p className={styles1.myparagraph}>
        My Paragraph
      </p>
    </div>
  );
}

function Css_Modules(){
    return(
        <>
        {/*Example 1*/}
        <App />
        {/*Example 2*/}
        <App1 />
        </>
    );
}

export default Css_Modules