import React, { Fragment,useContext,useState } from 'react'
import './Create.css'
import Header from '../Header/Header'
import { AuthContext, FirebaseContext } from '../../Store/FirebaseContext';
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { collection, addDoc } from "firebase/firestore";
import { useNavigate } from 'react-router';

function Create() {

    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [price, setPrice] = useState('');
    const [image, setImage] = useState('');

    const {db, storage} = useContext(FirebaseContext);
    const {user} = useContext(AuthContext);

    const date = new Date();
    const navigate = useNavigate();

    const handleSubmit = async (e)=> {
        e.preventDefault();
        try{
            const storageRef =ref(storage, `uploads/${image.name}`);
            await uploadBytes(storageRef, image);

            const url = await getDownloadURL(storageRef);
            console.log(url);

            await addDoc(collection(db, "products"), {
                name,category,price,url,
                userId:user.uid,
                createdAt:date.toDateString()
            })
            navigate("/")

        } catch(err){
            console.error("Error uploading:", err);
        }


    }




  return (
    <Fragment>
        <Header/>
        <card>
            <div className="centerDiv">
                <form>
                    <label htmlFor='fname'>Name</label>
                    <br/>
                    <input onChange={ (e)=> setName(e.target.value)} value={name}
                            className='input'  type="text"
                             id="fname"   name="Name"    />
                     <br/>
                     <label htmlFor='fname'> Category</label>  
                     <br/>
                      <input   onChange={ (e)=> setCategory(e.target.value)} value={category}
                            className='input'  type="text"
                             id="fname"   name="category"    />
                      <br/>
                      <label htmlFor='fname'>Price</label>
                    <br/>
                    <input   onChange={ (e)=> setPrice(e.target.value)} value={price}
                            className='input'  type="text"  id="fname"   name="Price" />
                     <br/>       

                </form>
                <br/>
                <img alt="Posts" width="200px" height="200px" src={ image ? URL.createObjectURL(image) : ''}></img>

                <form>
                    <br/>
                    <input onChange={(e)=> setImage(e.target.files[0])} type='file' />
                    <br/>
                    <button onClick={handleSubmit} className='uploadBtn'> Upload and Submit</button>
                </form>
            </div>
        </card>
    </Fragment>
  )
}

export default Create
