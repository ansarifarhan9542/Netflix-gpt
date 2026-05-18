import React from 'react'

const VideoTitle = ({ title, overview }) => {
  return (
    <div className="absolute top-1/3 px-12 w-full md:w-1/2 text-white z-20">
      
      <h1 className="text-4xl md:text-6xl font-bold drop-shadow-lg">
        {title}
      </h1>
      
      <p className="mt-4 text-lg md:text-xl max-w-xl">
        {overview}
      </p>

      <div className="mt-6 flex gap-4">
        
        <button className="bg-white text-black px-6 py-2 text-lg rounded-md font-semibold hover:bg-opacity-80 transition">
          ▶ Play
        </button>

        <button className="bg-gray-500 bg-opacity-50 text-white px-6 py-2 text-lg rounded-md hover:bg-opacity-70 transition">
          More Info
        </button>

      </div>
    </div>
  )
}

export default VideoTitle