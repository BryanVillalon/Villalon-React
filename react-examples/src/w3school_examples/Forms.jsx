import { useState } from 'react'

function MyForm() {
  const [name, setName] = useState("");

  return (
    <form>
      <label>Enter your name:
        <input
          type="text" 
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <p>Current value: {name}</p>
    </form>
  )
}
                                      
function MyForm1() {
  const [name, setName] = useState("John");

  return (
    <form>
      <label>Enter your name:
        <input
          type="text" 
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <p>Current value: {name}</p>
    </form>
  )
}

function Forms(){
    return (
        <>
        {/*Example 1 */}
        <MyForm />
        {/*Example 2 */}
        <MyForm1 />
        </>
    )
}

export default Forms