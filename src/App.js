import React, { useContext, useEffect } from 'react';
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import './App.css';
import Home from './Pages/Home'
import SignupPage from './Pages/Signup'
import Login from './Pages/Login'
import Create from './Pages/Create'
import { AuthContext, FirebaseContext } from './Store/FirebaseContext';
import Post from './Store/viewContext'
import { onAuthStateChanged } from 'firebase/auth';
import ViewPost from './Pages/ViewPost';



function App() {

const {setUser} = useContext(AuthContext);
const {auth} = useContext(FirebaseContext)

useEffect( ()=> {
  onAuthStateChanged(auth, (user) => {
    if (user){
      setUser(user)
    }
  })
})


  return (
    <div >
      <Post>
      <BrowserRouter>

      <Routes>
      <Route path='/'  element={<Home />} />
      <Route path='/signup'  element={<SignupPage />} />
      <Route path='/login'  element={<Login />} />
      <Route path='/create'  element={<Create />} />
      <Route path='/view'  element={<ViewPost />} />

          
      

     
       
      </Routes>
      </BrowserRouter>
      </Post>
     
    </div>
  );
}

export default App;
