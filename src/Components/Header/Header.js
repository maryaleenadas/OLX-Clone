import React, { useContext } from 'react'
import './Header.css'
import OlxLogo from '../../Assets/OlxLogo'
import Search from '../../Assets/Search'
import Arrow from '../../Assets/Arrow'
import SellButton from '../../Assets/SellButton'
import SellButtonPlus from '../../Assets/SellButtonPlus'
import { AuthContext, FirebaseContext } from '../../Store/FirebaseContext'
import { signOut } from 'firebase/auth'
import { useNavigate } from 'react-router'


function Header() {

    const {user} = useContext(AuthContext);
    const {auth} = useContext(FirebaseContext);
    const navigate = useNavigate();

  return (
    <div className='headerParentDiv'>
        <div className="headerChildDiv">
            <div className="brandName">
                <OlxLogo color="#1877F2"></OlxLogo>
            </div>
            <div className="placeSearch">
                <Search></Search>
                <input type='text'/>
                <Arrow></Arrow>
            </div>
            <div className="productSearch">
                <div className="input">
                  <input type="text"  placeholder="Find car,mobile phone and more..." />
                </div>
               <div className="searchAction">
                    <Search color="#ffffff"></Search>
               </div>

            </div>

             <div className="language">
                     <span> ENGLISH </span>
                     <Arrow></Arrow>
            </div>

            <div className="loginPage">
                <span>{ user ? `Welcome ${user.displayName} ` : 'LOGIN'}</span>
                <hr/>
            </div>

            <div className="logOut">
                
            {user && <span onClick={ ()=>{
                signOut(auth)
                navigate("/login")
            }}
            >LogOut</span>}

            </div>



            <div className="sellMenu">
                <SellButton></SellButton>
                <div className="sellMenuContent">
                    <SellButtonPlus></SellButtonPlus>
                    <span>SELL</span>
                </div>
            </div>

        </div>
      
    </div>
  )
}

export default Header
