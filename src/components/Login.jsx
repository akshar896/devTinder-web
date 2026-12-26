import React from 'react'
import {useState} from 'react'
import axios from "axios"
import {addUser,removeUser} from "../utils/userSlice"
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {BASE_URL} from "../utils/constants"
const Login = () => {
    const dispatch= useDispatch();
    const navigate=useNavigate();
    const [firstName,setFirstName]=useState("")
    const [lastName,setLastName]=useState("")
    const [showLogin,setShowLogin]=useState(true);
  const [emailId,setEmailId]=useState("");
  const [password,setPassword]=useState(""); 
  const [errorMessage,setErrorMessage]=useState("");
  const handleLogin=async()=>{
    try{
        const res= await axios.post(BASE_URL+"/login",{
            emailId,
            password,
        },{
            withCredentials:true
        })
        dispatch(addUser(res.data));
        console.log(res.data);
        return navigate("/");
    }
    catch(err){
        setErrorMessage(err.response?.data?.message ||
            err.response?.data ||
            "Something went wrong. Please try again.");
        setTimeout(()=>{
            setErrorMessage()
        },3000)
        console.error(err);
    }
  }
  const handleSignUp= async()=>{
    try{
        const res=await axios.post(BASE_URL+"/signup",{
            firstName,lastName,emailId,password
        },{withCredentials:true});
        dispatch(addUser(res.data.data));
        return navigate("/profile");
    }
    catch(err){
        setErrorMessage(err.response?.data || "Something went wrong. Please try again.");
        setTimeout(() => setErrorMessage(""), 3000);
    }
  }
  return (
    <div className="flex justify-center items-center min-h-[75vh] px-4">
      <div className="card bg-base-300 w-full max-w-sm shadow-xl rounded-2xl">
        <div className="card-body gap-4">
  
          <div className="text-center">
            <h2 className="text-2xl font-bold">{showLogin?"Welcome Back":"Create Account"}</h2>
            <p className="text-sm opacity-60">{showLogin?"Login to continue":"Sign up to get started"}</p>
          </div>
          {!showLogin && <label className="form-control w-full">
            <input
              type="email"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="input input-bordered w-full"
            />
          </label>}          
          {!showLogin && <label className="form-control w-full">
            <input
              type="email"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="input input-bordered w-full"
            />
          </label>}
          <label className="form-control w-full">
            <input
              type="email"
              placeholder="Enter your email"
              value={emailId}
              onChange={(e) => setEmailId(e.target.value)}
              className="input input-bordered w-full"
            />
          </label>
  
          <label className="form-control w-full">
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input input-bordered w-full"
            />
          </label>
  
          {errorMessage && (
            <p className="text-error text-sm text-center">{errorMessage}</p>
          )}
  
          {showLogin ?(<button className="btn btn-primary w-full" onClick={handleLogin}>
            Login
          </button>):(<button className="btn btn-primary w-full" onClick={handleSignUp}>
            Signup
          </button>)}
  
          <div className="divider my-0">OR</div>
  
          {showLogin?(<p className="text-center text-sm">
            New User?{" "}
            <button  className="link link-primary font-semibold" 
            onClick={()=>{
                setShowLogin(false);
                setEmailId("");
                setPassword("");
            }}>
              Sign Up
            </button>
          </p>):(<p className="text-center text-sm">
            Already an User?{" "}
            <button  className="link link-primary font-semibold" 
            onClick={()=>{
                setShowLogin(true)
            }}>
              Login
            </button>
          </p>)}
  
        </div>
      </div>
    </div>
  )
}

export default Login
