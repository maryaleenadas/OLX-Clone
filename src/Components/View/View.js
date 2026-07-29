import React,{useState, useContext, useEffect} from 'react'
import './View.css'
import { PostContext } from '../../Store/viewContext';
import { FirebaseContext } from '../../Store/FirebaseContext';
import {doc, getDoc } from 'firebase/firestore';

function View() {

  const [ userdetails, setUserDetails] = useState();
  const {postDetails } = useContext(PostContext);
  const {db} = useContext(FirebaseContext);
console.log(postDetails)

  useEffect( ()=> {
    
    if (!postDetails || !postDetails.userId) return; // guard clause
   
    const fetchUser = async() => {

      
        const userRef = doc(db, 'users', postDetails.userId);
        const userSnap = await getDoc(userRef);
        if (userSnap.exists()) {
          setUserDetails(userSnap.data());
       }
      

    }
    fetchUser();

  },[db,postDetails])







  return (
    <div className='viewParentDiv'>
       <div className="imageShowDiv">
        <img
          src={postDetails?.imageUrl}
          alt=""
        />
      </div>
      <div className="rightSection">
        <div className="productDetails">
          <p>&#x20B9; {postDetails?.price} </p>
          <span> {postDetails?.name}</span>
          <p> {postDetails?.description}</p>
          <span>{postDetails?.category}</span>
        </div>
       { userdetails &&
        <div className="contactDetails">
          <p>  Seller Details </p>
          <p>{userdetails.username}</p>
          <p>{userdetails.phone}</p>
        </div>
        }
      </div>
    </div>
  )
}

export default View
