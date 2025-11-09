import {Route,Routes} from 'react-router-dom'
import AddMeeting from './components/AddMeeting'
import ImportantMeeting from './components/ImportantMeetings'
import Navbar from './components/Navbar'
import MeetingList from './components/MeetingList'
import Intro from './components/Intro'
function App() {
  return (
    <div>
        <Navbar/>
      <Routes>
        <Route path='/addMeetings' element={<AddMeeting/>}/>
        <Route path='/meetingList' element={<MeetingList/>}/>
        <Route path='/' element={<Intro/>}/>
        <Route path='/importantMeetings' element={<ImportantMeeting/>}/>
      </Routes>
    </div>
  )
}

export default App;