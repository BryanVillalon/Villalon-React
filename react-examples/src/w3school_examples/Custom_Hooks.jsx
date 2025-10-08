import { useState, useEffect } from 'react'

const Home = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((res) => res.json())
      .then((data) => setData(data));
 }, []);

  return (
    <>
      {data &&
        data.map((item) => {
          return <p key={item.id}>{item.title}</p>;
        })}
    </>
  );
};

function Custom_Hooks(){
    return(
        <>
        {/*Example 1*/}
        <Home />
        </>
    )
}

export default Custom_Hooks