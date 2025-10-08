import './MyStyle.scss';
function MyHeader() {
  return (
    <h1>My Header</h1>
  );
}

                                       
import './MyStyles.scss';

function MyHeader1() {
  return (
    <div>
    <h1>My Header 1</h1>
    <h2>My Header 2</h2>
    <h3>My Header 3</h3>
    </div>
  );
}

function Sass(){
    return(
        <>
        {/*Example 1*/}
        <MyHeader />
        {/*Example 2*/}
        <MyHeader1 />
        </>
    );
}

export default Sass