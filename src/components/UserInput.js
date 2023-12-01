import { BackendService } from "../services/BackendService";
import { useState, useEffect } from "react"
import "./UserInput.css"



const UserInput = (props) => 
{
    const [generateButtonDisabled, toggleGenerateButton] = useState(true);
    const [selectedInput, setSelectedInput] = useState({note:"---", scale:"---",stringIndex:"---", octave:"---", fretOrNote: "---"})

    useEffect(() => {
        if (selectedInput.note !== "---" && 
            selectedInput.scale !== "---" && 
            selectedInput.stringIndex !== "---" && 
            selectedInput.octave !== "---" &&
            selectedInput.fretOrNote !== "---")
        {  
            toggleGenerateButton(false);
        }
    }, [selectedInput])

    // TODO send a request to backend to process request.
    const onGenerate = (event) =>
    {
        event.stopPropagation()
        event.preventDefault()
 
        var userInputObject = 
        {
            note: document.getElementById("note").value,
            scale: document.getElementById("scale").value,
            startingString: document.getElementById("starting-string").value,
            startingOctave: document.getElementById("starting-octave").value,
            fretOrNote: document.getElementById("fret-note").value
        }
        console.log(userInputObject)
        BackendService.submitUserInput(userInputObject)
        .then(response => 
        {
            response.json()
            .then(result =>
            {
                console.log(result)
            })
        })
    }

    const onSelect = (event) => 
    {
        console.log(event.target)
        switch (event.target.id) {
            case "note":
                setSelectedInput({...selectedInput, note: event.target.value})
                break;
            case "scale":
                setSelectedInput({...selectedInput, scale: event.target.value})
                break;
            case "starting-string":
                setSelectedInput({...selectedInput, octave: "---", stringIndex: event.target.value})
                toggleGenerateButton(true);
                break;
            case "starting-octave":
                setSelectedInput({...selectedInput, octave: event.target.value})
                break;
            case "fret-note":
                setSelectedInput({...selectedInput, fretOrNote: event.target.value});
                break;
            default:
                break;
        }
    }

    return(
        <div className="UserInput">
            <label for="note">Root Note: </label>
            <select value={selectedInput.note} onChange={onSelect} id="note" name="note">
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
            <select value={selectedInput.scale} onChange={onSelect} id="scale" name="scale">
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
            <select value={selectedInput.stringIndex} onChange={onSelect} id="starting-string" name="starting-string">
                <option value="" selected={true}>---</option>
                <option value="0">E(0)</option>
                <option value="1">A(1)</option>
                <option value="2">D(2)</option>
                <option value="3">G(3)</option>
                <option value="4">B(4)</option>
                <option value="5">e(5)</option>
            </select>

            <label for="starting-octave">Starting Octave: </label>
            <select value={selectedInput.octave} onChange={onSelect} id="starting-octave" name="starting-octave">
                { ( selectedInput.stringIndex === "0" || 
                    selectedInput.stringIndex === "1" ) &&
                    <>
                        <option value="---" selected={true}>---</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                    </>

                }

                { ( selectedInput.stringIndex === "2" || 
                    selectedInput.stringIndex === "3" || 
                    selectedInput.stringIndex === "4" ||
                    selectedInput.stringIndex === "5" ) &&
                    <>
                        <option value="---" selected={true}>---</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </>
                }

                { selectedInput.stringIndex === "---" &&
                    <option value="---" selected={true}>---</option>
                }

            </select>

            <label for="fret-note">Fret or Note: </label>
            <select value={selectedInput.fretOrNote} onChange={onSelect} id="fret-note" name="fret-note">
                <option value="---" selected={true}>---</option>
                <option value="number">Fret</option>
                <option value="note">Note</option>
            </select>

            <button disabled={generateButtonDisabled} onClick={onGenerate}>Generate!</button>
        </div>
    )
}

export default UserInput;