import React from 'react'
import { BASE_URL } from '../utils/constants';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { removeFeed } from '../utils/feedSlice';
const defaultPhoto="https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Default_pfp.jpg/250px-Default_pfp.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail";
import axios from 'axios';
const UserCard = ({ user, showButtons=true }) => {
  const { _id,firstName, lastName, age, photoURL, gender, about } = user;
  const dispatch=useDispatch();
  const handleRequest = async (status,userId) => {
    try {
      const res=await axios.post(BASE_URL+"/request/send/"+status+"/"+userId,{},{withCredentials:true});
      dispatch(removeFeed(userId));
    }
    catch (err) {

    }
  }

  return (
    <div className="card w-80 shadow-xl overflow-hidden rounded-2xl">
      <Link to="/about" state={{userId:_id}}>
      <figure className="relative w-full h-64 overflow-hidden">
        <img
          src={photoURL}
          alt=""
          className="absolute inset-0 w-full h-full object-cover blur-xl scale-110"
        />
        <img
          src={photoURL || defaultPhoto}
          alt={`${firstName} ${lastName}`}
          className="relative w-full h-full object-contain"
        />
      </figure>
      </Link>
      <div className="card-body p-4 gap-2">
        <h2 className="card-title text-xl">
          {firstName} {lastName}
        </h2>

        {age && gender && (
          <p>{age}, {gender}</p>
        )}

        <p className="line-clamp-2">{about}</p>

        {showButtons && (
          <div className="card-actions justify-center">
            <button className="btn btn-secondary btn-sm" onClick={()=>handleRequest("interested",_id)}>
              Send Request
            </button>
            <button className="btn btn-primary btn-sm"
            onClick={()=>handleRequest("ignored",_id)}>
              Ignore
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default UserCard;