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
    if (!connections) return <h1 className="text-center p-8">Loading...</h1>;

if (connections.length === 0) return <h1 className="text-center p-8">No connections found!!!</h1>;
  return (
    (connections && <div className="flex flex-col items-center gap-8 p-8">
        {
            connections.map((user)=>{
                return (
                    <UserCard user={user} showButtons={false}/>
                )
            })
        }
    </div>)
  )
}

export default Connections
