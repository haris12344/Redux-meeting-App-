// import { useState } from 'react';
// import {useDispatch} from 'react-redux'
// import axios from 'axios'
// import { addMeeting } from '../redux/meetingSlice';
// function AddMeeting() {
//   let apiUrl = 'https://redux-meeting-app-default-rtdb.asia-southeast1.firebasedatabase.app/'
//   const dispatch = useDispatch();
//   let [title,setTitle] = useState('');
//   let [date,setDate] = useState('');
//   let [mode,setMode] = useState('');
//   let [time,setTime] = useState('');
//   function handleAddMeeting(){
//     if(title != ''){
//       axios.post(`${apiUrl}meetings.json`,{
//         meetingTitle : title,
//         meetingDate : date,
//         meetingMode : mode,
//         meetingTime : time,
//       }).then((res)=>{
//         const firebaseId = res.data.name;
//         dispatch(addMeeting({ title, date, mode, time, id: firebaseId}));
//       })
//       setTitle('');
//       setDate('');
//       setMode('');
//       setTime('');
//     }
//     else{
//       alert("Cannot be empty!!!")
//     }
//   }
//   return (
//   <div className="px-4 mb-10">
//   <h1 className="font-bold text-4xl text-center mt-8">This app manages meetings using Redux, allowing users to add, view, and mark meetings as important.</h1>
//   <div className="w-full sm:w-[500px] mx-auto sm:flex-row gap-2 justify-center mt-15 p-6 bg-neutral-400 rounded-xl">
//     <h1 className='font-bold text-2xl text-center text-black underline'>Fill the details</h1>
//     <input value={title} onChange={(e) => setTitle(e.currentTarget.value)} type="text" className="bg-neutral-900 w-full sm:w-[450px] rounded-lg p-3 border-neutral-600 focus:outline-none font-bold text-xl mt-4"
//     placeholder="Enter the meeting title."/>
//     <input value={date} onChange={(e) => setDate(e.currentTarget.value)} type="date" className="w-full bg-neutral-900 sm:w-[450px] rounded-lg p-3 mt-3 border-neutral-600 focus:outline-none font-bold text-xl" required/>
//     <input value={time} onChange={(e) => setTime(e.currentTarget.value)} type="time" className="w-full bg-neutral-900 sm:w-[450px] rounded-lg p-3 mt-3 border-neutral-600 focus:outline-none font-bold text-xl" required/>
//   <div className='flex items-center gap-4 mt-4 p-1'>
//   <label for="mode" className='text-black font-bold text-lg ml-1'>Meeting Mode : </label>
//   <select onChange={(e)=> {
//     setMode(e.currentTarget.value)
//   }} className='bg-neutral-900 text-white px-4 py-2 rounded-lg'>
//   <option value="">Select Mode</option>
//   <option value="Online">Online</option>
//   <option value="Offline">Offline</option>
//   <option value="Hybrid">Hybrid</option>
//   </select>
//   </div>
//     <div className="w-[150px] mx-auto">
//     <button onClick={handleAddMeeting} className="bg-blue-600 hover:bg-blue-700 mt-4 hover:cursor-pointer text-white font-bold text-md px-4 py-3 rounded-lg w-full">
//       Add Meeting</button>
//   </div>
//   </div>
// </div>

//   )
// }

// export default AddMeeting;


import { useState } from 'react';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { addMeeting } from '../redux/meetingSlice';

function AddMeeting() {
  const apiUrl = 'https://redux-meeting-app-default-rtdb.asia-southeast1.firebasedatabase.app/';
  const dispatch = useDispatch();

  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [mode, setMode] = useState('');
  const [time, setTime] = useState('');

  function handleAddMeeting() {
    if (title !== '') {
      axios.post(`${apiUrl}meetings.json`, {
        meetingTitle: title,
        meetingDate: date,
        meetingMode: mode,
        meetingTime: time,
      }).then((res) => {
        const firebaseId = res.data.name;
        dispatch(addMeeting({ title, date, mode, time, id: firebaseId }));

        // Reset form **after POST succeeds**
        setTitle('');
        setDate('');
        setMode('');
        setTime('');
      }).catch((err) => {
        console.error("Error adding meeting:", err);
        alert("Failed to add meeting. Check console for details.");
      });
    } else {
      alert("Title cannot be empty!");
    }
  }

  return (
    <div className="px-4 mb-10">
      <h1 className="font-bold text-4xl text-center mt-8">
        This app manages meetings using Redux, allowing users to add, view, and mark meetings as important.
      </h1>

      <div className="w-full sm:w-[500px] mx-auto sm:flex-row gap-2 justify-center mt-15 p-6 bg-neutral-400 rounded-xl">
        <h1 className='font-bold text-2xl text-center text-black underline'>Fill the details</h1>

        <input
          value={title}
          onChange={(e) => setTitle(e.currentTarget.value)}
          type="text"
          className="bg-neutral-900 w-full sm:w-[450px] rounded-lg p-3 border-neutral-600 focus:outline-none font-bold text-xl mt-4"
          placeholder="Enter the meeting title."
        />
        <input
          value={date}
          onChange={(e) => setDate(e.currentTarget.value)}
          type="date"
          className="w-full bg-neutral-900 sm:w-[450px] rounded-lg p-3 mt-3 border-neutral-600 focus:outline-none font-bold text-xl"
          required
        />
        <input
          value={time}
          onChange={(e) => setTime(e.currentTarget.value)}
          type="time"
          className="w-full bg-neutral-900 sm:w-[450px] rounded-lg p-3 mt-3 border-neutral-600 focus:outline-none font-bold text-xl"
          required
        />

        <div className='flex items-center gap-4 mt-4 p-1'>
          <label htmlFor="mode" className='text-black font-bold text-lg ml-1'>Meeting Mode :</label>
          <select
            value={mode}
            onChange={(e) => setMode(e.currentTarget.value)}
            className='bg-neutral-900 text-white px-4 py-2 rounded-lg'
          >
            <option value="">Select Mode</option>
            <option value="Online">Online</option>
            <option value="Offline">Offline</option>
            <option value="Hybrid">Hybrid</option>
          </select>
        </div>

        <div className="w-[150px] mx-auto">
          <button
            onClick={handleAddMeeting}
            className="bg-blue-600 hover:bg-blue-700 mt-4 hover:cursor-pointer text-white font-bold text-md px-4 py-3 rounded-lg w-full"
          >
            Add Meeting
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddMeeting;
