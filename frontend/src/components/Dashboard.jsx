import React, {useEffect, useState} from 'react'
import BadgeList from './UI/BadgeList'

export default function Dashboard({token}){
  const [stats,setStats]=useState(null)
  const [badges,setBadges]=useState([])
  const [history,setHistory]=useState([])
  const headers = token ? {Authorization: `Bearer ${token}`} : {}

  useEffect(()=>{
    // fetch summary
    fetch('/api/stats/summary',{headers}).then(r=>r.ok? r.json(): null).then(d=>d && setStats(d)).catch(()=>{})
    fetch('/api/users/me/badges',{headers}).then(r=>r.ok? r.json(): []).then(d=>d && setBadges(d)).catch(()=>{})
    fetch('/api/stats/history?range=recent',{headers}).then(r=>r.ok? r.json(): []).then(d=>d && setHistory(d)).catch(()=>{})
  },[token])

  return (
    <div className='container py-6'>
      <h2 className='text-2xl mb-4'>Dashboard</h2>
      <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-6'>
        <div className='p-4 bg-white dark:bg-gray-800 rounded shadow'>
          <div className='text-sm text-gray-500'>Score moyen</div>
          <div className='text-xl font-semibold'>{stats ? stats.avg_score : '—'}</div>
        </div>
        <div className='p-4 bg-white dark:bg-gray-800 rounded shadow'>
          <div className='text-sm text-gray-500'>Sessions complétées</div>
          <div className='text-xl font-semibold'>{stats ? stats.sessions_completed : '—'}</div>
        </div>
        <div className='p-4 bg-white dark:bg-gray-800 rounded shadow'>
          <div className='text-sm text-gray-500'>Temps moyen</div>
          <div className='text-xl font-semibold'>{stats ? stats.avg_time : '—'}</div>
        </div>
      </div>

      <div className='mb-6'>
        <h3 className='text-lg mb-2'>Badges</h3>
        <BadgeList badges={badges} />
      </div>

      <div>
        <h3 className='text-lg mb-2'>Historique récent</h3>
        <div className='overflow-auto bg-white dark:bg-gray-800 rounded'>
          <table className='w-full text-left'>
            <thead>
              <tr className='text-sm text-gray-500'><th className='p-3'>Date</th><th className='p-3'>Catégorie</th><th className='p-3'>Niveau</th><th className='p-3'>Score</th></tr>
            </thead>
            <tbody>
              {history.length===0 && <tr><td className='p-3' colSpan={4}>Aucune session trouvée</td></tr>}
              {history.map((s,i)=> (
                <tr key={i} className='border-t'><td className='p-3'>{new Date(s.started_at).toLocaleString()}</td><td className='p-3'>{s.category}</td><td className='p-3'>{s.level}</td><td className='p-3'>{s.score}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
