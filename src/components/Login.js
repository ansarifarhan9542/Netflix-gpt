import React, { useState } from 'react'
import Header from './Header';

const Login = () => {

  const [isSignInForm,setisSignInForm]=useState(true);

  const toggleSignInForm=()=>{
       setisSignInForm(!isSignInForm);
  }
  return (
    <div className='relative h-screen w-full'>
        <Header/>
        
        <div>
         <img
         className='absolute top-0 left-0 w-full h-full object-cover -z-10'
         src="https://assets.nflxext.com/ffe/siteui/vlv3/fc164b4b-f085-44ee-bb7f-ec7df8539eff/d23a1608-7d90-4da1-93d6-bae2fe60a69b/IN-en-20230814-popsignuptwoweeks-perspective_alpha_website_large.jpg" 
         alt='logo'
        />

        {/* Dark overlay */}
        <div className='absolute top-0 left-0 w-full h-full bg-black opacity-60 -z-10'></div>

        
      <form className='absolute left-0 right-0 mx-auto mt-36 w-3/12 bg-black bg-opacity-75 p-10 text-white rounded-lg shadow-lg'>
        <h1 className='font-bold text-3xl mb-6'>{isSignInForm? "Sign In" : "Sign Up"}</h1>

        {!isSignInForm &&   < input 
        className='w-full p-3 mb-4 bg-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-400' 
        type='text' 
        placeholder='Full Name'
        />}

        <input 
        className='w-full p-3 mb-4 bg-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-400' 
        type='text' 
        placeholder='Email'
        />
        
        <input 
        className='w-full p-3 mb-6 bg-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-400' 
        type='password' 
        placeholder='Password'
        />
        
        <button className='w-full bg-red-600 py-3 rounded font-bold hover:bg-red-700 transition duration-200'>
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