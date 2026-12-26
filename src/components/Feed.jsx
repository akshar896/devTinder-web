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
    return <h1 className="flex justify-center my-10">No new users founds!</h1>;

  return (
    feed && (
      <div className="flex justify-center my-10">
        <UserCard user={feed[0]} showButtons={true} />
      </div>
    )
  );
};

export default Feed
