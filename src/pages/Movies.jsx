import React, { use } from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import { useState } from 'react'
import './Movies.css'

const Movies = () => {

    const [data, setData] = useState([]);
    const API = "https://picsum.photos/v2/list?limit=10";
    
    const getmovies = async () => {
        try {
            const response = await axios.get(API)
            console.log(response.data);
            setData(response.data);
        } catch (error) {
            console.log(error)
        }
    
    }

    console.log(data);

    // call a function to set the data to state
    useEffect(() => {
        getmovies();
    }, [])
  return (
    <div className='photo-property'><h1>Photo Gallery</h1>
    <ul>{data.map((item) => (
      <li key={item.id}>
        <img className='photo-property' src={item.download_url} alt={item.id} />
      </li>
    ))}</ul></div>
  )
}


export default Movies;