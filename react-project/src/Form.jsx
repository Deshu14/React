import {useState} from "react"

export default function Form(){
    let [formData,setFormData]=useState({
        fullName:"",
        username:"",
        password:""
    })

    /*
    let handleFullName=(event)=>{
        console.log(event.target.value)
            setFullName(event.target.value)
    }

    let handleUsername=(event)=>{
        console.log(event.target.value)
            setUsername(event.target.value)
    }
            */

    let handleChange=(event)=>{
        let fieldName=event.target.name
        let newValue=event.target.value

            setFormData((currData)=>{
                return {...currData,[fieldName]:newValue}
            })  
    }

    let handleSubmit=(event)=>{
        event.preventDefault()
        console.log(formData)
        setFormData({
            fullName:"",
           username:"",
           password:""
        })
    }

    return(
        <form onSubmit={handleSubmit}>
            <label htmlFor="username">Full Name</label>
            <input placeholder="enter" id="username" type="text" value={formData.fullName} onChange={handleChange} name="fullName"></input>

            <br></br>
            <br></br>

            <label htmlFor="username">Username</label>
            <input placeholder="enter" id="username" type="text" value={formData.username} onChange={handleChange} name="username"></input>

            <br></br>
            <br></br>

            <label htmlFor="password">Password</label>
            <input placeholder="enter" id="password" type="password" value={formData.password} onChange={handleChange} name="password"></input>
            <button>Submit</button>
        </form>
    )
}