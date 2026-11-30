export default function Die(props){
    return(
       <button onClick={props.onClick} className={props.isHeld? "Die-held":"Die"}>
          {props.number}
        </button>
    )
}