import React, {useState,useContext} from 'react'
import './Login.css'
import Logo from '../../xyz-logo.png'
import { FirebaseContext } from '../../Store/FirebaseContext';
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from 'react-router';









function Login() {

const [email, setEmail] = useState('');
const [password, setPassword] = useState('');

 const { auth} = useContext( FirebaseContext);

 const navigate = useNavigate();


const handleLogin = async (e) => {
  e.preventDefault();
  try{
  const userCredential =await signInWithEmailAndPassword(auth, email, password);
  console.log(userCredential)
  navigate("/");

  }catch(error){
    alert(error.message);
  }

}





  return (
    <div>
      <div className="loginParentDiv">
         <img width="200px" height="200px" alt='' src={Logo}></img>
         <form  onSubmit={handleLogin}>
            <label htmlFor="fname"> Email</label>
            <br/>
            <input  onChange={(e)=> setEmail(e.target.value)}  value={email}
             type='email' id='fname' className='input' name='email' />
            <br/>

            <label htmlFor="lname"> Password</label>
            <br/>
            <input  onChange={(e) => setPassword(e.target.value)}  value={password}
            type='password' id='lname' className='input' name='password'defaultValue='doe671' />
            <br/>
            <br/>
            <button> LogIn</button>

         </form>

            <a href='signup'> SignUp</a>
      </div>
    </div>
  )
}

export default Login
