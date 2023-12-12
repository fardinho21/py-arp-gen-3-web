import "./Modal.css";
import { useState } from "react";
const Modal = (props) =>
{
    const [exitButtonDisabled, toggleExitButtonDisabled] = useState(true);
    
    var exitButtonDisabledTimeout = setTimeout(() => {toggleExitButtonDisabled(false)}, 5000)

    const onExitClick = (event) =>
    {
        // event.preventDefault()
        // event.stopPropagation()
        clearTimeout(exitButtonDisabledTimeout)
        props.onModalExitButtonClick()
    }

    return (
        <div className="Modal">
            <button disabled={exitButtonDisabled} onClick={onExitClick}>X</button>
            
            <h1>Modal Works</h1>
            <div className="advertiser-space">
                ad goes here
            </div>
        </div>
    );
}

export default Modal;