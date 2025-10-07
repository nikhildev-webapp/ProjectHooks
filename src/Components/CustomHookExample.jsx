import React from 'react'
import useOnlineStatus from '../customHook/useOnlineStatus'
const styles = {
    border: '1px solid grey',
    padding: 10,
    margin:10
}

const CustomHookExample = () => {
    const isOnline = useOnlineStatus();
    return (
      <div style={styles}>
          <h2> CustomHookExample</h2>
          <p>Status:{isOnline?"online":'offline'}</p>
      </div>
  )
}

export default CustomHookExample