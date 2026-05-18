import { onAuthStateChanged, signOut } from 'firebase/auth';
import React, { useEffect } from 'react'
import { auth } from '../utils/firebase';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addUser, removeUser } from '../utils/userSlice';
import { LOGO } from '../utils/constants';
import { toggleGptSearchView } from '../utils/gptSlice';
import { supported_Languages } from '../utils/constants';
import { changeLanguage } from '../utils/configSlice';

const Header = () => {
  const navigate = useNavigate();
  const user = useSelector(store => store.user);
  const dispatch = useDispatch();

  const handleSignOut = () => {
    signOut(auth)
      .catch(() => navigate("/error"));
  }

  const handleGptSearchClick=()=>{
     // Toggle GPT search
    dispatch(toggleGptSearchView())

  }

  const handleLanguageChange=(e)=>{
    dispatch(changeLanguage(e.target.value))
  }

  const showGptSearch=useSelector((store)=>store.gpt.showGptSearch)



  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName, photoURL } = user;

        dispatch(addUser({ uid, email, displayName, photoURL }));
        navigate("/browse");
      } else {
        dispatch(removeUser());
        navigate("/");
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className='absolute top-0 left-0 w-screen px-8 py-4 bg-gradient-to-b from-black via-black/80 to-transparent z-30 flex justify-between items-center'>
      
      <img 
        className='w-44 md:w-52 cursor-pointer drop-shadow-lg' 
        src={LOGO} 
        alt='logo' 
      />

      {user && (
        <div className='flex items-center gap-5'>
         {
          showGptSearch && (
                      <select className='p-2 bg-gray-900 text-white'
            onClick={handleLanguageChange}
          >
            {
              supported_Languages.map((lang)=>(
                <option key={lang.identifier} value={lang.identifier}>
                      {lang.name}
                </option>
              ))
            }
          </select>
          )
         }
          <button
            className='py-2 px-5 bg-purple-700 hover:bg-purple-800 text-white font-semibold rounded-lg shadow-lg transition duration-300'
            onClick={handleGptSearchClick}
          >
            {showGptSearch? "Homepage":"Gpt Search"}
          </button>
          
          <img
            className='w-11 h-11 rounded-lg object-cover border-2 border-white shadow-md'
            src={user.photoURL}
            alt="User"
          />

          <button
            onClick={handleSignOut}
            className='text-white font-bold hover:text-red-500 transition duration-300'
          >
            Sign Out
          </button>

        </div>
      )}
    </div>
  )
}

export default Header