import React from 'react'
import './Banner.css'


function Banner() {
  return (
    <div className='bannerParentDiv'>
        <div className='bannerChildDiv'>
            <div className="menuBar">
             <div className='categoryMenu'>
                    <span> All CATEGORIES</span>
                    
             </div>

             <div className="otherQuickOptions">
               
                <span>Cars</span>
                <span>Motorcycles</span>
                <span>Mobile Phones</span>
                <span>For Sale:Houses & Apartments</span>
                <span>Scooter</span>
                <span>For Rent: House & Apartments</span>
                <span>Beds-Wardrobes</span>

             </div>
            </div>

            <div className="banner">
                <img 
                 src="../../../Images/banner.jpg"  alt='' />
              
            </div>

        </div>
      
    </div>
  )
}

export default Banner
