import React from 'react'
import Header from './Header'
import useNowPlayingMovies from '../hooks/useNowPlayingMovies'
import MainContainer from './MainContainer';
import SecondaryContainer from './SecondaryContainer';
import usePopularMovies from '../hooks/usePopularMovies';
import useUpcomingMovies from '../hooks/useUpcomingMovies';
import useTopRateMovies from '../hooks/useTopRatedMovies';
import GptSearch from './GptSearch';
import { useSelector } from 'react-redux';

const Browse = () => {
  useNowPlayingMovies();
  usePopularMovies()
  useUpcomingMovies()
  useTopRateMovies()

  const showGptSearch=useSelector(store=>store.gpt.showGptSearch)

  return (

    <div className="bg-black min-h-screen text-white overflow-x-hidden">
      
      <Header />
      { showGptSearch? (
        <GptSearch/>
        
      ):(
        <>
       <div className="relative">
        <MainContainer />
      </div>

      <div className="relative z-20 -mt-40">
        <SecondaryContainer />
      </div>
        </>
      ) }
    

    </div>
  )
}

export default Browse