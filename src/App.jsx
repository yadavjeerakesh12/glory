import { useState, useEffect } from 'react'
import './App.css'

function App() {


  const [photo, setPhoto] = useState([])
  const [next, setNext] = useState(1)
  const generate = () => {
    fetch(`https://picsum.photos/v2/list?page=${next}&limit=30`)
      .then(res => res.json())
      .then(data => {
        setPhoto(data)
      })
  }
  useEffect(() => {
    generate()
  }, [next]);

  const privious = () => {
    if (next > 1) {
      setNext(next - 1);
    }
  };


  const Nextbtn = () => {
    setNext(next + 1);
  };


  return (
    <>
      <div className=' w-full border-2 border-b-blue-400 fixed top-0 flex items-center justify-center bg-green-400'>
        <h1 className='text-3xl font-bold  rounded-xl text-center m-2'>Image Galary </h1>
      </div>

      <div className='flex flex-wrap m-4 justify-evenly mt-20 mb-30'>
        {photo.map((item) => (
          <div key={item.id} className='border-2 border-amber-100 p-2 justify-center  text-center m-2 flex'>
            <a target='blank' href={item.url}>
              <img className='h-16 md:h-32 lg:h-50 border-2 border-be-rose-950 border-l-emerald-200 w-16 md:w-32 lg:w-50 rounded-xl'
              src={item.download_url} alt="" />
              <p className='ml-5  sm:text-wrap hover:text-cyan-400 m-0'>
                {item.author}
              </p>
            </a>
          </div>
        ))}
      </div>


      <div className='w-full border-2 border-b-blue-400 fixed bottom-0 flex items-center justify-between bg-amber-400'>
        <button
          onClick={privious}
          className='p-5 w-30 font-bold size-14 text-white m-4 rounded-xl font-serif bg-red-600 zoom-75 '
        >Prev</button>

        <h1 className='text-white'>Pages {next}</h1>
        <button
          onClick={Nextbtn}
          className='p-5 w-30 font-bold size-14 text-white m-4 rounded-xl font-serif bg-blue-600 zoom-75 '
        >Next</button>
      </div>
    </>
  )
}
export default App;
