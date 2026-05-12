import React from 'react'
import image from "./assets/instagramlogo1.png"
import styles from "./Sidebar.module.css"

import { GoHomeFill } from "react-icons/go";
import { IoSearch } from "react-icons/io5";
import { MdExplore } from "react-icons/md";
import { BiMoviePlay } from "react-icons/bi";
import { PiMessengerLogo } from "react-icons/pi";
import { FaRegHeart } from "react-icons/fa";
import { IoAddCircleOutline } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { RiThreadsLine } from "react-icons/ri";
import { HiOutlineBars3 } from "react-icons/hi2";
import { useNavigate } from 'react-router-dom';

function Sidebar() {
  const navigate=useNavigate();
  return (
    
    <div className={styles.sidebarContainer}>

      <div className={styles.textImg}>

        <img src={image} alt="Instagram"/>

        <div className={styles.options}>

          <div>
            <GoHomeFill size={26}/>
            Home
          </div>

          <div>
            <IoSearch size={26}/>
            Search
          </div>

          <div>
            <MdExplore size={26}/>
            Explore
          </div>

          <div>
            <BiMoviePlay size={26}/>
            Reels
          </div>

          <div>
            <PiMessengerLogo size={26}/>
            Message
          </div>

          <div>
            <FaRegHeart size={26}/>
            Notification
          </div>

          <div>
            <IoAddCircleOutline size={26}/>
            Create
          </div>

          <div onClick={() => navigate("/profile")}>
  <CgProfile size={26}/>
  Profile
</div>

        </div>
      </div>

      <div className={styles.bottomOptions}>

        <div>
          <RiThreadsLine size={26}/>
          Threads
        </div>

        <div>
          <HiOutlineBars3 size={26}/>
          More
        </div>

      </div>

    </div>
  )
}

export default Sidebar