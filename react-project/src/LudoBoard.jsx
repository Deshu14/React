import {useState} from "react"

export default function LudoBoard(){
    let [Moves,setMoves]=useState({blue:0,red:0,green:0,yellow:0})

    let updateBlue=()=>{
        console.log(`${Moves.blue}`)
        setMoves((prevMoves)=>{
           return {...prevMoves,blue:prevMoves.blue+1}
        }
    )
}

let updateYellow=()=>{
    console.log(`${Moves.yellow}`)
    setMoves((prevMoves)=>{
       return {...prevMoves,yellow:prevMoves.yellow+1}
    }
)
}

let updateGreen=()=>{
    console.log(`${Moves.green}`)
    setMoves((prevMoves)=>{
       return {...prevMoves,green:prevMoves.green+1}
    }
)
}

let updateRed=()=>{
    console.log(`${Moves.red}`)
    setMoves((prevMoves)=>{
       return {...prevMoves,red:prevMoves.red+1}
    }
)
}

    return(
        <>
        <h1>Game begin</h1>
        <div classNmame="board">
            <p>Blue Moves={Moves.blue}</p>
            <button style={{backgroundColor:"blue"}} onClick={updateBlue}>+1</button>

            <p>Yellow Moves={Moves.yellow}</p>
            <button style={{backgroundColor:"yellow"}} onClick={updateYellow}>+1</button>

            <p>Green Moves={Moves.green}</p>
            <button style={{backgroundColor:"green"}} onClick={updateGreen}>+1</button>

            <p>Red Moves={Moves.red}</p>
            <button style={{backgroundColor:"red"}} onClick={updateRed}>+1</button>
        </div>
        </>
    )
}