import { useState } from "react"

type CheckboxData={
    state:boolean,
    title:string
}
// {title:"Include Uppercase Latters", state:false},
//     {title:"Include Lowercase Latters", state:false},
//     {title:"Include Number", state:false},
//     {title:"Include Symbols", state:false},
export const useGeneratePassword=()=>{

    const [password,setpassword]=useState("")
    const [errorMessage ,seterrormessage]=useState("")

    const generatePassword=(checkboxData:CheckboxData[] , length:number)=>{

        let charset:string="";
        let generatePassword:string="";

        const selectedOption=checkboxData.filter((check)=>check.state)

        if(selectedOption.length === 0){
            seterrormessage("atleast selecte one character")
            setpassword("")
            return
        }
        if(length < 6){
            seterrormessage("atleast selecte 6 character")
            setpassword("")
            return

        }

        selectedOption.forEach((option)=>{

            switch(option.title){
                case "Include Uppercase Latters":
                    charset +="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
                    break;
                case "Include Lowercase Latters":
                    charset+="abcdefghijklmnopqrstuvwxyz"
                    break;
                case "Include Number":
                    charset+="0123456789"
                    break;
                case "Include Symbols":
                    charset+="*-+//><)(&%#@!"
                    break;

            }
        })
        
        for(let i=0; i< length ;i++){

            const randomIndex= Math.floor(Math.random() * charset.length)
            generatePassword+=charset[randomIndex]

        }

       setpassword(generatePassword) 


    }

    return {password , errorMessage ,generatePassword}
}