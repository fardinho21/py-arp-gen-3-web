import { useState } from "react";
import "./HistoryOutput.css";
import ListElement from "./ListElement";

const HistoryOutput = (props) => 
{


    return(
        <div className="HistoryOutput">
            {
                props.requestHistory.length === 0 ? <p>No history</p> :
                    props.requestHistory.map((entry, index) => 
                        <ListElement contents={<div className="list-elements" id={"list-element"+index}>{entry.map((e, i) =>  
                            <p id={"element-"+i}>{e}</p>)}<br/></div>}/>
                    )
            }
        </div>
    )
}

export default HistoryOutput;