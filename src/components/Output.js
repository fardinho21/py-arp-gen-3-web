import "./Output.css";
// import ListElement from "./ListElement";
import { Component } from "react";

class Output extends Component
{
    state = {};
    constructor(props)
    {
        super(props);
        this.state.arpeggio = props.arpeggio;
        this.state.selectedPage = props.selectedPage;
    }
    render() 
    {
     return(
        <div className="Output">
            {this.state.selectedPage === "ATG" &&
                <>
                    <div className="output-wrapper">
                        {this.state.arpeggio.map(e =>  e.length > 5 ? <p>{e}</p>: null)}
                    </div>    
                </>
            }
            {this.state.selectedPage === "MTM" &&
                <>
                    <div className="melody-tab-maker">
                        <p>Melody Maker</p>
                    </div>
                </>
            }


        </div>)
    }
     
};

export default Output;