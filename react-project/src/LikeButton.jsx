import {useState} from "react"

export default function LikeButton(){

    let[isLiked,setIsLiked]=useState(false)
    let[click,setClick]=useState(0)

    let toggleLike=()=>{
        console.log("toggle")
        setIsLiked(!isLiked)
        setClick(click+1)
    }

    return(
        <div>
            <p>clicks={click}</p>
            <p onClick={toggleLike}>
                {
                    isLiked ? <i className="fa-solid fa-heart"></i> : <i className="fa-regular fa-heart"></i>
                }
            </p>
        </div>
    )
}