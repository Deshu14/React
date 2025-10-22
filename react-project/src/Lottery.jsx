import {useState} from "react"
import {getTicket,sum} from "./helper"
import Ticket from "./Ticket.jsx"

export default function Lottery({n,winCondition}){
    let [ticket,setTicket]=useState(getTicket(n))
    let isWinning=winCondition(ticket)

    let buyTicket=()=>{
        setTicket(getTicket(n))
    }

    return(
        <div>
            <h1>Lottery Game</h1>
            <Ticket ticket={ticket}/>
            <button onClick={buyTicket}>Buy Ticket</button>
            <h3>{isWinning && "Congratulations"}</h3>
        </div>
    )
}


