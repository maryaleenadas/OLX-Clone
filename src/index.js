import React from 'react';
import ReactDOM from 'react-dom/client';
import { FirebaseContext } from './Store/FirebaseContext';
import Context from './Store/FirebaseContext';
import {db, auth, storage} from './FireBase/Config'
import App from './App';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
        <FirebaseContext.Provider  value={{db, auth, storage}}>
                <Context>
                   <App />              
                </Context>
                
        </FirebaseContext.Provider>
);

