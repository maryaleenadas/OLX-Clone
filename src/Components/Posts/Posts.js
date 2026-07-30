import React from 'react'
import './Posts.css'
import Heart from '../../Assets/Heart'
import { useContext, useState, useEffect} from 'react';
import { Link, useNavigate } from 'react-router';
import { FirebaseContext } from '../../Store/FirebaseContext';
import { PostContext } from '../../Store/viewContext';
import { collection, getDocs } from "firebase/firestore";




function Posts() {

  const {db} = useContext(FirebaseContext);
  const [products, setProducts] = useState([]);
  const {setPostDetails} = useContext(PostContext);
  const navigate = useNavigate();

  useEffect(()=>{

    const fetchProducts = async ()=> {
        try{
        const allPosts =  await getDocs( collection(db, 'products'));
        const posts = allPosts.docs.map( (doc)=> ({
            id:doc.id,
            ...doc.data()

          }))
          console.log(posts);
          setProducts(posts);
          

        } catch(err){
          console.error("Error fetching products:", err);
        }
      }
      fetchProducts();
  },[db])


  return (
    <div className='postParentDiv'>

        <div className="moreView">
            <div className="heading">
                <span> Quick Menu</span>
               <Link to='/view'> <span>View More</span></Link>
            </div>

            <div className="cards">

              { products.map( (product) => { 
                 return (
               <div  onClick={()=> {setPostDetails(product)
                      navigate("/view")
               }
               } 
               className="card">
                    <div className="favourite">
                        <Heart></Heart>
                    </div>

                    <div className="image">
                        <img src={product.url} alt='' />
                    </div>
                    <div className="content">
                            <p className="rate">&#x20B9; {product.price}</p>
                            <span className="kilometer">{product.category}</span>
                            <p className="name"> {product.name}</p>
                    </div>
                    <div className="date">
                         <span>{product.createdAt}</span>
                    </div>

                </div>
                 )
                 })}

                 
                  </div>
            

        </div>

        <div className="recommendations">
             <div className="heading">
          <span>Fresh recommendations</span>
             </div>
        <div className="cards">

          <div className="card">

            <div className="favorite">
              <Heart></Heart>
            </div>
            <div className="image">
              <img src="../../../Images/R15V3.jpg" alt="" />
            </div>
            <div className="content">
              <p className="rate">&#x20B9; 250000</p>
              <span className="kilometer">Two Wheeler</span>
              <p className="name"> YAMAHA R15V3</p>
            </div>
            <div className="date">
              <span>10/5/2026</span>
            </div>
          </div>
          <div className="card">

            <div className="favorite">
              <Heart></Heart>
            </div>
            <div className="image">
              <img src="../../../Images/mobile.png" alt="" />
            </div>
            <div className="content">
              <p className="rate">&#x20B9; 330000</p>
              <span className="kilometer">Mobile Phone</span>
              <p className="name"> One Plus Pro</p>
            </div>
            <div className="date">
              <span>15/6/2026</span>
            </div>
          </div>
          <div className="card">

            <div className="favorite">
              <Heart></Heart>
            </div>
            <div className="image">
              <img src="../../../Images/laptop.png" alt="" />
            </div>
            <div className="content">
              <p className="rate">&#x20B9; 45000</p>
              <span className="kilometer">Laptop</span>
              <p className="name"> ASUS</p>
            </div>
            <div className="date">
              <span>12/2/2026</span>
            </div>
          </div>
          <div className="card">

            <div className="favorite">
              <Heart></Heart>
            </div>
            <div className="image">
              <img src="../../../Images/fridge.png" alt="" />
            </div>
            <div className="content">
              <p className="rate">&#x20B9; 75000</p>
              <span className="kilometer">Fridge</span>
              <p className="name"> Whirlpool</p>
            </div>
            <div className="date">
              <span>26/07/2025</span>
            </div>
          </div>
          <div className="card">

            <div className="favorite">
              <Heart></Heart>
            </div>
            <div className="image">
              <img src="../../../Images/gown.png" alt="" />
            </div>
            <div className="content">
              <p className="rate">&#x20B9; 13000</p>
              <span className="kilometer">Fashion</span>
              <p className="name">Green Gown</p>
            </div>
            <div className="date">
              <span>01/08/2026</span>
            </div>
          </div>

        </div>
                
        </div>
      
    </div>
  )
}

export default Posts
