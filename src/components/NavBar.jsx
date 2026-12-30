import React from 'react'
import {Link, useNavigate} from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux'
import { BASE_URL } from '../utils/constants';
import { removeUser } from '../utils/userSlice';
import axios from 'axios';
import {clearFeed} from '../utils/feedSlice';
import { clearConnections } from '../utils/connectionSlice';
const defaultPhoto="https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Default_pfp.jpg/250px-Default_pfp.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail";
const NavBar = () => {
  const user=useSelector((currentState)=>currentState.user);
  const photoUrl=user?.photoURL;
  const dispatch=useDispatch();
  const navigate=useNavigate();
  const handleLogout = async()=>{
    try{
      const res=await axios.post(BASE_URL+"/logout",{},{withCredentials:true});
      dispatch(removeUser());
      dispatch(clearFeed());
      dispatch(clearConnections());
      navigate("/login");
    }
    catch(err){
      console.log(err.message);
    }
  }
  return (
    <div className="navbar bg-base-300 shadow-sm relative z-[101]">
    <div className="flex-1">
      <Link to="/" className="btn btn-ghost text-xl">DevConnect</Link>
    </div>
    <div className="flex gap-2">
      {/* <input type="text" placeholder="Search" className="input w-24 md:w-auto" /> */}
      {user && (
  <div className="dropdown dropdown-end mx-5">
    <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
      <div className="w-10 rounded-full">
        <img alt="User avatar" src={photoUrl || defaultPhoto} />
      </div>
    </div>
    <ul
      tabIndex={-1}
      className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
      <li><Link to="/profile">Profile</Link></li>
      <li><Link to="/Connections">Connections</Link></li>
      <li><Link to="/Requests">Pending Requests</Link></li>
      <li><a onClick={handleLogout}>Logout</a></li>
    </ul>
  </div>
)}
    </div>
  </div>
  )
}

export default NavBar
