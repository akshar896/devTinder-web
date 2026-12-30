import React, { useState } from 'react'
import axios from 'axios'
import { BASE_URL } from '../utils/constants'
import { useDispatch } from 'react-redux'
import { addRequests,removeRequests } from '../utils/requestSlice'
import { useSelector } from 'react-redux'
import { useEffect } from 'react'
const Requests = () => {
  const dispatch=useDispatch();
  const [showToast,setShowToast]=useState("");
  const [statusText,setStatusText]=useState("");
  const requests=useSelector((state)=>state.requests);
  const reviewRequests= async(status,_id)=>{
    try{
      const res=await axios.post(BASE_URL+"/request/review/"+status+"/"+_id,{},{withCredentials:true});
      setTimeout(()=>{
        dispatch(removeRequests(_id));
      },3000)
      setStatusText(status);
      setShowToast(true);
      setTimeout(()=>{
        setShowToast(false);
      },3000);
    }
    catch(err){
      console.log(err);
    }
  }
  const fetchRequests=async ()=>{
    try{ 
      const getRequests=await axios.get(BASE_URL+"/users/requests/received",{withCredentials:true});
      dispatch(addRequests(getRequests.data?.data));
    }
    catch(err){
      console.log(err);
    }
  }
  useEffect(() => {
    fetchRequests();
}, []);
if (!requests) return;
if (requests?.length === 0)
  return <h1 className="min-h-screen bg-pink-200 flex justify-center my-10"> No Requests Found</h1>;
  return (
    (requests && <div className="min-h-screen bg-pink-200 flex flex-col gap-3 pb-32">
      {
          requests.map((request)=>{
              return (
                  <div key={request._id} className="flex flex-col items-center text-center mx-auto w-80 p-6 rounded-2xl border border-gray-300 shadow-lg bg-white">
                  <img
                      src={request.fromUserId.photoURL}
                      alt="Profile"
                      className="w-44 h-44 object-cover rounded-full border-4 border-gray-500 bg-gray-200 shadow-lg"
                  />
                      <h2 className="text-2xl font-bold mt-4">
                          {request.fromUserId.firstName} {request.fromUserId.lastName}
                      </h2>
                      {request.fromUserId.age && request.fromUserId.gender && (
                          <p className="text-gray-500 mt-1">
                              {request.fromUserId.age}, {request.fromUserId.gender}
                          </p>
                      )}
                      <div className="w-full border-t border-gray-300 my-1"></div>

                          {request.fromUserId.about && (
                              <p className="text-gray-600 mt-3 text-sm">
                                  {request.fromUserId.about}
                              </p>
                          )}
                          <div className="flex gap-2">
                              <button onClick={()=>reviewRequests("accepted",request._id)} className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600">
                                  Accept
                              </button>

                              <button onClick={()=>reviewRequests("rejected",request._id)} className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
                                  Reject
                                  </button>
                          </div>
                          
                  </div>
              )
          })
          
      }
      {showToast && (
            <div className="toast toast-top toast-center fixed z-[102]">
            <div className="alert alert-success">
              <span>{statusText}</span>
            </div>
          </div>
      )}
  </div>)
  
  )
}

export default Requests
