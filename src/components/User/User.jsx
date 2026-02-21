import React from 'react'
import { useParams } from 'react-router-dom'

function User() {

    const { userId } = useParams();

  return (
    <div className='bg-orange-700 text-white text-center p-4 font-bold m-4 text-xl rounded-lg'>USER : {userId}</div>
  )
}

export default User