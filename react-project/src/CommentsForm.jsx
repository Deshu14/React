import {useState} from "react"
import {useFormik} from "formik"

const validate = values => {
    const errors = {};
    if (!values.username) {
      errors.username = 'Required';
    }
  
    return errors;
  };          

export default function CommentsForm(){

    const formik=useFormik({
        initialValues:{
            username:"",
            remarks:"",
            rating:""
        },
        validate,
        onSubmit:values=>{
            alert(JSON.stringify(values,null,2))

        }
    })

    return(
        <div>
            <h3>Give a Comment</h3>
            <form onSubmit={formik.handleSubmit}>
                <label htmlFor="username">Username</label>
                <input placeholder="username" id="username" type="text" value={formik.values.username} onChange={formik.handleChange} name="username"/>
                {formik.errors.username && <p>Username can not be empty</p>}
                <br/>
                <br/>

                <label htmlFor="remarks">Remarks</label>
                <textarea value={formik.values.remarks} id="remarks" onChange={formik.handleChange} name="remarks"></textarea>
                <br/>
                <br/>

                <label htmlFor="rating">Rating</label>
                <input placeholder="rating" id="rating" type="number" min={1} max={5} value={formik.values.rating} name="rating" onChange={formik.handleChange}/>
                <br/>
                <br/>
                <button type="submit">Submit</button>
                </form>
        </div>
    )
}