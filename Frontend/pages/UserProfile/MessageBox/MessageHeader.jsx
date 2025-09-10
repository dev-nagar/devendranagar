import React, { useRef } from 'react'
import Image from 'next/image'
const MessageHeader = ({selectedCard}) => {



    return (
        <>

            <div className="chatheader">
                <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px" }} >

                    <div className="stylchatheaderImg">
                        <Image
                            style={{ borderRadius: "39px", objectFit: "cover" }}
                            src={selectedCard.chatBox.stylechatimg?.image}
                            height={60}
                            width={60}
                        />
                    </div> <h5 className='stylemarc'>{selectedCard.chatBox.chattContent.userInfo.name}</h5>
                </div>
            </div>

        </>
    )
}

export default MessageHeader