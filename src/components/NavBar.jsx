import {useState} from 'react'
import logo from "/src/assets/logo.svg"
import PageLinks from "/src/components/PageLinks"
import SocialLink from './SocialLink';

const NavBar = () => {
   const [isToggle, setToggle] = useState(false);
   const handleToggle = () => {
      setToggle(!isToggle);
   }
  return (
   <nav className="navbar" id="home">
   <div className="container navbar-flex">
   <img src={ logo } className="logo" alt=""/>
   {/* <!-- desk top menu --> */}
   <div className="main-menu">
      <PageLinks groupName="menu-list" itemName="menu-item"/>
   </div>
   <div className="icon-menu">
      <SocialLink />
   </div>
   {/* <!-- mobile menu --> */}
   <div className="mobile-menu">
      <div className="mobile-menu-toggle" onClick= {handleToggle}>
         <i className="fa-solid fa-bars fa-2x"></i>
      </div>

      <div className={isToggle ? "mobile-menu-items active" : "mobile-menu-items"}>
         <PageLinks groupName="mobile-menu-list"
         itemName = "mobile-menu-item"></PageLinks>
      </div>
   </div>
   </div>
   </nav>
  )
}

export default NavBar