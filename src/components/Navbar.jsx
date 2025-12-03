import { Link } from "react-router-dom";
import { useSelector } from "react-redux"
function Navbar() {
  const imp = useSelector((state)=>state.meeting.list.filter(meeting=>meeting.important));
  const impCount = imp.length;
  const meetings = useSelector((state)=>state.meeting.list)
  const count = meetings.length;
  return (
    <>
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center px-4 sm:px-10 py-4 border-b-2 border-neutral-700 gap-4 sm:gap-0">
    <Link className="font-bold text-2xl text-center text-teal-400 underline sm:text-left animate-pulse" to="/">Meeting App using Redux</Link>

    <div className="flex flex-col sm:flex-row justify-center sm:justify-end gap-4 sm:gap-10">
    <Link className="font-bold text-xl bg-white text-red-600 hover:bg-neutral-300 hover:scale-102 px-3 py-2 rounded-lg text-center" to="/addMeetings">Add Meeting</Link>
    <Link className="font-bold text-xl bg-white text-red-600 hover:bg-neutral-300 hover:scale-102 px-3 py-2 rounded-lg text-center" to="/meetingList">Meeting List - {count}
    </Link>
    <Link className="font-bold text-xl bg-white text-red-600 hover:bg-neutral-300 hover:scale-102 px-3 py-2 rounded-lg text-center" to="/importantMeetings">
    Important Meetings - {impCount}</Link>
    </div>
    </div>
    </>
  )
}

export default Navbar;