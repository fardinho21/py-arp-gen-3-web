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
                <option>
                    (C,B#)
                </option>
                <option>
                    (C#,Db)
                </option>
                <option>
                    (D)
                </option>
                <option>
                    (D#,Eb)
                </option>
                <option>
                    (E)
                </option>
                <option>
                    (F,E#)
                </option>
                <option>
                    (F#,Gb)
                </option>
                <option>
                    (G)
                </option>
                <option>
                    (G#,Ab)
                </option>
                <option>
                    (A)
                </option>
                <option>
                    (A#,Bb)
                </option>
                <option>
                    (B,Cb)
                </option>
            </select>

            <label for="scale">Scale: </label>
            <select name="scale">
                <option>Ionian</option>
                <option>Dorian</option>
                <option>Phrygian</option>
                <option>Lydian</option>
                <option>Mixolydian</option>
                <option>Aeolian</option>
                <option>Locrian</option>
                <option>Whole Tone</option>
                <option>Diminished</option>
                <option>Melodic Minor</option>
                <option>Harmonic Minor</option>
                <option>Phrygian Dominant</option>
                <option>Augmented</option>
                <option>Altered</option>
                
            </select>

            <label for="starting-string">Starting String: </label>
            <select name="starting-string">
                <option>E(0)</option>
                <option>A(1)</option>
                <option>D(2)</option>
                <option>G(3)</option>
                <option>B(4)</option>
                <option>e(5)</option>
            </select>

            <label for="starting-octave">Starting Octave: </label>
            <select name="starting-octave">
                <option>2</option>
                <option>3</option>
                <option>4</option>
                <option>5</option>
            </select>

            <button>Generate!</button>
        </div>
    )
}

export default UserInput;