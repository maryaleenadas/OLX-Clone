import React from 'react'
import './Posts.css'
import Heart from '../../Assets/Heart'
import { useContext, useState, useEffect} from 'react';
import { useNavigate } from 'react-router';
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
                <span>View More</span>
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
        </div>

        </div>
      
    </div>
  )
}

export default Posts
