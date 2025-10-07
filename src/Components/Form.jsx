import React, { useRef } from 'react'

const Form = () => {
    const inputRef = useRef();
    const focusInput = ()=>{
        inputRef.current.focus();
    }
  return (
      <>
        <div style={styles}>
          <h2>Form Example (useref)</h2>
          <input type="text" ref={inputRef} placeholder='Enter the text' />
          <button onClick={focusInput}>FocusInput</button>
        </div>
          
          </>
  )
}

const styles = {
    border: '1px solid gray',
    padding: 10,
    margin:10
}

export default Form