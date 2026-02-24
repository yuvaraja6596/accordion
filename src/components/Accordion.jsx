
import { useState } from 'react';
import {FaChevronDown, FaChevronUp } from "react-icons/fa"
import './styles.css'
function Accordion({items}){

  const [openIndex,setOpenIndex] = useState([])


  function handleIndex(index){
    // setOpenIndex(openIndex === index ? null : index)
    openIndex.includes(index) ? setOpenIndex(openIndex.filter((i) => i !== index)) : setOpenIndex([...openIndex, index])
  }
    return !items|| items.length===0 ? <h1>No Items Available</h1> : ( 
        <>        
            <div className='accordion'>
                <h1 style={{textAlign:"center"}}>Accordion</h1>
            {items.map((item,index) =>{
               
                return <div key={index} className='accordion-item'>
                    <button className='accordion-title' onClick={()=>{
                        handleIndex(index);
                    }}>
                        {item.title}
                           {openIndex.includes(index) ? <FaChevronUp className='right'/> : <FaChevronDown className='right'/>}
                        {/* {openIndex === index ? <FaChevronUp className='right'/> : <FaChevronDown className='right'/>} */}
                     </button>
                      {openIndex.includes(index) && <div className='accordion-content'>
                        {item.content}
                    </div>}
                  {/* {openIndex === index && <div className='accordion-content'>
                        {item.content}
                    </div>} */}
                </div>
            })}
            </div>
        </>
    );
}
export default Accordion; 