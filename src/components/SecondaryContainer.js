import React from 'react'
import MovieList from './MovieList'
import { useSelector } from 'react-redux';
// import useNowPlayingMovies from '../hooks/useNowPlayingMovies';

const SecondaryContainer = () => {
  const movies=useSelector((store)=>store.movies)

  return (
    movies.nowPlayingMovies && (
    <div>
     
      <MovieList title={"Now playing"} movies={movies.nowPlayingMovies}/>
      <MovieList title={"Trending"} movies={movies.nowPlayingMovies}/>
      <MovieList title={"Popular"} movies={movies.popularMovies}/>
      <MovieList title={"Upcoming Movies"} movies={movies.upcomingMovies}/>
      <MovieList title={"Top Rated Movies"} movies={movies.topRatedMovies}/>
     
      {/*
        
        MovieList-Popular
           -MovieCard*n
        MovieList-Now playing 
        MovieList-Trending
        MovieList-Horror
        
    */}
    </div>
    )
  )
}

export default SecondaryContainer