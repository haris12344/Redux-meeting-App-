import { useSelector } from "react-redux"
function ImportantMeetings() {
  const imp = useSelector((state)=>state.meeting.list.filter(meeting=>meeting.important));
  console.log(imp)
  return (
    <>
    <h1 className="mt-6 font-bold text-4xl text-center text-green-400 underline animate-bounce">Important Meetings.</h1>
    <div className="mt-8 px-4 mb-10">
  {
    imp.length > 0 ? 
    imp.map((im,index)=>{
      return <div key={index} className="w-full sm:w-[400px] mx-auto mt-4">
        <div className=" p-6 bg-yellow-200 rounded-lg text-black cursor-pointer shadow-lg hover:shadow-blue-600/30">
          <h1 className="font-black text-center sm:text-left text-2xl">Meeting title : {im.title}</h1>
          <h1 className="font-bold text-xl text-center sm:text-left">Meeting date : {im.date}</h1>
          <h1 className="font-bold text-xl text-center sm:text-left">Meeting time : {im.time}</h1>
          <h1 className="font-bold text-xl text-center sm:text-left">Meeting mode : {im.mode}</h1>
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