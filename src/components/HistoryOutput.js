import { useState } from "react";
import "./HistoryOutput.css";

const HistoryOutput = (props) => 
{


    return(
        <div className="HistoryOutput">
            {
                props.requestHistory.length === 0 ? <p>No history</p> :
                    props.requestHistory.map((entry, index) =>
                        <>{entry.map((e, i) =>
                            <><p>{e}</p></>)}<br /></>)
            }
        </div>
    )
}

export default HistoryOutput;