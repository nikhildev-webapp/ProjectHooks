import React, { useState } from 'react'

const Counter = () => {
    const [count, setCount] = useState(0);
    const incremennt = () => {
       setCount(count+1)
    }
    const decrement =() => {
        setCount(count-1)
    }
    const reset = () => {
        setCount(0)
    }
    return (
      <>
          <h1>You CLicked Button {count} times</h1>
          <p>Click the Button To increase the value of count</p>
          <button onClick={incremennt}>+</button>
          <button onClick={decrement}>-</button>
         <button onClick={reset}>Reset</button>
        </>
  )
}

export default Counter