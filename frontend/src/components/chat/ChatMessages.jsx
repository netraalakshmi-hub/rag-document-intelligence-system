import React, { useEffect, useRef } from "react";

const ChatMessages = ({ messages, loading }) => {

    const bottomRef = useRef(null);

    useEffect(() => {

        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });

    }, [messages, loading]);

    return (

        <div className="chat-box">

            {

                messages.map((msg,index)=>(

                    <div
                        key={index}
                        className={
                            msg.sender==="user"
                            ? "user-message"
                            : "bot-message"
                        }
                    >

                        {msg.text}

                    </div>

                ))

            }

            {

                loading &&

                <div className="bot-message">

                    🤖 Thinking...

                </div>

            }

            <div ref={bottomRef}></div>

        </div>

    );

};

export default ChatMessages;