import { X } from 'lucide-react';
import {useState} from 'react'
function App (){

  const [title, setTitle] = useState('');
  const [detail, setDetail] = useState('');
  const [tasks, setTask] = useState([]);
  const submitHandler = (e) => {
    e.preventDefault()
    const copyTask = [...tasks]
    //console.log(`Title: ${title} Detail: ${detail}`)
    copyTask.push({title,detail})
    setTask(copyTask)
    setTitle('')
    setDetail('')
  }

  function deleteTask(idx) {
    const copyTask = [...tasks]
    
    copyTask.splice(idx,1)
    setTask(copyTask)
  }

  return (
    <div className="min-h-screen lg:flex bg-gray-800">
      <form input='text'
        onSubmit={(e)=>{
          submitHandler(e)
        }}
         className='flex lg:w-1/2 items-start flex-col p-4 gap-3'>
        <h1 className='text-2xl font-bold text-indigo-500'>Notee-Fy</h1><hr/>

        <input type='text'
          placeholder='Enter Task name'
          className='w-full p-2 ml-1 font-medium text-indigo-500 border-2 rounded-t-xl outline-none hover:border-green-500'
          id='task-hd'
          value={title}
          onChange={(e)=>{
            setTitle(e.target.value)
          }}/>


        <textarea placeholder='Enter Detail'
          className='w-full h-30 p-2 ml-1 font-medium text-indigo-500 border-2 rounded-b-lg outline-none hover:border-green-500'
          id='task-detail'
          value={detail}
          onChange={(e)=>{
            setDetail(e.target.value)
          }}>
        </textarea>
        <button 
          className='w-full bg-sky-500 active:scale-95 text-black font-bold text-xl px-4 py-2 rounded-xl outline-none hover:bg-sky-400'>
            Enter
        </button>
      </form>
      <div className="lg:w-1/2 p-4 lg:border-l-2">
        <h1 className='text-xl font-bold text-gray-400'>Your NoTes</h1>
        <div className="flex flex-wrap mt-2 gap-5 overflow-auto">
          {tasks.map(function(elem,idx) {
            return (<div key={idx} className="relative bg-cover w-40 h-52 p-4 rounded-md bg-[url('https://worksheets.clipart-library.com/images2/printable-note-designs/printable-note-designs-10.jpg')]">
              <button className='absolute top-2 right-3 rounded-full bg-pink-700 cursor-pointer active:scale-110'
               onClick={()=>{
                deleteTask(idx)
               }}
              >
                <X size={18} strokeWidth={2.6} color='#cccccc'/></button>
              <h3 className='m-3 leading-tight font-medium text-black'>{elem.title}</h3> 
              <p className='font-medium text-sm text-gray-700'>{elem.detail}</p>
              </div>)
          })}
                
        </div>
      </div>
    </div>
  )
}
export default App