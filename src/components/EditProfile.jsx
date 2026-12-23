
import React, { useEffect } from 'react'
import { useState } from 'react'
import { useDispatch } from 'react-redux';
import {BASE_URL} from "../utils/constants"
import axios from 'axios';
import {addUser} from "../utils/userSlice"
import UserCard from './UserCard'

const EditProfile = ({user}) => {
    const [firstName,setFirstName]=useState(user.firstName);
    const [lastName,setLastName]=useState(user.lastName);
    const [about,setAbout]=useState(user.about);
    const [gender,setGender]=useState(user.gender);
    const [city,setCity]=useState(user.city);
    const [age,setAge]=useState(user.age);
    const [photoURL,setPhotoURL]=useState(user.photoURL);
    const [skills,setSkills]=useState(user.skills);
    const [errorMessage,setErrorMessage]=useState("");
    const [showToast, setShowToast] = useState(false);
    const dispatch=useDispatch();

    const handleSave= async ()=>{
        setErrorMessage("");
        try{
            const res=await axios.patch(BASE_URL+"/profile/edit",{
                firstName,lastName,about,gender,photoURL,age,
            },{withCredentials:true});
            dispatch(addUser(res?.data?.data));
            setShowToast(true);
            setTimeout(()=>{
                setShowToast(false);
            },3000);
        }
        catch(err){
            setErrorMessage(err.response?.data?.message ||
                err.response?.data ||
                "Something went wrong. Please try again.");
            console.error(err);
        }
    }

    return (
        <div className="flex justify-center items-start gap-8 mt-10 pb-40">

            {/* Form Card */}
            <div className="card bg-base-300 w-96 shadow-xl">
                <div className="card-body">
                    <div className="flex flex-col gap-3">

                        <h>First Name:</h>
                        <input
                            placeholder=""
                            value={firstName}
                            onChange={(e)=>setFirstName(e.target.value)}
                            className="input input-bordered"
                        />

                        <h>Last Name:</h>
                        <input
                            placeholder=""
                            value={lastName}
                            onChange={(e)=>setLastName(e.target.value)}
                            className="input input-bordered"
                        />

                        <h>Photo URL:</h>
                        <input
                            placeholder=""
                            value={photoURL}
                            onChange={(e)=>setPhotoURL(e.target.value)}
                            className="input input-bordered"
                        />

                        <h>Age:</h>
                        <input
                            placeholder=""
                            value={age}
                            onChange={(e)=>setAge(e.target.value)}
                            className="input input-bordered"
                        />

                        <h>Gender:</h>
                        <input
                            placeholder=""
                            value={gender}
                            onChange={(e)=>setGender(e.target.value)}
                            className="input input-bordered"
                        />
                        <h>City:</h>
                        <input
                            placeholder=""
                            value={city}
                            onChange={(e)=>setCity(e.target.value)}
                            className="input input-bordered"
                        />
                        <h>Skills:</h>
                        <input
                            placeholder=""
                            value={skills}
                            onChange={(e)=>setSkills(e.target.value)}
                            className="input input-bordered"
                        />
                        <h>About:</h>
                        <input
                            placeholder=""
                            value={about}
                            onChange={(e)=>setAbout(e.target.value)}
                            className="input input-bordered"
                        />
                        <p className="text-red-500">{errorMessage}</p>
                        <button className="btn btn-primary" onClick={handleSave}>
                            Save
                        </button>

                    </div>
                </div>
            </div>

            {/* Independent Preview Card */}
            <div className="shrink-0">
                <UserCard user={{firstName,lastName,photoURL,age,gender,about}} showButtons={false}/>
            </div>
            {showToast && (
                    <div className="toast toast-top toast-center fixed z-[102]">
                    <div className="alert alert-success">
                      <span>Saved successfully.</span>
                    </div>
                  </div>
                    )}
        </div>
    )
}

export default EditProfile
