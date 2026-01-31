import React, { useState } from 'react'
import "./App.css"
const App = () => {
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [task, setTask] = useState([]);
  const submitHandler = (e) => {
    e.preventDefault();
    // console.log({title},{detail});
    const copyTask = [...task];
    copyTask.push({ title, detail });
    setTask(copyTask);
    console.log(copyTask);
    setTitle("")
    setDetail("")
  }
const deletenode=(index)=>{
  const copyTask=[...task];
  copyTask.splice(index,1);
  setTask(copyTask);
}
  // const changeTitle = (e) => {
  //  (e);
  // }

  // const changeDetail = (e) => {
  //   (e);
  // }
  return (
    <div className='lg:flex '>
      <form action="" className='m-10 w-3/5 sm:w-full md:w-full lg:w-2/3 ' onSubmit={(e) => { submitHandler(e); }}>
        <h1 className='font-bold text-2xl mb-7'>Add Notes</h1>
        <input type="text" onChange={(e) => { setTitle(e.target.value); }} value={title} placeholder='Enter Notes Heading'
          className=' border-2 rounded-xl px-4 py-4  w-full ' />
        <br />
        <br />
        <textarea type="text" onChange={(e) => { setDetail(e.target.value); }} value={detail} rows={4} placeholder='Enter Details' className='border-2  w-full rounded-xl px-4 py-4 ' />
        <br />
        <br />
        <button type="submit" className='bg-white font-bold text-l w-full text-black border-2 rounded-xl px-4 py-2'>Add Note</button>
      </form>
      <div className='font-bold lg:w-2/5 text-2xl mt-7  ' >
        Your Notes

        <div className='container  mt-7 gap-9 flex flex-wrap overflow-y-auto h-80vh'>
          {task.map((taskItem,index) => {
            return (
              <div className='box relative w-55 h-55  p-4 text-black wrap-break-word overflow-x-hidden  overflow-y-auto bg-white rounded-xl'>
                <div className='font-bold text-l'>
                  {taskItem.title}
                </div>
                <div className='font-light text-md'>
                  {taskItem.detail}
                </div>
                <div onClick={(index)=>{deletenode(index)}} className="hover:cursor-pointer bg-red-500 text-white p-2 w-46 flex justify-center items-center text-sm  rounded-lg mt-4 absolute bottom-2 mb-0">Delete</div>
              </div>
            );
          })}
          
        </div>
        
      </div>
    </div>
  )
}
export default App