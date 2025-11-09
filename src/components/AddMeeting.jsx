import { useState } from 'react';
import {useDispatch} from 'react-redux'
import axios from 'axios'
import { addMeeting } from '../redux/meetingSlice';
function AddMeeting() {
  let apiUrl = 'https://redux-meeting-app-default-rtdb.asia-southeast1.firebasedatabase.app/'
  const dispatch = useDispatch();
  let [title,setTitle] = useState('')
  let [date,setDate] = useState('')
  function handleAddMeeting(){
    if(title !== ''){
      axios.post(`${apiUrl}meetings.json`,{
        meetingTitle : title,
        meetingDate : date,
      }).then((res)=>{
        const firebaseId = res.data.name;
        dispatch(addMeeting({ title,date,id: firebaseId}));
      })
      setTitle('')
      setDate('')
    }
    else{
      alert("Cannot be empty!!!")
    }
  }
  return (
  <div className="px-4">
  <h1 className="font-bold text-xl text-center mt-4">This app manages meetings using Redux, allowing users to add, view, and mark meetings as important.</h1>
  <div className="w-full sm:w-[500px] mx-auto flex flex-col sm:flex-row gap-2 justify-center mt-6">
    <input value={title} onChange={(e) => setTitle(e.currentTarget.value)} type="text" className="border w-full sm:w-[400px] rounded-lg px-4 py-2 border-neutral-600 focus:outline-none focus:border-green-500 focus:ring-1 font-bold text-lg"
    placeholder="Enter the meeting title."/>
    <input value={date} onChange={(e) => setDate(e.currentTarget.value)} type="date" className="border w-full sm:w-auto rounded-lg border-neutral-600 focus:outline-none focus:border-green-500 focus:ring-1 font-bold text-lg" required/>
  </div>

  <div className="w-[150px] mx-auto">
    <button onClick={handleAddMeeting} className="bg-blue-600 mt-4 text-white font-bold text-md px-4 py-2 rounded-lg w-full">
      Add Meeting</button>
  </div>
</div>

  )
}

export default AddMeeting;