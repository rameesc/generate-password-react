import React, { useEffect, useState } from "react"
import { useGeneratePassword } from "./hooks/use-generate-password"


function App() {
 
  // const [password,setpassword]=useState(';;;;;255HIKSJWKS')
  const [passwordLength,setpasswordLength]=useState(6)
  const [copy,setcopy]=useState(false)
  const [checkboxData,setcheckboxData]=useState([
    {title:"Include Uppercase Latters", state:false},
    {title:"Include Lowercase Latters", state:false},
    {title:"Include Number", state:false},
    {title:"Include Symbols", state:false},
  ])

  const {password,errorMessage,generatePassword}=useGeneratePassword()

  
   
  const passwordLengthHandler=(e:React.ChangeEvent<HTMLInputElement>)=>{
     console.log(e)
    setpasswordLength(Number(e.target.value))

  }

  const checkboxDataHandler=(i:number)=>{
    const updatedCheckboxdata=[...checkboxData]
    checkboxData[i].state=!checkboxData[i].state

    setcheckboxData(updatedCheckboxdata)

  }
  const generatePasswordHandle=()=>{
    generatePassword(checkboxData,passwordLength)
  }

  const copyHandler=()=>{
      if(!password) return

      navigator.clipboard.writeText(password)
      setcopy(true)

    setTimeout(()=>{
      setcopy(false)
    },1000)
  }
  return (
   <div className="container">
      <div className="sub-container">
        {errorMessage &&(
          <div>
            <p style={{color:"red"}}>{errorMessage}</p>
          </div>
        )}
        {password  &&(
           <div className="password-copy-btn">
           <p>{password}</p>
           <button onClick={copyHandler} id="copy">{copy ?"copied":"copy"}</button>
         </div>)
         }
         <div className="character-range">
           <p>Character Length</p>
           <input 
            type="range" 
            name="" 
            id="" 
            min={0}
            max={20}
             value={passwordLength}
            onChange={passwordLengthHandler}
            />
            <div className="character-lgth">
              <span>{passwordLength}</span>
              <span>20</span>
            </div>
         </div>

         <div className="checkbox-container">
          {checkboxData?.map((d,i)=>(
             <div key={i} className="checkbox-items">
               <input 
                type="checkbox" 
                name="uppercase" 
                id="" 
                defaultChecked={d.state}
                onChange={()=>checkboxDataHandler(i)}
                />
                <label htmlFor="">{d.title}</label>
             </div>

          ))}
            
             
         </div>
         <div className="container-btn">
           <div className="password-status">
             <span>Strength</span>
             <span>Medium</span>
           </div>
            <button onClick={generatePasswordHandle}>GENERATE PASSWORD</button>
         </div>
      </div>
   </div>
  )
}

export default App
