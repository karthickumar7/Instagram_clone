import styles from "./Feedinsta.module.css"
import React from 'react'
import Stories from "./Stories.jsx"

import Posts from "./Posts.jsx"

function Feedinsta() {
  return (
    <div className={styles.feed}>
      
      <div className={styles.stories}>
        <Stories />
      </div>

      <div className={styles.posts}>
        <Posts />
      </div>

    </div>
  )
}

export default Feedinsta