import React from 'react';
import { Link } from 'react-router-dom';
import "./DashBordTopBar.css";
import { MdMenu } from "react-icons/md";
import { useUser } from '../../Context/Context';

export const DashBordTopBar = () => {
  const { isOpen, setisOpen, windowSize } = useUser();

  const handleMenuClick = () => {
    setisOpen(prev => !prev);
  };


    

 

  return (
    <div
      className="top_bar"
    
    >
      <div className='parent'
        style={{
        width:windowSize <= 768 ? "100%" : isOpen ? "calc(100% - 220px)" : "calc(100% - 50px)" ,
      
      }}>
        <div className='top_bar_left'>
          <h2>Store</h2>
          <MdMenu onClick={handleMenuClick} />
        </div>
        <Link to={"/"}>Go to Home</Link>
      </div>
    </div>
  );
};
