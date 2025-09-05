import React from 'react';
import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);
  return (
      <div>
          <h1>useState Hook Explanation</h1>
          <div>
              <h1>{count}</h1>
              <div>
                  <button onClick={() => setCount(prevCount => prevCount + 1)}>Increase by 1</button>
                  <button onClick={() => setCount(prevCount => prevCount - 1)}>Decrease by 1</button>
                  <button onClick={() => setCount(0)}>Reset</button>
              </div>
          </div>
    </div>
  )
}

export default Counter;

