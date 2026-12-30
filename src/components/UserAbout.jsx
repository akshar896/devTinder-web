import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { BASE_URL } from '../utils/constants'
import { Navigate, useLocation } from 'react-router-dom'

const UserAbout = () => {
  const { state } = useLocation();
  const userId = state?.userId;
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const handleAbout = async () => {
    try {
      const res = await axios.get(BASE_URL + "/about/" + userId, { withCredentials: true });
      setUser(res.data);
    }
    catch (err) {
      setError("Could not load this profile.");
      console.log("Error:" + err.message);
    }
  };

  useEffect(() => {
    if (userId) handleAbout();
  }, [userId]);

  if (!userId) return <Navigate to="/" />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 px-4 py-10 pb-32">
      {!user ? (
        <p className="text-center text-white text-lg">{error || "Loading..."}</p>
      ) : (
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8 bg-white text-slate-800 rounded-3xl shadow-2xl p-6 md:p-8">
          <img
            src={user.photoURL}
            alt={user.firstName}
            className="w-full md:w-72 h-80 object-cover rounded-2xl ring-4 ring-blue-100"
          />
          <div className="flex-1 min-w-0 flex flex-col gap-6">
            <div>
              <h1 className="text-4xl font-bold break-words">{user.firstName} {user.lastName}</h1>
              <p className="text-slate-500 mt-1 capitalize">
                {[user.age, user.gender, user.city].filter(Boolean).join(" • ")}
              </p>
            </div>
            {user.about && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-2">About</h2>
                <p className="leading-relaxed break-words">{user.about}</p>
              </div>
            )}
            {user.skills?.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-2">Skills</h2>
                <div className="flex flex-wrap gap-2">
                  {user.skills.map((skill) => (
                    <span key={skill} className="max-w-full break-words rounded-full bg-blue-100 text-blue-800 text-sm font-medium px-4 py-1.5">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default UserAbout