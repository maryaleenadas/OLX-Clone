import React, {  useState , useContext} from 'react'
import Logo from '../../olx-logo.png'
import './SignUp.css'
import { FirebaseContext } from '../../Store/FirebaseContext';
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from 'react-router';


function SignUp() {

  const [username, setUserName] =useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  
  const {db, auth} = useContext( FirebaseContext);
  const navigate = useNavigate();
  
 const handleSubmit =  async (e)=> {
  e.preventDefault();
  const userCredential = await createUserWithEmailAndPassword( auth, email, password);
  await updateProfile(userCredential.user, {  displayName:username});
  console.log("User created and profile updated:", userCredential.user);
   
    const uid = userCredential.user.uid;

    await setDoc( doc(db, "users", uid),{
        id:uid,
        username:username,
        phone:phone,
        email:email
    })
   console.log('user created and profile saved');

   navigate("/login");
 }





  return (
    <div>
      <div className="signupParentDiv">
        <img width='200px' height='200px' src={Logo} alt="" />
        <form  onSubmit={handleSubmit}>

            <label htmlFor="fname">UserName</label>
            <br/>
            <input onChange={ (e)=> setUserName(e.target.value) }  value={username}
            type="text" className='input' id='fname' name='name'  />
            <br/>

            <label htmlFor="fname">Email</label>
            <br />
            <input onChange={ (e)=> setEmail(e.target.value)}  value={email} 
            type='email' className='input' id='fname' name='email'   />
            <br />

             <label htmlFor="lname">Phone</label>
            <br />
            <input  onChange={ (e)=> setPhone(e.target.value)}  value={phone}
             type='number' className='input' id='lname' name='phone'   />
            <br />

             <label htmlFor="lname">Password</label>
            <br />
            <input  onChange={ (e)=> setPassword(e.target.value)}  value={password}
             type='password' className='input' id='lname' name='password'   />
            <br />
            <br/>

            <button>Signup</button>


        </form>

        <a href='x'> Login </a>
        

      </div>
    </div>
  )
}

export default SignUp
