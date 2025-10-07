import React, { useContext } from 'react'
import { ThemeContext } from '../context/ThemeContext'
const styles = {
    border: '1px solid grey',
    padding: 10,
    margin:10
}

const ThemeSwitcher = () => {
    const { theme, toggleTheme } = useContext(ThemeContext);

  return (
      <>
          <div style={styles}>
              <h2>Theme Switcher(useContext)</h2>
              <p>Current Theme:{theme}</p>
              <button onClick={toggleTheme}>Toggletheme</button>
        </div>
      </>
  )
}


export default ThemeSwitcher