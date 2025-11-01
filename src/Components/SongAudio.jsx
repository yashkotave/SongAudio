import React from 'react'

function SongAudio() {
    const data = [{
        name: 'Mahiya Ve',description: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatem ipsa repellat voluptas!',
    },
    {
        name: 'Junoon', description: 'lorem ipsum dolor sit </voluptas!>',
    }
]

const handleClickDownLoad = ()=> {alert("chal rha h ")}
  return (
    
    <div className='w-full h-screen bg-zinc-300 flex flex-col gap-10 justify-center items-center'>
        {data.map((item,index) => ( <div className='w-90 song px-3 py-2 bg-zinc-100 rounded md'>
            <h3 className='font-semibold text-xl'>{item.name}</h3>
            <p className='text-xs mt-2'>{item.description}</p>
            <button onMouseOver={handleClickDownLoad} className='px-2 py-1 bg-blue-400 text-xs font-semibold text-zinc-100 rounded mt-3'>Download Now</button>
        </div> ))}
    </div>
  )
}

export default SongAudio