import React from 'react'
import styles from "./comment.module.css"
import { FaTimes } from "react-icons/fa"

function Comment({ post, onClose }) {
  
    return (
    
    <div className={styles.overlay}>

      <div className={styles.card}>

        {/* HEADER */}
        <div className={styles.header}>
          <h3>Comments</h3>
          <FaTimes className={styles.closeIcon} onClick={onClose} />
        </div>

        {/* POST INFO */}
        <div className={styles.postUser}>
          <img src={post.user.profile_pic} className={styles.avatar} />
          <p>{post.user.username}</p>
        </div>

        {/* COMMENTS */}
        <div className={styles.comments}>
          {post.comments.map((c, index) => (
            <div key={index} className={styles.commentBox}>
              <b>{c.user}</b>
              <p>{c.comment}</p>
            </div>
          ))}
        </div>

      </div>

    </div>
  )
}

export default Comment