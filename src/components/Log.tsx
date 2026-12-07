import { type ArchivedLift } from '../data/UserData.tsx'
import { workouts } from '../data/workouts.ts'

export default function Log({title, content, record}: {title: string, content: string, record: ArchivedLift}) {
  //record should hold the lifts name, users 5rm as of the date of record creation
  //also make it a record of Records that has all the lifts of a given workout day?
  //
  //
  //  CURRENT RECORD IS NOT WHAT WE ARE EXPECTING FIX THIS FIRST
  //  RECORD SHOULD HAVE lift date [day1] week [w1] etc... DURATION need to add this all in when saving record
  console.log(record)
  return (
    <div className="animate-fade-in snap-center w-dvw flex basis-full grow-0 shrink-0 flex-col items-center justify-center p-2 bg-olive-50" >
      <h2 className="text-2xl font-bold text-center mb-4 text-slate-800">
        {title || "Logbook"}
      </h2>
      <div className="bg-white p-6 rounded-lg shadow-lg border border-slate-200 max-w-lg w-full">
        <p className="text-slate-600 mb-4">{content || "Enter your name"}</p>
        {Object.entries(record).map(([id, entry]) => {
          return (
            <div key={id} className='my-4 outline rounded p-2'> 
              <h2 className='font-bold text-xl'>{id}</h2>
              <h3 className="font-semibold text-lg">{entry.day} - {entry.week}</h3>
              <div className='flex flex-col' >
                {Object.entries(entry?.liftDataByID || []).map(([id, data]) => {
                  return (
                    <div className='bg-indigo-50 m-2 p-2 rounded'>
                      <h4 className='font-semibold'>{workouts.find(v => v.id === Number(id))?.name}</h4>
                      <ol>{data.goalReps.map((r,i) => (
                        <>
                        <li>goal: {r} reps @ {data.goalWeight[i]}lbs | progress: {data.progressReps[i] || '/'} reps @ {data.progressWeight[i] || '/'}lbs </li>
                        </>
                      ))}</ol>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })
        }
      </div>
    </div>
  )
}
