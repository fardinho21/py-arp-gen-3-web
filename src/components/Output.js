import "./Output.css";
import ListElement from "./ListElement";

const Output = (props) => 
{
    return(
        <div className="Output">
            <div className="output-wrapper">
                {props.arpeggio.map(e =>  e.length > 5 ? <p>{e}</p>: null)}
            </div>
        </div>
    );
};

export default Output;