import React, { useEffect, useState } from 'react'
import styles from "./post.module.css"
import { FaRegHeart } from "react-icons/fa"
import { FaRegComment } from "react-icons/fa"
import { LuSend } from "react-icons/lu"
import { BsBookmark } from "react-icons/bs"
import Comment from "./Comment.jsx"
import { PiDotsThreeBold } from "react-icons/pi";
function Posts() {
  const [posts, setPosts] = useState([])
  const [selectedPost, setSelectedPost] = useState(null)

  useEffect(() => {
    fetch("http://localhost:3000/posts")
      .then((response) => response.json())
      .then((data) => setPosts(data))
      .catch((error) => console.error("Error fetching posts:", error))
  }, [])

  return (
    <div>
      {posts.length > 0 ? (
        <div className={styles.container}>

          {posts.map((post) => (
            <div key={post.id} className={styles.postCard}>

              <div className={styles.user}>
                <img
                  className={styles.avatar}
                  src={post.user.profile_pic}
                  alt="profile"
                />
                <h5>{post.user.username}</h5>
                <p className={styles.follow}>Follow</p>
                <PiDotsThreeBold className={styles.dot} />

              </div>
              
              <img
                className={styles.postImage}
                src={post.image}
                alt="post"
              />

              <div className={styles.actions}>
                <FaRegHeart className={styles.heartIcon} />

                <p className={styles.likes}>{post.likes}</p>

                <FaRegComment
                  className={styles.comment}
                  onClick={() => setSelectedPost(post)}
                />

                <p>{post.comments.length}</p>

                <LuSend className={styles.send} />

                <p>{Math.floor(Math.random() * 90) + 10}</p>

                <BsBookmark className={styles.save} />
              </div>

              <p className={styles.caption}>
                <b>{post.user.username}</b> {post.caption}
              </p>

            </div>
          ))}

        </div>
      ) : (
        <h2>Loading...</h2>
      )}

      
      {selectedPost && (
        <Comment
          post={selectedPost}
          onClose={() => setSelectedPost(null)}
        />
      )}
    </div>
  )
}

export default Posts