import React from 'react'
import Button from './Button'
import StatusBadge from './StatusBadge'

function ProfileCard({user}) {
    const {name,role,isActive,status} =user
  return (
    <div className='shadow-card rounded-lg p-4 dark:bg-white'>
        <h2 className='text-xl font-bold text-gray-800 '>{name}</h2>
        <p className='text-gray-500 mt-2 '>{role}</p>
        <div className='flex items-center justify-between'>
            <Button isActive={isActive}/>
            <StatusBadge status={status} />
        </div>
    </div>
  )
}

export default ProfileCard