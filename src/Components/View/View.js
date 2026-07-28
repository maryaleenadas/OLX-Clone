import React,{useState, useContext, useEffect} from 'react'
import './View.css'
import { PostContext } from '../../Store/viewContext';
import { FirebaseContext } from '../../Store/FirebaseContext';
import { collection, query, where, getDocs } from 'firebase/firestore';

function View() {

  const [ userdetails, setUserDetails] = useState();
  const {postDetails } = useContext(PostContext);
  const {db} = useContext(FirebaseContext);

  useEffect( ()=> {
    const {userId} = postDetails
    // db.collection('users').where('id','==', userId ).get().then( (res) => {
    //   res.forEach(doc =>{
    //     setUserDetails(doc.data())
    //     console.log(userdetails)
    //   })
    // })
    const fetchUser = async() => {

      const view =query( collection( db, 'users'),
      where( 'id','==', userId));

      const res = await getDocs(view);
      res.forEach(doc => {
        setUserDetails(doc.data())
      })

    }
    fetchUser();

  },[postDetails,db])







  return (
    <div className='viewParentDiv'>
       <div className="imageShowDiv">
        <img
          src={postDetails.url}
          alt=""
        />
      </div>
      <div className="rightSection">
        <div className="productDetails">
          <p>&#x20B9; {postDetails.price} </p>
          <span> {postDetails.category}</span>
          <p> {postDetails.name}</p>
          <span>{postDetails.createdAt}</span>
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
