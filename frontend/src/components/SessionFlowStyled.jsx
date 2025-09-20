import React, {useEffect, useState} from 'react'
import QuestionCardStyled from './QuestionCardStyled'
import ProgressBar from './UI/ProgressBar'
import Timer from './UI/Timer'
import BadgeList from './UI/BadgeList'
import axios from 'axios'

export default function SessionFlowStyled({token, category='entreprise', level='debutant', onComplete}){
  const [session,setSession]=useState(null)
  const [questions,setQuestions]=useState([])
  const [current,setCurrent]=useState(0)
  const [selected,setSelected]=useState({})
  const [result,setResult]=useState(null)
  const [time,setTime]=useState(0)

  useEffect(()=>{ if(!token) return; axios.post('/api/quiz/sessions',{category,level},{headers:{Authorization:`Bearer ${token}`}}).then(r=>setSession(r.data)).catch(()=>{}) },[token])

  useEffect(()=>{ if(session && session.question_ids && questions.length===0){ axios.get('/api/questions').then(r=>{ const map = r.data.reduce((a,q)=>{a[q.id]=q;return a},{}) ; const qarr = session.question_ids.map(id=>map[id]).filter(Boolean); setQuestions(qarr) }) } },[session])

  if(result) return <div className='container'><h2>Score: {result.score}/10</h2></div>
  if(questions.length===0) return <div className='container'>Chargement...</div>

  const q = questions[current]
  const sel = selected[q.id]
  function handleSelect(i){ setSelected({...selected, [q.id]: i}) }
  async function handleNext(){ if(current>=questions.length-1){ const answers = questions.map(q=> ({qId: q.id, selected: selected[q.id] ?? null})); const res = await axios.post(`/api/quiz/sessions/${session.id}/submit`, {answers}, {headers: {Authorization: `Bearer ${token}`}}); setResult(res.data); if(typeof onComplete==='function'){ onComplete(res.data); } return } setCurrent(c=>c+1) }

  return (
    <div className='container'>
      <div className='flex items-center justify-between mb-4'>
        <ProgressBar value={current} max={questions.length} />
        <Timer initial={time} onTick={t=>setTime(t)} />
      </div>
      <QuestionCardStyled q={q} selectedIndex={sel} onSelect={handleSelect} />
      <div className='mt-4 flex justify-between'>
        <button onClick={()=>setCurrent(c=>Math.max(0,c-1))} className='px-3 py-2 border rounded'>Précédent</button>
        <button onClick={handleNext} className='px-3 py-2 bg-blue-600 text-white rounded'>{current===questions.length-1 ? 'Soumettre' : 'Suivant'}</button>
      </div>
      <div className='mt-6'>
        <h4 className='mb-2'>Badges</h4>
        <BadgeList badges={[{code:'novice', title:'Novice'}]} />
      </div>
    </div>
  )
}
