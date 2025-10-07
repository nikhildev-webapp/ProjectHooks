import React, { use, useLayoutEffect, useState } from 'react'
const styles = {
    border: '1px solid gray',
    padding: 10,
    margin:10
}

const WindowSize = () => {
    const[size,setSize]=useState({width:window.innerWidth,height:window.innerHeight})
    
    useLayoutEffect(() => {
        const handleResize = () => {
            setSize({width:window.innerWidth,height:window.innerHeight})
        }
        window.addEventListener('resize', handleResize);
        return ()=>window.removeEventListener('resize',handleResize)
    },[])

    return (
      <>
          <div style={styles}>
              <h2>Window Size (useLayoutEffect)</h2>
              <p>width:{size.width}px,height:{size.height}px</p>
          </div>
      </>
  )
}

export default WindowSize