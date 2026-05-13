import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

function Category() {
    let {cid}=useParams()
     let [data, setData] = useState([])
            useEffect(() => {
              fetch(`https://www.bankingkhabar.com/wp-json/wp/v2/posts?categories=${cid}`).then(a => a.json()).then(b => setData(b))
            }, [cid])
  return (
    <div>
      <div className="container py-3">
        <h3>सबै समाचार</h3>
        <div className="row">
        {data.map(a=>(
        <div key={a.id} className='py-4 col-lg-3'>
          
          <img className='w-100' src={a.featured_image_src} alt='' />
         <p className='fw-bold py-3 '>{a.title.rendered}</p>
        </div>
      ))}
      </div>
      </div>
    </div>
  )
}

export default Category
