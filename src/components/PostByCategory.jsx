import React, { useEffect, useState } from 'react'


function PostByCategory(props) {
    let [data, setData] = useState([])
        useEffect(() => {
          fetch(`https://www.bankingkhabar.com/wp-json/wp/v2/posts?categories=${props.id}`).then(a => a.json()).then(b => setData(b))
        }, [props.id])
  return (
    <div>
      <div className="container">
        <h3 className='text-danger fw-bold text-decoration-underline'>{props.title} विशेष</h3>
        <div className="row">
        {data.slice(6,12).map(a=>(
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

export default PostByCategory
