import React, { useEffect } from 'react'
import { BASE_URL } from '../utils/constants'
import { useDispatch,useSelector } from 'react-redux'
import { addFeed } from '../utils/feedSlice'
import UserCard from './UserCard'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const Feed = () => {
  const feed=useSelector((currentState)=>currentState.feed);
  const dispatch=useDispatch();
  const navigate = useNavigate();
  const getFeed= async ()=>{
    if (feed) return;
    try {
      const res = await axios.get(BASE_URL + "/feed", { withCredentials: true });
      dispatch(addFeed(res.data.data));
    } catch (err) {
      if (err.response?.status === 401) {
        navigate("/login", { replace: true });
      }
    }
  };
  
  useEffect(()=>{
    getFeed();
  },[]);
  if (!feed) return;

  if (feed.length <= 0)
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-4 py-10 pb-32">
        <h1 className="max-w-md mx-auto text-center text-xl font-semibold bg-white text-slate-800 rounded-3xl shadow-2xl p-8">
          No new users founds!
        </h1>
      </div>
    );

  return (
    feed && (
      <div className="min-h-screen flex justify-center items-start bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-4 py-10 pb-32">
        <div className="bg-white text-slate-800 rounded-2xl shadow-2xl">
          <UserCard user={feed[0]} showButtons={true} />
        </div>
      </div>
    )
  );
};

export default Feed
