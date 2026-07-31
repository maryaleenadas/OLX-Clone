import React from 'react'
import './Footer.css'


function Footer() {
  return (
    <div className='footerParentDiv'>
        <div className="content">
            <div>
                <div className="heading">
                     <p>POPULAR LOCATIONS</p>
                </div>
                <div className="list">
                 <ul>
                   <li>Kochi</li>
                   <li>Banglore</li>
                   <li>Chennai</li>
                   <li>Calicut</li>
                 </ul>
                </div>
            </div>

             <div >
                <div className="heading">
                     <p>TRENDING LOCATIONS</p>
                </div>
                <div className="list">
                 <ul>
                   <li>Bhubaneshwar</li>
                   <li>Hyderabad</li>
                   <li>Chandigarh</li>
                   <li>Nashik</li>
                 </ul>
                </div>
            </div>

            <div>
                <div className="heading">
                    <p>ABOUT US</p>
                </div>
                <div className="list">
                    <ul>
                        <li>About XYZIndia</li>
                        <li>Tech@Mmm</li>
                        <li>Careers </li>
                        <li>Blog</li>
                        
                    </ul>
                </div>
            </div>

            <div>
                <div className="heading">
                    <p>XYZ</p>
                </div>
                <div className="list">
                    <ul>
                        
                         <li>Help</li>
                         <li>Sitemap</li>
                         <li>Legal and Privacy Information</li>
                         <li>Vulnerability Disclosure Program</li>
           
                    </ul>
                </div>
         </div>

                 {/* Follow Us Section */}
                 <div className="footerextras">
              <div className="followUs">
              <p>Follow Us</p>
              <div className="icons">
                 <i className="fab fa-facebook"></i>
                 <i className="fab fa-instagram"></i>
                 <i className="fab fa-youtube"></i>
                 <i className="fab fa-twitter"></i>
                 <i className="fab fa-whatsapp"></i>
                 <i className="fab fa-linkedin"></i>
             </div>
             </div>

             {/* App Download Section */}
      <div className="downloadApps">
       
          <a href="https://play.google.com/store/apps/details?id=com.olx.southasia" target="_blank" rel="noopener noreferrer">
             <img 
             src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" 
             alt="Get it on Google Play" 
             className="storeBadge"
              />
         </a>
          
           <a href="https://apps.apple.com/app/olx-buy-sell-near-you/id913492792" target="_blank" rel="noopener noreferrer">
             <img 
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" 
              alt="Download on the App Store" 
              className="storeBadge"
             />
         </a>
          
        
      </div>
    </div>
        </div>

             

        <div className="footer">
            <p className="">Help-Sitemap</p>
            <p className="">This is a student project for learning purposes. Not affiliated with OLX.</p>
            <p className="">All rights reserved © 2006-2026 XYZ</p>
        </div>
      
    </div>
  )
}

export default Footer
