function print(){
    console.log("hello")
}

function over(){
    console.log("bye")
}

export default function Button(){
    return (
        <>
        <button onClick={over}>click</button>
        <p onMouseOver={printBye}>Rohit Sharma (born 30 April 1987) is an Indian international cricketer
             and the captain of Indian cricket team in Test and ODI formats.
              He is widely regarded as one of the greatest ODI opening batters 
              of all time.</p>
        </>
    )
}