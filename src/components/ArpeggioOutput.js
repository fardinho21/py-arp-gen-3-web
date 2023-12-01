import "./ArpeggioOutput.css"

const ArpeggioOutput = (props) => 
{
    return(
        <div className="ArpeggioOutput">
            <div className="output-wrapper">
                {props.arpeggio.map(e => <p>{e}</p>)}
            </div>
        </div>
    )
}

export default ArpeggioOutput;