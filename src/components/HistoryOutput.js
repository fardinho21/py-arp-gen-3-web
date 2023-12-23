import { useState } from "react";
import "./HistoryOutput.css";

const HistoryOutput = (props) => 
{


    return 
    (
        <div className="HistoryOutput">
            <div className="history-wrapper-contents">
                {
                    props.requestHistory.length === 0 ? <p>No history</p> :
                        props.requestHistory.map((entry, index) =>
                            <>{entry.map((e, i) =>
                                <><p>{e}</p></>)}<br /></>)
                }
            </div>
        </div>
    )
}

export default HistoryOutput;