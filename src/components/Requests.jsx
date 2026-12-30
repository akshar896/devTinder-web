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

  const pageStyle = "min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-4 py-10 pb-32";

  if (!requests) return <div className={pageStyle}></div>;

  if (requests?.length === 0) return (
    <div className={pageStyle}>
      <h1 className="max-w-md mx-auto text-center text-xl font-semibold bg-white text-slate-800 rounded-3xl shadow-2xl p-8">
        No Requests Found
      </h1>
    </div>
  );

  return (
    <div className={pageStyle}>
      <h1 className="text-3xl font-bold text-white text-center mb-8">Pending Requests</h1>
      <div className="flex flex-wrap justify-center items-stretch gap-8">
        {requests.map((request)=>(
          <div key={request._id} className="flex flex-col items-center text-center w-80 p-6 rounded-3xl bg-white text-slate-800 shadow-2xl">
            <img
              src={request.fromUserId.photoURL}
              alt="Profile"
              className="w-44 h-44 object-cover rounded-full ring-4 ring-blue-100"
            />
            <h2 className="text-2xl font-bold mt-4 break-words max-w-full">
              {request.fromUserId.firstName} {request.fromUserId.lastName}
            </h2>
            {request.fromUserId.age && request.fromUserId.gender && (
              <p className="text-slate-500 mt-1 capitalize">
                {request.fromUserId.age}, {request.fromUserId.gender}
              </p>
            )}
            {request.fromUserId.about && (
              <p className="text-slate-600 mt-3 text-sm break-words max-w-full">
                {request.fromUserId.about}
              </p>
            )}
            <div className="flex gap-3 mt-auto pt-5">
              <button onClick={()=>reviewRequests("accepted",request._id)} className="bg-blue-700 text-white px-5 py-2 rounded-full font-medium hover:bg-blue-800">
                Accept
              </button>
              <button onClick={()=>reviewRequests("rejected",request._id)} className="border border-red-500 text-red-600 px-5 py-2 rounded-full font-medium hover:bg-red-50">
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
      {showToast && (
        <div className="toast toast-top toast-center fixed z-[102]">
          <div className="alert alert-success">
            <span>{statusText}</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default Requests