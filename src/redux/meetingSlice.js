import { createSlice } from '@reduxjs/toolkit'

const savedMeetings = JSON.parse(localStorage.getItem("meetings")) || [];
export const meetingSlice = createSlice({
    name: 'meeting',
    initialState: {
        list: savedMeetings,
    },
    reducers: {
        addMeeting : (state,action) => {
            const {title, date, id, mode, time} = action.payload;
            state.list.push({
                id,
                title,  
                date,
                mode,
                time,
                important: false,
            });
            localStorage.setItem("meetings",JSON.stringify(state.list))
        },
        removeMeeting : (state,action) => {
            state.list = state.list.filter((item)=>item.id !== action.payload);
            localStorage.setItem("meetings", JSON.stringify(state.list));
        },
        toggleImportant : (state,action) => {
            const meeting = state.list.find((item)=> item.id == action.payload);
            if(meeting){
                meeting.important = !meeting.important
            }
            localStorage.setItem("meetings", JSON.stringify(state.list));
        }
    }
})

export const {addMeeting, removeMeeting, toggleImportant} = meetingSlice.actions;
export default meetingSlice.reducer;