import React, { useState } from 'react'
import { X } from 'lucide-react';

const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])
  const submitHandler = (e) => {
    e.preventDefault()
    const copyTask = [...task];
    copyTask.push({ title, details })
    setTask(copyTask)
    setTitle('')
    setDetails('')
  }
  const deleteNote = (idx) => {
    const copyTask = [...task];
    
    copyTask.splice(idx,1)

    setTask(copyTask)
  }
  return (
    <div className='h-screen lg:flex bg-black text-white '>
      <form onSubmit={(e) => {
        submitHandler(e)
      }} className='flex w-1/2 lg:w-1/2 flex-col gap-4  p-10 items-start'>
        <h1 className='text-4xl font-bold border-b-1 border-pink-500'>Make Notes</h1>
        <input
          type="text"
          placeholder='Enter Notes Heading'
          className='px-5 py-2 w-full font-medium border-2 outline-none rounded '
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
        />
        <textarea
          type="text"
          className='px-5 h-32 w-full font-medium flex items-start flex-row py-2 outline-none border-2 rounded'
          placeholder='Write details here'
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
        />
        <button
          className='bg-white active:scale-95 font-medium outline-none w-full text-black px-5 py-2 rounded '
        >Add Notes</button>
      </form>
      <div className=' lg:border-l-2 lg:w-1/2 flex-wrap p-10'>
        <h1 className='text-4xl font-bold '>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-y-auto pr-2'>
          {task.map(function (elem, idx) {
            return <div key={idx} className=" flex overflow-auto justify-between flex-col items-start relative h-52 w-45 rounded-xl text-black bg-cover  px-4 pt-9 pb-4 bg-[url('https://i.pinimg.com/1200x/c3/9e/65/c39e65e715d9e0f772e663ecae31d430.jpg')]">
              <div>
                <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
                <p className='mt-4 leading-tight font-medium text-gray-500'>{elem.details}</p>
              </div>
              <button onClick={()=>{
                deleteNote(idx)
              }} className='w-full cursor-pointer active:scale-95 bg-red-600 py-1 text-xs rounded font-bold text-white'>Delete</button>
            </div>
          })}
        </div>
      </div>
    </div >
  )
}

export default App
