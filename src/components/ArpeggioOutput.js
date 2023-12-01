import "./ArpeggioOutput.css"

const ArpeggioOutput = (props) => 
{
    return(
        <div className="ArpeggioOutput">
            <div className="output-wrapper">
                {props.arpeggio.map(e =>  e.length > 5 ? <p>{e}</p>: undefined)}
            </div>
        </div>
    )
}

export default ArpeggioOutput;