function Intro() {
  return (
    <div className="px-4 mb-5">
  <h1 className="font-bold text-3xl sm:text-4xl text-center mt-16 sm:mt-20 animate-bounce text-green-500">🗓️ Meeting Manager App – Powered by Redux</h1>
  <h1 className="font-bold text-lg sm:text-2xl text-justify mt-5 flex text-neutral-200 justify-center w-full sm:w-[800px] mx-auto leading-relaxed">
    Welcome to the Meeting Manager App, a modern and responsive web application designed to help users efficiently organize, track, and manage their meetings in one place. Built using React and Redux, this app ensures smooth state management, seamless user experience, and real-time updates.
  </h1>
  <div className="flex justify-center text-neutral-300 text-lg sm:text-2xl">
    <ul className="list-disc list-inside mt-5 space-y-2 text-center sm:text-left">
      <li>Add Meetings: Quickly schedule new meetings with relevant details.</li>
      <li>Mark Important: Highlight crucial meetings for better prioritization.</li>
      <li>Delete Meetings: Remove meetings instantly with a single click.</li>
      <li>Redux Integration: Ensures efficient and predictable state management.</li>
      <li>Firebase Support (optional): Persistent data storage for real-time sync.</li>
    </ul>
  </div>
</div>

  )
}

export default Intro;