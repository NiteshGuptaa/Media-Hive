import React from 'react'

const Button = ({value}) => {
  return (
    <div >
      <button className='m-2 px-3 py-1 bg-gray-300 rounded-lg'>{value}</button>
    </div>
  )
}

export const RoundedButton = ({value}) => {
  // return (props) =>{
    return(
      <div className="rounded-full">
         {/* <Button value = {value} /> */}
         <button className='m-2 px-3 py-1 bg-gray-300 rounded-full'>{value}</button>
      </div>
    )
    
  // }
}

export default Button
