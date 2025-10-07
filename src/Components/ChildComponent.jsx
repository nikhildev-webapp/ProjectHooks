import React, { useCallback, useState } from 'react'
const styles = {
    border: '1px solid gray',
    padding: 10, 
    margin:10

}
const Child = React.memo(({ handleClick }) => {
    console.log('Child Rendered');
    return <button onClick={handleClick}>ClickChildButtton</button>
})

const ChildComponent = () => {
    const [count, setCount] = useState(0);
    
    const handleClick = useCallback(() => {
        console.log('ButtonClicked')
    },[])
  return (
      <>
          <div style={styles}>
              <h2>UseCallback Example</h2>
              <p>Parent Count:{count}</p>
              <button onClick={()=>setCount(count+1)}>IncrementParent</button>
             <Child handleClick={handleClick}/>
          </div>
      </>
  )
}

export default ChildComponent