import React from 'react'
export default function ProgressBar({value=0, max=10}){
  const pct = Math.round((value/max)*100)
  return (
    <div className="w-full bg-gray-200 rounded h-3 overflow-hidden">
      <div className="h-3 bg-blue-600" style={{width: `${pct}%`}} />
    </div>
  )
}
