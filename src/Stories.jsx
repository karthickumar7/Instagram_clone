import React, { useEffect, useRef, useState } from 'react'
import styles from "./stories.module.css"

function Stories() {
  const [stories, setStories] = useState([])
  const [selectedStory, setSelectedStory] = useState(null)

  const storyRef = useRef()

  useEffect(() => {
    fetch("http://localhost:3000/story")
      .then((response) => response.json())
      .then((data) => setStories(data))
  }, [])

  const scrollLeft = () => {
    storyRef.current.scrollBy({
      left: -250,
      behavior: "smooth"
    })
  }

  const scrollRight = () => {
    storyRef.current.scrollBy({
      left: 250,
      behavior: "smooth"
    })
  }

  if (stories.length === 0) {
    return <h6>Loading...</h6>
  }

  return (
    <>
      <div className={styles.storySection}>

        {/* Left Arrow */}
        <button
          className={styles.arrowLeft}
          onClick={scrollLeft}
        >
          ❮
        </button>

        {/* Stories */}
        <div
          className={styles.storyContainer}
          ref={storyRef}
        >
          <div className={styles.storyWrapper}>
            {stories.map((story) => (
              <div
                className={styles.storyprofile}
                key={story.id}
                onClick={() => setSelectedStory(story)}
              >
                <img
                  src={story.user.profile_pic}
                  alt="profile"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right Arrow */}
        <button
          className={styles.arrowRight}
          onClick={scrollRight}
        >
          ❯
        </button>
      </div>

      {/* Popup */}
      {selectedStory && (
        <div
          className={styles.overlay}
          onClick={() => setSelectedStory(null)}
        >
          <div
            className={styles.popup}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={styles.closeBtn}
              onClick={() => setSelectedStory(null)}
            >
              ✕
            </button>

            <img
              src={selectedStory.image}
              alt="story"
              className={styles.storyImage}
            />
          </div>
        </div>
      )}
    </>
  )
}

export default Stories