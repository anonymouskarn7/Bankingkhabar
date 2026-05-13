import React, { useEffect, useState } from 'react'
import PostByCategory from '../components/PostByCategory'

function Home() {
   let [data, setData] = useState([])
    useEffect(() => {
      fetch("https://www.bankingkhabar.com/wp-json/wp/v2/posts").then(a => a.json()).then(b => setData(b))
    }, [])
  return (
    < >
      <div className='border border-2 border-danger p-4 container my-4 text-center'>
      {data.slice(0,2).map(a=>(
        <div key={a.id} className='py-4'>
          <h2 className='fw-bold py-3 fs-1'>{a.title.rendered}</h2>
          <img className='w-100' src={a.featured_image_src} alt='' />
         
        </div>
      ))}

      <div className="row">
        {data.slice(2,5).map(a=>(
        <div key={a.id} className='py-4 col-lg-4'>
          
          <img className='w-100' src={a.featured_image_src} alt='' />
         <p className='fw-bold py-3 '>{a.title.rendered}</p>
        </div>
      ))}
      </div>
      </div>

      <div className="container py-5">
        <div className="row">
          <div className="col-lg-6 mx-auto">
            <img className='w-100' src="https://bankingkhabar.com/wp-content/uploads/2025/03/1000-by-100-new.gif" alt="" />
          </div>
        </div>
      </div>

      <PostByCategory id="71" title="अन्तर्राष्ट्रिय बैंकिङ"/>
      <PostByCategory  id="89" title="क्यापिटल मार्केट"/>
      <PostByCategory  id="9" title="अर्थतन्त्र"/>
    </ >
  )
}



export default Home
