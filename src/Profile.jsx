import axios from 'axios'
import React, { useEffect, useState } from 'react'
import styles from "./Profile.module.css"
import { useNavigate } from 'react-router-dom'

function Profile() {
  const [profiles, setProfile] = useState([])
  const navigate = useNavigate()
  const [editMode, setEditMode] = useState(false)
  const [name, setName] = useState("")
  const [username, setUsername] = useState("")
  const [image, setImage] = useState("")
  const [followers, setFollowers] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const profileRes = await axios.get("http://localhost:3000/profile")
        const followersRes = await axios.get("http://localhost:3000/followers")

        setProfile(profileRes.data)
        setName(profileRes.data[0].name)
        setUsername(profileRes.data[0].username)
        setImage(profileRes.data[0].profile_pic)

        setFollowers(followersRes.data)
      } catch (err) {
        console.log("API error:", err)
      }
    }

    fetchData()
  }, [])

  const updateProfile = () => {
    const updated = {
      id: profiles[0].id,
      name,
      username,
      profile_pic: image
    }

    axios.put("http://localhost:3000/profile/" + profiles[0].id, updated)
      .then(() => {
        setProfile([updated])
        setEditMode(false)
      })
  }

  return (
    <div className={styles.container}>

      {profiles.length > 0 && (
        <div className={styles.card}>

          <img
            src={image}
            className={styles.avatar}
            alt="profile"
          />

          {editMode ? (
            <>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
              />

              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Username"
              />

              <input
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="Image URL"
              />
            </>
          ) : (
            <>
              <h2>{username}</h2>
              <p>{name}</p>
            </>
          )}

          {editMode ? (
            <button onClick={updateProfile} className={styles.btn}>
              Save
            </button>
          ) : (
            <>
              <button onClick={() => setEditMode(true)} className={styles.btn}>
                Edit Profile
              </button>

              <button onClick={() => navigate('/')} className={styles.btn}>
                Home
              </button>
            </>
          )}

        </div>
      )}

      {followers.length > 0 ? (
        <div>
          <h2>Followers</h2>
          {followers.map((follower) => (
            <div key={follower.id}>
              <p>{follower.username}</p>
            </div>
          ))}
        </div>
      ) : (
        <h5>loading</h5>
      )}

    </div>
  )
}

export default Profile