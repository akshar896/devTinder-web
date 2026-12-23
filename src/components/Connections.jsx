import React, { useState } from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { BASE_URL } from '../utils/constants'
import axios from 'axios'
import { addConnections,removeConnections } from '../utils/connectionSlice'
const Connections = () => {
    const dispatch=useDispatch();
    const connections=useSelector((state)=>state.connections);
    console.log("Connections:", connections);
    console.log("Is Array:", Array.isArray(connections));
    const connectionHandler=async ()=>{
        if(connections){
            return;
        }
        try{
            const getConnections=await axios.get(BASE_URL+"/users/connections",{withCredentials:true});
            dispatch(addConnections(getConnections.data.data));
            console.log(getConnections.data.data);
        }
        catch(err){

        }
    }
    useEffect(()=>{
        connectionHandler();   
    },[])
  return (
    (connections && <div className="min-h-screen bg-pink-200 flex flex-wrap justify-center gap-8 p-8">
        {
            connections.map((user)=>{
                return (
                    <div key={user._id} className="flex flex-col items-center text-center w-80 min-h-96 h-fit p-6 rounded-2xl border border-gray-300 shadow-lg bg-white">
                    <img
                        src={user.photoURL}
                        alt="Profile"
                        className="w-44 h-44 object-cover rounded-full border-4 border-gray-500 bg-gray-200 shadow-lg"
                    />
                        <h2 className="text-2xl font-bold mt-4">
                            {user.firstName} {user.lastName}
                        </h2>
                        {user.age && user.gender && (
                            <p className="text-gray-500 mt-1">
                                {user.age}, {user.gender}
                            </p>
                        )}
                        <div className="w-full border-t border-gray-300 my-1"></div>

                            {user.about && (
                                <p className="text-gray-600 mt-3 text-sm">
                                    {user.about}
                                </p>
                            )}
                    </div>
                )
            })
        }
    </div>)
  )
}

export default Connections
