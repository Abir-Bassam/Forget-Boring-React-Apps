import React from 'react'

const Aside = (props) => {
  return (
    <div className='rowside'>
        <div className='colside1'>
        <img src="/Screenshot (537).png" alt="profile" />
        <h1>Build stores for others</h1>
            <h6>Join a global community of developers creating powerful ecommerce solutions.</h6>
            <button className='botside'>built the future of open source</button>
        </div>
        <div className='colside1'>
        <img src="/Screenshot (537).png" alt="profile" />
        <h1>Add new features</h1>
            <h6>Level up your WooCommerce store with hundreds of trusted extensions and themes.</h6>
            <button className='botside'>Customize my store</button>
        </div>
    </div>
  )
}

export default Aside