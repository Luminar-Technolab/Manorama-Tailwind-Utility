import clsx from 'clsx'
import React from 'react'

function Button({isActive}) {
  return (
    <button className={clsx('px-4 py-2 rounded-lg mt-4',isActive?" bg-blue-600 text-white":" bg-gray-200 text-black")}>{isActive?"Active":"InActive"}</button>
  )
}

export default Button