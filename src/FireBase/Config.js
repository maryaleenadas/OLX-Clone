
import {initializeApp} from 'firebase/app'
import {getFirestore } from 'firebase/firestore'
import {getAuth } from 'firebase/auth'
import {getStorage} from 'firebase/storage'


// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCpO-uMs07rCR3orevHbToIa4sQDGP1eho",
  authDomain: "olx-demo-e578a.firebaseapp.com",
  projectId: "olx-demo-e578a",
  storageBucket: "olx-demo-e578a.firebasestorage.app",
  messagingSenderId: "440458815238",
  appId: "1:440458815238:web:d4f1d4f8739201ffd06087",
  measurementId: "G-L9GMWJ22NR"
};

 
  export const Firebase = initializeApp(firebaseConfig);

  export const db = getFirestore(Firebase);


  export const auth = getAuth(Firebase);
  

  export const storage = getStorage(Firebase)