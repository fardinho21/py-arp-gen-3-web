import "./UserInput.css"

const UserInput = (props) => 
{

    // TODO add fetch workflows for submitting user request to backend service
    // TODO add backend service
    // TODO
    const adjustSelectedStartingStringOctaveRangeOptions = () => 
    {

    }

    return(
        <div className="UserInput">
            <label for="root-note">Root Note: </label>
            <select name="root-note">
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
            <select name="scale">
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
            <select name="starting-string">
                <option value="0">E(0)</option>
                <option value="1">A(1)</option>
                <option value="2">D(2)</option>
                <option value="3">G(3)</option>
                <option value="4">B(4)</option>
                <option value="5">e(5)</option>
            </select>

            <label for="starting-octave">Starting Octave: </label>
            <select name="starting-octave">
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
            </select>

            <button>Generate!</button>
        </div>
    )
}

export default UserInput;