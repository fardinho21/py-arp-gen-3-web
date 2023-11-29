import { useState, useEffect } from "react"
import "./UserInput.css"

const UserInput = (props) => 
{

    // TODO add fetch workflows for submitting user request to backend service
    // TODO add backend service
    // TODO add workflows for enabling the generate button; this should happen when all select boxes have a non-empty value.

    const [generateButtonDisabled, toggleGenerateButton] = useState(true);
    const [selectedInput, setSelectedInput] = useState({note:"", scale:"",stringIndex:"", octave:""})

    useEffect(() => {
        if (selectedInput.note !== "" && 
            selectedInput.scale !== "" && 
            selectedInput.stringIndex !== "" && 
            selectedInput.octave !== "")
        {  
            toggleGenerateButton(false);
        }
    }, [selectedInput])

    const adjustSelectedStartingStringOctaveRangeOptions = () => 
    {

    }

    const onGenerate = (event) =>
    {
        event.stopPropagation()
        event.preventDefault()
        console.log(document.getElementById("note").value)
        console.log(document.getElementById("scale").value)
        console.log(document.getElementById("string").value)
        console.log(document.getElementById("octave").value)
    }

    const onSelectString = (event) => 
    {

    }

    return(
        <div className="UserInput">
            <label for="note">Root Note: </label>
            <select id="note" name="note">
                <option value="" selected={true}>---</option>
                <option value="C">(C,B#)</option>
                <option value="C#">(C#,Db)</option>
                <option value="D">(D)</option>
                <option value="D#">(D#,Eb)</option>
                <option value="E">(E)</option>
                <option value="F">(F,E#)</option>
                <option value="F#">(F#,Gb)</option>
                <option value="G">(G)</option>
                <option value="G#">(G#,Ab)</option>
                <option value="A">(A)</option>
                <option value="A#">(A#,Bb)</option>
                <option value="B">(B,Cb)</option>
            </select>

            <label for="scale">Scale: </label>
            <select id="scale" name="scale">
                <option value="" selected={true}>---</option>
                <option value="ion">Ionian</option>
                <option value="dor">Dorian</option>
                <option value="phr">Phrygian</option>
                <option value="lyd">Lydian</option>
                <option value="myx">Mixolydian</option>
                <option value="aeo">Aeolian</option>
                <option value="loc">Locrian</option>
                <option value="mel">Melodic Minor</option>
                <option value="har">Harmonic Minor</option>
                <option value="aug">Augmented</option>
                <option value="alt">Altered</option>
                <option value="wht">Whole Tone</option>
                <option value="dim">Diminished</option>                
            </select>

            <label for="starting-string">Starting String: </label>
            <select id="string" name="starting-string">
                <option value="" selected={true}>---</option>
                <option value="0">E(0)</option>
                <option value="1">A(1)</option>
                <option value="2">D(2)</option>
                <option value="3">G(3)</option>
                <option value="4">B(4)</option>
                <option value="5">e(5)</option>
            </select>

            <label for="starting-octave">Starting Octave: </label>
            <select id="octave" name="starting-octave">
                <option value="" selected={true}>---</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
            </select>

            <button disabled={generateButtonDisabled} onClick={onGenerate}>Generate!</button>
        </div>
    )
}

export default UserInput;