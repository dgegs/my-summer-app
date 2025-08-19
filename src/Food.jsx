import React from 'react'
import { useState } from 'react'

const Food = () => {
    const [food, setFood] = useState('Grape');
    const food1 = 'Orange';
    const food2 = 'Banana';

  return (
    <div>
      <ul>
        <li className='apple'>Apple</li>
        <li className='orange'>{food1}</li>
        <li className='banana'>{food2.toUpperCase()}</li>
        <li>{food}</li>
      </ul>
      <button type='button' onClick={() => setFood('Mango')}>Change Food</button>
    </div>
  )
}

export default Food
