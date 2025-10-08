import { Suspense } from 'react';
import Fruits from './fruits.jsx'; 

function App() {
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <Fruits />
      </Suspense>
    </div>
  );
}


function Suspense1() {
  return (
    <>
      {/* Example 1 */}
      <App />
    </>
  );
}

export default Suspense1;