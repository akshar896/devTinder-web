import React, { useState } from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { useEffect } from 'react'
import { BASE_URL } from '../utils/constants'
import axios from 'axios'
import { addConnections,removeConnections } from '../utils/connectionSlice'
import UserCard from './UserCard'
const Connections = () => {
    const dispatch=useDispatch();
    const connections=useSelector((state)=>state.connections);
    const connectionHandler=async ()=>{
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

    const pageStyle = "min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-4 py-10 pb-32";
    const messageStyle = "max-w-md mx-auto text-center text-xl font-semibold bg-white text-slate-800 rounded-3xl shadow-2xl p-8";

    if (!connections) return (
        <div className={pageStyle}>
            <h1 className={messageStyle}>Loading...</h1>
        </div>
    );

    if (connections.length === 0) return (
        <div className={pageStyle}>
            <h1 className={messageStyle}>No connections found!!!</h1>
        </div>
    );

    return (
        <div className={pageStyle}>
            <h1 className="text-3xl font-bold text-white text-center mb-8">Connections</h1>
            <div className="grid grid-cols-[repeat(auto-fit,20rem)] justify-center gap-8">
                {connections.map((user)=>(
                    <div key={user._id} className="bg-white text-slate-800 rounded-2xl shadow-2xl">
                        <UserCard user={user} showButtons={false}/>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Connections