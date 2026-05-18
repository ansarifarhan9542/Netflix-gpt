import { useSelector } from 'react-redux'
import useMovieTrailer from '../hooks/useMovieTrailer'

const VideoBackground = ({ movieId }) => {

  useMovieTrailer(movieId);
  
  const trailerVideo = useSelector(store => store.movies?.trailerVideo)
  
  if (!trailerVideo) return null;

  return (
    <div className="w-full h-screen overflow-hidden relative">
      
      <iframe
        className="w-full h-full scale-150 pointer-events-none absolute top-0 left-0"
        src={
          "https://www.youtube.com/embed/" +
          trailerVideo.key +
          "?autoplay=1&mute=1&controls=0&rel=0&loop=1&playlist=" +
          trailerVideo.key
        }
        title="YouTube video player"
        allow="autoplay; encrypted-media"
      ></iframe>

      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>

    </div>
  )
}

export default VideoBackground