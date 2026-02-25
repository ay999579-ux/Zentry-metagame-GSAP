import React from 'react'

const Button = ({text , arrow}) => {
  return (
    <div>
        <button className='border rounded-2xl p-2 flex items-center justify-center gap-3'>
        {text} {arrow}
        </button>
    </div>
  )
}

export default Button