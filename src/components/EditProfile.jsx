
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
                firstName,lastName,about,gender,photoURL,age,skills,city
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
        <div className="min-h-screen flex flex-col md:flex-row justify-center items-center md:items-start gap-8 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-4 py-10 pb-40">

            {/* Form Card */}
            <div className="w-full max-w-md bg-white text-slate-800 rounded-3xl shadow-2xl p-6 md:p-8">
                <h1 className="text-2xl font-bold mb-6">Edit Profile</h1>
                <div className="flex flex-col gap-3">
                    {[
                        ["First Name", firstName, setFirstName],
                        ["Last Name", lastName, setLastName],
                        ["Photo URL", photoURL, setPhotoURL],
                        ["Age", age, setAge],
                        ["Gender", gender, setGender],
                        ["City", city, setCity],
                        ["Skills", skills, setSkills],
                        ["About", about, setAbout],
                    ].map(([label, value, setValue])=>(
                        <label key={label} className="flex flex-col gap-1">
                            <span className="text-xs font-semibold uppercase tracking-widest text-blue-700">{label}</span>
                            <input
                                value={value}
                                onChange={(e)=>setValue(e.target.value)}
                                className="input input-bordered w-full bg-white text-slate-800 border-slate-300"
                            />
                        </label>
                    ))}
                    <p className="text-red-500">{errorMessage}</p>
                    <button className="btn border-none bg-blue-700 text-white hover:bg-blue-800" onClick={handleSave}>
                        Save
                    </button>
                </div>
            </div>

            {/* Independent Preview Card */}
            <div className="shrink-0 bg-white text-slate-800 rounded-2xl shadow-2xl">
                <UserCard user={{_id:user._id,firstName,lastName,photoURL,age,skills,gender,city,about}} showButtons={false}/>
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
