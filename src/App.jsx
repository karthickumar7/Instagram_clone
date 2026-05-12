import React from 'react'
import styles from "./App.module.css"
import SideBar from './Sidebar.jsx'
import Feed from "./Feedinsta.jsx"
import Suggest from "./suggestion.jsx"
function App() {
  return (
    <div className={styles.container}>
      <div className={styles.sidebar}><SideBar/></div>
      <div className={styles.feed}><Feed/></div>
      <div className={styles.suggestions}><Suggest/></div>
    </div>
  )
}

export default App