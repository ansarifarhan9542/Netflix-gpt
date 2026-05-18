import React from 'react'
import lang from '../utils/languageConstant'
import { useSelector } from 'react-redux'

const GptSearchBar = () => {

  const langkey=useSelector((store)=>store.config.lang);
  return (
    <div className='pt-36 flex justify-center px-4'>
      <form className='w-full md:w-1/2 bg-black/80 p-4 rounded-xl shadow-2xl flex gap-3 border border-gray-700'>
        
        <input
          type='text'
          placeholder={lang[langkey].gptSearchPlaceHolder}
          className='flex-1 p-3 rounded-lg bg-gray-100 text-black outline-none focus:ring-2 focus:ring-red-500'
        />

        <button
          className='bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-300'
        >
          {lang[langkey].search}
        </button>

      </form>
    </div>
  )
}

export default GptSearchBar