import { useSelector,useDispatch } from "react-redux"
import { removeMeeting } from "../redux/meetingSlice";
import {toggleImportant} from '../redux/meetingSlice'
import axios from 'axios';
function MeetingList() {
  const meetings = useSelector((state)=>state.meeting.list)
  const dispatch = useDispatch();
  const apiUrl = 'https://redux-meeting-app-default-rtdb.asia-southeast1.firebasedatabase.app/'
  return (
    <>
    <h1 className="font-bold text-4xl text-red-700 mt-6 text-center underline animate-pulse">Meetings with their scheduled dates...</h1>
<div className="mt-10 px-4 mb-10">
  {
    meetings.length > 0 ? 
    meetings.map((meeting,index)=>( 
      <div className="">
        <div key={index} className="w-full sm:w-[450px] items-center mx-auto mt-6 p-4 bg-neutral-800 shadow-lg hover:shadow-purple-600/20 rounded-xl flex flex-col sm:flex-row sm:justify-between gap-3">
          <div className="text-center sm:text-left w-full">
            <h1 className="font-bold text-2xl">Meeting Title : {meeting.title}</h1>
            <h1 className="font-semibold text-2xl">Meeting Date : {meeting.date}</h1>
            <h1 className="font-semibold text-2xl">Meeting Time : {meeting.time}</h1>
            <h1 className="font-semibold text-2xl">Meeting mode : {meeting.mode}</h1>
            <button disabled={meeting.important} onClick={()=>{
              dispatch(toggleImportant(meeting.id))
            }} className={meeting.important ? "text-white font-bold w-full bg-green-700  cursor-not-allowed text-lg p-2 mt-3 rounded-lg" : "text-white font-bold bg-yellow-700 cursor-pointer p-2 w-full mt-3 block hover:bg-yellow-800 rounded-lg text-lg"}>
              {meeting.important ? "Marked as important" : "Mark as Important"}
            </button>
            <div className="flex justify-between mt-3 items-center">
            <h1 className="text-xl font-bold">Delete the meeting</h1>
            <button className="cursor-pointer" onClick={()=>{
              axios.delete(`${apiUrl}meetings/${meeting.id}.json`).then(() => {
                dispatch(removeMeeting(meeting.id))
              })
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="23" height="23" fill="red" className="bi bi-trash3" viewBox="0 0 16 16">
                <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5"/>
              </svg>
            </button>
            </div>
            </div>
            </div>
            </div>
    )) :
    <h1 className="font-bold text-3xl sm:text-4xl text-center mt-40 sm:mt-60 px-4">No meetings added yet..</h1>
  }
</div>

    </>
  )
}

export default MeetingList;