function handle(event){
    event.preventDefault()
    console.log("submit")
}

export default function Form(){
    return (
        <>
        <form>
            <input placeholder="enter"/>
            <button onClick={handle}>Submit</button>
        </form>
        </>
    )
}