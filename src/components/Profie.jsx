import React from 'react'
import EditProfile from './EditProfile'
import { useSelector } from 'react-redux';
const Profie = () => {
  const user=useSelector((currentState)=>currentState.user);
  return (
    (user && <div>
      <EditProfile user={user}/>
    </div>)
  )
}

export default Profie
