import React, { useEffect, useState } from 'react'
import UserChat from './UserChat'
import { useDispatch, useSelector } from 'react-redux'
import { addChat } from '../utils/chatSlice';
import store from '../utils/store';
import { generateName, rendomeTextGenerator } from '../utils/helper';

const LiveChat = () => {
    const dispatch = useDispatch();
    const chatMassages = useSelector((store) => store.chat.massages);
    const [LiveMassage, setLiveMassage] = useState("");

    useEffect(() => {
        setInterval(() => {
            //console.log("setInterval called");
            dispatch(
                addChat({
                    name: generateName(),
                    massage: rendomeTextGenerator(10),
                })
            )
        }, 4000)
    }, [])

    if (chatMassages.length == 0) {
        return;
    } else
        return (
            <div className='col-span-4  '>
                <div className='m-2 border border-black rounded-lg col-span-4 w-[400px] h-[500px] overflow-y-scroll scroll-m-0 '>
                    <div>
                        {
                            chatMassages.map((e, index) => (
                                <UserChat key={index} name={e.name} massage={e.massage} />
                            ))
                        }

                        {/* <UserChat name={"abhi"} massage={"hi form abhi"} />
                        <UserChat name={"abhi"} massage={"hi form abhi"} />
                        <UserChat name={"abhi"} massage={"hi form abhi"} />
                        <UserChat name={"abhi"} massage={"hi form abhi"} /> 
                    */}
                    </div>
                    
                </div>
                <form className='m-2 rounded-lg border border-black'
                      onSubmit={(e)=>{
                            e.preventDefault();
                            //console.log(chatMassages);
                            dispatch(
                                addChat({
                                    name : "Abhi",
                                    massage : LiveMassage,
                                })
                            )
                        }} 
                >
                        {/* my chat section */}
                        <input className='m-1 px-1 w-[300px] border border-black rounded-lg ' 
                               type='text' value={LiveMassage}
                               onChange={(e)=> {
                                setLiveMassage(e.target.value)
                               }}
                        >
                        </input>
                        <button className="m-1 p-1 px-2 border rounded-lg  bg-green-400"
                               
                        >send</button>
                </form>

            </div>
        )
}

export default LiveChat
