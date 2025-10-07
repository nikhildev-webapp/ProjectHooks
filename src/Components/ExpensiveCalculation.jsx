import React, { useMemo, useState } from 'react'

const ExpensiveCalculation = () => {
    const [theme, setTheme] = useState('light');
    const [number, setNumber] = useState(0);

    const double = useMemo(() => {
        console.log('calculating');
        return number * 2;
    }, [number]);

    const styles = {
        border: '1px solid gray',
        padding: 10,
        margin: 10,
        background: theme === 'light' ? '#fff' : '#333',
        color:theme==='light'?'#000':'#fff'
    }
  
    return (
        <>
            <div style={styles}>
                <h2>Expensive Calculation</h2>
                <input type="number" value={number} onChange={(e) => setNumber(Number(e.target.value))} />
                <p>Double:{double}</p>
                <button onClick={()=>setTheme(theme==='light'?'dark':'light')}>ToggleTheme</button>
            </div>
        </>
  )
}

export default ExpensiveCalculation