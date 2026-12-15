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
  const [emailId,setEmailId]=useState("piyush@gmail.com");
  const [password,setPassword]=useState("Piyush@123"); 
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
        console.error(err);
    }
  }
  return (
    <div className="flex justify-center mt-10">

            <div className="card bg-base-300 w-96 shadow-xl">

                <div className="card-body">

                    <h2 className="card-title justify-center">
                        Login
                    </h2>
                    <span>EmailId:{emailId}</span>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={emailId}
                        onChange={(e)=>setEmailId(e.target.value)}
                        className="input input-bordered"
                    />

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e)=>setPassword(e.target.value)}
                        className="input input-bordered mb-3"
                    />
                    <p color='red'>{errorMessage}</p>
                    <button className="btn btn-primary " onClick={handleLogin}>
                        Login
                    </button>

                </div>

            </div>

        </div>
  )
}

export default Login

// Redux Store is a centralized place to manage the application's global state, 
// while a Slice represents a specific part of that state and is created using 
// `createSlice()`, which can contain multiple reducers like `addUser` and 
// `removeUser`. `Provider` makes the Redux Store accessible to all nested 
// components through the `store` prop. `useDispatch()` is a React-Redux 
// Hook that returns a dispatch function used to send actions to the store and 
// trigger state updates. `useSelector()` is a Hook that reads data from the Redux 
// Store by accepting a selector function, which receives the current state as 
// an argument and returns the required data. For example, 
// `const user = useSelector((currentState) => currentState.user);
// ` selects the user property. The parameter name `currentState` 
// is arbitrary and can be replaced with any valid name. The return value 
// of `useSelector()` depends on the selected data, such as an object, array, 
// string, or number. It also subscribes the component to changes in the selected 
// state and triggers automatic re-rendering when that selection changes. 
// `useNavigate()` is a React Router Hook that returns a function used for 
// programmatic navigation between routes, such as `navigate("/profile")`, 
// `navigate("/login")`, or `navigate(-1)` to go back.