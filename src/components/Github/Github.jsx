import React, { use } from 'react'
import { useEffect } from 'react'
import { useState } from 'react'



function Github() {

    const [data, setData] = useState([]);
    useEffect(() => {
        fetch('https://api.github.com/users/Vraj-amipara')
            .then(response => response.json())
            .then(data => setData(data))

    }, [])
    return (
        <div className="max-w-screen-xl mx-auto px-4 p-3">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">

                {/* Profile Image */}
                <div className="flex-shrink-0">
                    <img
                        src={data.avatar_url}
                        alt="Profile"
                        className="rounded-xl w-40 h-40 md:w-52 md:h-52 object-cover"
                    />
                </div>

                {/* Profile Info */}
                <div className="flex-1 flex flex-col justify-center md:justify-start text-center md:text-left bg-gray-100 rounded-lg shadow-md p-3 md:p-3my my-auto">
                    <h2 className="text-2xl md:text-3xl font-bold">
                        {data.name}
                    </h2>

                    <p className="text-gray-600 text-sm md:text-base">
                        {data.bio}
                    </p>

                    {/* Followers Section */}
                    <div className="flex flex-col gap-6 pt-2 items-start md:items-start md:pt-2">
                        <p className="text-gray-700 font-bold">
                            Followers : {data.followers}
                        </p>
                        <p className="text-gray-700 font-bold">
                            Following : {data.following}
                        </p>
                    </div>
                </div>

            </div>
        </div>


    )
}

export default Github

export const githubLoaderInfo = async () => {
    const response = await fetch('https://api.github.com/users/Vraj-amipara')
    return response.json()
}