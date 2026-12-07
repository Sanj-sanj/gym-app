import Log from "./Log";
import { userContext, type Months, type Year } from "../data/UserData";
import { addMonths, format, subMonths } from "date-fns";
import { useState } from "react";

export default function LogBook() {
  const { archive, userSession, lastYearAttempt, lastMonthAttempt, lastDayAttempt, lastWeekAttempt } = userContext.get();
  const [currentDate, setCurrentDate] = useState(new Date())   
  const formattedMonth = format(currentDate, 'MMMM') as Months
  const formattedYear = format(currentDate, 'yyyy') as Year
  const monthAbrev = formattedMonth.slice(0,3) as Months
 
  if(!archive) return 
  console.log(archive)
  return (
    <div>
      <div className="flex justify-center items-center mb-2 space-x-2">
          <button onClick={() => setCurrentDate(subMonths(currentDate, 1))} className="p-2 outline hover:outline-indigo-600 hover:bg-indigo-300 outline-indigo-400 bg-indigo-200 rounded">Prev</button>
          <button onClick={() => setCurrentDate(new Date())} className="min-w-[14ch]">
            {formattedMonth} {formattedYear}
          </button>
          <button onClick={() => setCurrentDate(addMonths(currentDate, 1))} className="p-2 outline hover:outline-indigo-600 hover:bg-indigo-300 outline-indigo-400 bg-indigo-200 rounded">Next</button>
      </div>
      <div className="flex w-dvw snap-x snap-mandatory gap-8 overflow-scroll justify-start p-8">
      {archive ? 
        Object.entries(archive[formattedYear][monthAbrev]).map(([program, entry]) => 
           <Log title={program} content='lo' record={entry}/>
        ) :
        <div> You have not recorded any lifts yet.</div>
      }
      </div>
    </div>
  )
} 
