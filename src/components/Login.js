import React, { useRef, useState } from 'react'
import Header from './Header';
import { checkValidData } from '../utils/validate';
import { createUserWithEmailAndPassword,signInWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from '../utils/firebase';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';
import { BG_LOGO, USER_AVATAR } from '../utils/constants';

const Login = () => {

  const [isSignInForm,setIsSignInForm]=useState(true);
  const [errorMessage,seterrorMessage]=useState(null);
  const dispatch=useDispatch();
  const email=useRef(null);
  const password=useRef(null);
  const name=useRef(null);


  const handleButtonClick=()=>{
    // validate the form data

    // console.log(email.current.value);
    // console.log(password.current.value);

    // const message =checkValidData(
    //   email.current.value,
    //   password.current.value,
    //   isSignInForm? null:name.current.value);
    const message =checkValidData(email.current.value,password.current.value);

    seterrorMessage(message);

    if(message) return;

    // Sign In Sign Up Logic
    if(!isSignInForm){
      
      // Sign Up Logic

      createUserWithEmailAndPassword(auth, email.current.value, password.current.value)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    // console.log(user);

    updateProfile(user, {
  displayName: name.current.value, photoURL:USER_AVATAR
}).then(() => {
  // Profile updated!
  const {uid,email,displayName,photoURL}=auth.currentUser; // user is not the updated value so use auth.currentuser
   // dispatch an from here so that the store has the displayName and photoURL
      dispatch(
        addUser({uid:uid,
          email:email,
          displayName:displayName,
          photoURL:photoURL
        })
      );
  
}).catch((error) => {
  // An error occurred
  seterrorMessage(error.message)
});
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    seterrorMessage(errorCode +"-"+ errorMessage);
    // ..
  });
    }
    
    else{

      // Sign In Logic
      signInWithEmailAndPassword(auth, email.current.value, password.current.value)
  .then((userCredential) => {
    // Signed in 
    const user = userCredential.user;
    // console.log(user);
  
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    seterrorMessage(errorCode+"-"+errorMessage);
  });

    }



  }
  const toggleSignInForm=()=>{
       setIsSignInForm(!isSignInForm);
  }
  return (
    <div className='relative h-screen w-full'>
        <Header/>
        
        <div>
         <img
         className='absolute top-0 left-0 w-full h-full object-cover -z-10'
         src={BG_LOGO} 
         alt='bg-logo'
        />

        {/* Dark overlay */}
        <div className='absolute top-0 left-0 w-full h-full bg-black opacity-60 -z-10'></div>

        
      <form 
      onSubmit={(e)=>e.preventDefault()}
      className='absolute left-0 right-0 mx-auto mt-36 w-3/12 bg-black bg-opacity-75 p-10 text-white rounded-lg shadow-lg'>
        <h1 className='font-bold text-3xl mb-6'>{isSignInForm? "Sign In" : "Sign Up"}</h1>

        {!isSignInForm &&   < input 
        ref={name}
        className='w-full p-3 mb-4 bg-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-400' 
        type='text' 
        placeholder='Full Name'
        />}

        <input 
        ref={email}
        className='w-full p-3 mb-4 bg-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-400' 
        type='text' 
        placeholder='Email'
        />
        
        <input 
        ref={password}
        className='w-full p-3 mb-6 bg-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-400' 
        type='password' 
        placeholder='Password'
        />
        <p className='text-red-500 font-bold text-lg py-2'>{errorMessage}</p>
        
        <button className='w-full bg-red-600 py-3 rounded font-bold hover:bg-red-700 transition duration-200'
         onClick={handleButtonClick}
        >
          {isSignInForm? "Sign In" : "Sign Up"}
        </button>
        <p className='m-2 cursor-pointer' onClick={toggleSignInForm}>
          {isSignInForm? "New to Netflix? Sign Up" : "Already registered? Sign in now"}
          </p>
      </form>
        
        </div>
       
    </div>
  )
}

export default Login;