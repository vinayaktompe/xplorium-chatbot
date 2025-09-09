import { useContext } from 'react';
import { assets } from '../../assets/assets'
import { Context } from '../../context/context';
import './Main.css'
// Removed unused import { useState } 

const Main = () => {

    const { prevPrompts, onSent, recentPrompt, showResult, loading, resultData, input, setInput } = useContext(Context)

    return (
        <div className='main'>
            <div className="nav">
               <img className="xplorium" src={assets.Xplorium} alt="logo" />
                <img className="xlogo" src={assets.xlogo} alt="User Icon" />
            </div>
            <div className="main-container">
           {!showResult? <>
           
                    <div className="greet">
                        <p><span>Hello, User</span></p>
                        <p>How can I help you?</p>
                    </div>
           
           </>:
            <div className='result'>
                    <div className='title'>

                        <img src={assets.user_icon} className='result-img' alt="User Icon" /> 
                        <p className='result-que'>{recentPrompt}</p>
                    </div>
                    {loading ? (
                        <div className='loading'><img className='loader' src={assets.xlogo} alt="loader" /></div>
                    ) : (
                        <div>
                            <p className="result-passage" dangerouslySetInnerHTML={{ __html: resultData }}></p>
                        </div>
                    )}
                </div>
           }
                


                    <div className="main-bottom">
                        <div className="search-bar">
                            <input
                                onChange={(e) => setInput(e.target.value)}
                                value={input}
                                type="text"
                                placeholder='Enter a prompt here'
                            />
                            <div>
                                <img onClick={() => onSent()} src={assets.send_icon} alt="Send Icon" />
                            </div>
                        </div>
                    </div>
                </div>
        
               
          
        </div>
    )
}

export default Main;
