import "./ArpeggioOutput.css"

const ArpeggioOutput = (props) => 
{

    const arpeggioObject = 
    {
        0: "------------------------------------------------------------------------------------------------------------------------------------",
        1: "------------------------------------------------------------------------------------------------------------------------------------",
        2: " -----------------------------------------------------------------------------7------------------------------------------------------",
        3: "-----------------------------7---------------9-------4---7---10-----------9-----------------------------------4---------------------",
        4: "---------7---10-----------9-----------7---10-------5---------------7---10-----------------------7-------2---5-----------------------",
        5: "-5---8-----------7---10-----------8-----------------------------------------------2---5---8-------3---------------------------------",
        getString: function(stringIndex) {return this[parseInt(stringIndex)]}
    }



    // TODO: dynamic update the contents of p tags
    return(
        <div className="ArpeggioOutput">
            <div className="output-wrapper">
                <p> E : {arpeggioObject.getString(0)}</p>
                <p> A : {arpeggioObject.getString(1)}</p>
                <p> D : {arpeggioObject.getString(2)}</p>
                <p> G : {arpeggioObject.getString(3)}</p>
                <p> B : {arpeggioObject.getString(4)}</p>
                <p> e : {arpeggioObject.getString(5)}</p>
            </div>
        </div>
    )
}

export default ArpeggioOutput;