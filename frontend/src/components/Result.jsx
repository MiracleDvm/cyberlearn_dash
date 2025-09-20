import React from 'react'

export default function Result({result}){
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow space-y-3">
      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">Score: {result.score}/10</h2>
      <div className="space-y-2">
        {result.graded.map((g,i)=>(
          <div key={i} className="p-3 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-800 dark:text-gray-200">
            <div><strong>Question</strong>: {g.qId}</div>
            <div>Réponse choisie: {g.selected}</div>
            <div>Correct: {String(g.isCorrect)}</div>
            <div className="mt-2"><em>Explication:</em> {g.explanation}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
