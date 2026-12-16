import React, { useEffect } from 'react'
import { BASE_URL } from '../utils/constants'
import { useDispatch,useSelector } from 'react-redux'
import { addFeed } from '../utils/feedSlice'
import UserCard from './UserCard'
import axios from 'axios'
const Feed = () => {
  const feed=useSelector((currentState)=>currentState.feed);
  const dispatch=useDispatch();
  const getFeed= async ()=>{
    if(feed){
      return;
    }
    try{
      const res=await axios.get(BASE_URL+"/feed",{withCredentials:true});
      dispatch(addFeed(res.data));
    }
    catch(err){

    }
  }
  useEffect(()=>{
    getFeed();
  },[]);
  return (
    (feed && (<div className="flex justify-center my-10 relative z-[100]" >
      {feed.data.map((user)=>
      <UserCard user={user}/>)}
    </div>))
  )
}

export default Feed
