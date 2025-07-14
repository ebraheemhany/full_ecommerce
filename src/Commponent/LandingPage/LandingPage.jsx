import React from 'react'
import "./LandingPage.css"
import { Link } from 'react-router'
export const LandingPage = () => {
  return (
<div className="landing_page">
  <div className='bg_img'>

  </div>

      {/* محتوى النص */}
      <div className="landing_content">
        <h1>Everything you need, just a click away</h1>
        <p>Your favorite store – now online</p>
        <Link to={"/allproduct"}>
          <button className='landing_btn'>Shop Now</button>
        </Link>
      </div>
    </div>
  )
}
