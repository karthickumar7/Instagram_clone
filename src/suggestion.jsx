import React, { useEffect, useState } from 'react'
import styles from "./suggestion.module.css"

function Suggestion() {
  const [profile, setProfile] = useState([])
  const [users, setUsers] = useState([])

  useEffect(() => {
    fetch("http://localhost:3000/suggestions")
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.log(error))

    fetch("http://localhost:3000/profile")
      .then((response) => response.json())
      .then((data) => setProfile(data))
      .catch((error) => console.log(error))
  }, [])

  const addFollower = (user) => {
  fetch("http://localhost:3000/followers")
    .then((res) => res.json())
    .then((followers) => {
      const alreadyExists = followers.some(
        (f) => f.username === user.username
      )

      if (alreadyExists) {
        console.log("Already following")
        return null
      }

      const newFollower = {
        id: user.id,
        username: user.username,
        profile_pic: user.profile_pic
      }

      return fetch("http://localhost:3000/followers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newFollower)
      })
    })
    .then((res) => {
      if (!res) return null
      return res.json()
    })
    .then((data) => {
      if (data) console.log("Added follower:", data)
    })
    .catch((err) => console.log(err))
}

  if (users.length === 0) {
    return <h1>Loading...</h1>
  }

  return (
    <>
      <div className={styles.profilecontainer}>
        <div>
          {profile.map((prof) => (
            <div className={styles.left} key={prof.id}>
              <img src={prof.profile_pic} className={styles.avatar} />

              <div className={styles.info}>
                <h5>{prof.username}</h5>
                <p>{prof.name}</p>
              </div>

              <p className={styles.switch}>Switch</p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.top}>Suggested For You</div>

      <div className={styles.container}>
        {users.map((post) => (
          <div className={styles.user} key={post.id}>
            <div className={styles.left}>
              <img src={post.profile_pic} className={styles.avatar} />

              <div className={styles.info}>
                <h5>{post.username}</h5>
                <p>Suggested for you</p>
              </div>
            </div>

            <button
              className={styles.follow}
              onClick={() => addFollower(post)}
            >
              Follow
            </button>
          </div>
        ))}
      </div>

      <div className={styles.footer}>
        <p>
          About · Help · Press · API · Jobs · Privacy · Terms · Locations · Language · Meta Verified
        </p>

        <p className={styles.copy}>
          © 2026 INSTAGRAM FROM META
        </p>
      </div>
    </>
  )
}

export default Suggestion