import React from 'react'

const UserCard = ({user}) => {
    const {firstName,lastName,age,photoURL,gender,about}=user;
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
    <figure>
        <img
        src={user.photoURL}
        />
    </figure>
    <div className="card-body">
        <h2 className="card-title">{firstName} {lastName}</h2>
        {age && gender && <p>{user.age}, {user.gender}</p>}
        <p>{user.about}</p>
        <div className="card-actions justify-end">
        <button className="btn btn-secondary">Send Request</button>
        <button className="btn btn-primary">Ignore</button>
        </div>
    </div>
    </div>
  )
}

export default UserCard;
