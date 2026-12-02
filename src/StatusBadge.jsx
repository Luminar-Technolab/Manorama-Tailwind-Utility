import React from 'react'
import { cn } from './lib/util'

function StatusBadge({status}) {
  return (
    <span className={cn('px-3 py-1 rounded-full text-sm font-medium',{
        "bg-green-100 text-success":status=="success",
        "bg-red-100 text-red-700":status=="failed",
        "bg-yellow-100 text-yellow-700":status=="pending"
    }) }>{status}</span>
  )
}

export default StatusBadge