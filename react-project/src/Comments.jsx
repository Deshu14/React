import {useState} from "react"
import "./comments.css"
import CommentsForm from './CommentsForm'

export default function Comments(){

    let [comments, setComments] = useState([
        { username: "Devanshu", remarks: "Na", rating: 5 }
    ]);

    let addNewComment=(comment)=>{
        console.log(comment)
        setComments((currComment)=>{
           return [...currComment,comment]
        })
    }

    return(
        <>
        <div>
            <h3>All Comments</h3>

            {comments.map((comments,idx)=>{
                return (
                 <div className="comment" key={idx}>

                 <span>{comments.remarks}</span>
                 &nbsp;
                 <span>{comments.rating}</span>
                 <p>{comments.username}</p>

             </div>
                )
            })}

        </div>

        <hr></hr>

        <CommentsForm addNewComment={addNewComment}/>
        </>
    )
}

