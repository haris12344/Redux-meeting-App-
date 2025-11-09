import { useSelector } from "react-redux"
function ImportantMeetings() {
  const imp = useSelector((state)=>state.meeting.list.filter(meeting=>meeting.important));
  console.log(imp)
  return (
    <>
    <h1 className="mt-4 font-bold text-2xl text-center text-neutral-300">Important Meetings.</h1>
    <div className="mt-6 px-4">
  {
    imp.length > 0 ? 
    imp.map((im,index)=>{
      return <div key={index} className="w-full sm:w-[600px] mx-auto mt-4">
        <div className="border-2 border-neutral-400 px-4 py-2 rounded-lg">
          <h1 className="font-semibold text-lg text-center sm:text-left">Meeting title : {im.title}</h1>
          <h1 className="font-bold text-md text-center sm:text-left">Meeting date : {im.date}</h1>
          {/* <h1>{im.id}</h1> */}
        </div>
      </div>
    }) :
    <h1 className="font-bold text-3xl sm:text-4xl mt-40 sm:mt-60 text-center px-4">No important meetings scheduled yet.</h1>
  }
    </div>
    </>
  )
}

export default ImportantMeetings;