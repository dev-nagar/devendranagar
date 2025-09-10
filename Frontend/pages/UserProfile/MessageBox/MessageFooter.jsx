import React from 'react'
import { useReducer } from 'react';

import { FaPlus } from 'react-icons/fa';
import { MdSend } from 'react-icons/md';

const MessageFooter = () => {

    const fileInputRef =useReducer(null)

const handleFileChange = (event) => {
    const files = event.target.files;
    if (files.length) {
    }
  };

  const handleIconClick = () => {
    fileInputRef.current.click();
  };



  return (
    <div> 
        <div className="stylSendingmsgCont">

    <div onClick={handleIconClick}
    className='stylgalryPlus' >
      <FaPlus color='white' size={22} />
    </div>
    <input 
        type="file" 
        ref={fileInputRef} 
        style={{ display: 'none' }} 
        multiple 
        accept="image/*" 
        onChange={handleFileChange} 
      />

    <div>
      <input className="stylsendmsgg" type="text" placeholder='Message' />
    </div>

    <div className='stylgalryPlus' >
      <MdSend color='white' size={22} />
    </div>


  </div></div>
  )
}

export default MessageFooter;