import React from "react";

const ChatInput = ({
    question,
    setQuestion,
    sendMessage
}) => {

    return (

        <div className="chat-input">

            <input

                type="text"

                placeholder="Ask anything about your document..."

                value={question}

                onChange={(e)=>setQuestion(e.target.value)}

                onKeyDown={(e)=>{

                    if(e.key==="Enter"){

                        sendMessage();

                    }

                }}

            />

            <button onClick={sendMessage}>

                Send

            </button>

        </div>

    );

};

export default ChatInput;