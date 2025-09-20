import React from 'react'

export default function QuestionCard({ q, selectedIndex, onSelect }){
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-4 transition-colors">
      <div className="text-lg font-medium mb-3 text-gray-900 dark:text-gray-100">{q.text}</div>
      <div className="grid gap-2">
        {q.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => onSelect(i)}
            className={`px-3 py-2 rounded-xl text-left transition-colors border 
              ${selectedIndex===i
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900 text-blue-800 dark:text-blue-100'
                : 'border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200'}`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}
