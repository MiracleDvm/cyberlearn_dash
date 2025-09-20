import React from 'react'
export default function BadgeList({badges=[]}){
  return (
    <div className="flex gap-2 flex-wrap">
      {badges.map(b=> (
        <div key={b.code} className="px-3 py-1 border rounded bg-white dark:bg-gray-700">{b.title}</div>
      ))}
    </div>
  )
}
