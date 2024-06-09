import { useEffect } from "react"
import "./UserInput.css"

const UserInput = (props) => {

    useEffect(() => {
        if (props.selectedInput.note !== "---" &&
            props.selectedInput.scale !== "---" &&
            props.selectedInput.stringIndex !== "---" &&
            props.selectedInput.octave !== "---" &&
            props.selectedInput.fretOrNote !== "---") {
            props.toggleGenerateButton(false);
            props.togglePlayButton(false);
        }
    }, [props.selectedInput])

    return (
        <div className="UserInput">
            {props.selectedPage == "ATG" &&
                <>
                    {/* Free Tier */}
                    <label htmlFor="note">Root Note: </label>
                    <select defaultValue={props.selectedInput.note} onChange={props.onSelect} id="note" name="note">
                        <option value="" defaultValue={true}>---</option>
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

                    <label htmlFor="scale">Scale: </label>
                    <select value={props.selectedInput.scale} onChange={props.onSelect} id="scale" name="scale">
                        <option value="" defaultValue={true}>---</option>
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
                        {/* Tier I */}
                        <option value="pentamajor">Pentatonic Major</option>
                        <option value="pentaminor">Pentatonic Minor</option>
                    </select>

                    <label htmlFor="starting-string">Starting String: </label>
                    <select value={props.selectedInput.stringIndex} onChange={props.onSelect} id="starting-string" name="starting-string">
                        <option value="" defaultValue={true}>---</option>
                        <option value="0">E(0)</option>
                        <option value="1">A(1)</option>
                        <option value="2">D(2)</option>
                        <option value="3">G(3)</option>
                        <option value="4">B(4)</option>
                        <option value="5">e(5)</option>
                    </select>

                    <label htmlFor="starting-octave">Starting Octave: </label>
                    <select value={props.selectedInput.octave} onChange={props.onSelect} id="starting-octave" name="starting-octave">
                        {(props.selectedInput.stringIndex === "0" ||
                            props.selectedInput.stringIndex === "1") &&
                            <>
                                <option value="---" defaultValue={true}>---</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                            </>
                        }
                        {(props.selectedInput.stringIndex === "2" ||
                            props.selectedInput.stringIndex === "3" ||
                            props.selectedInput.stringIndex === "4" ||
                            props.selectedInput.stringIndex === "5") &&
                            <>
                                <option value="---" defaultValue={true}>---</option>
                                <option value="3">3</option>
                                <option value="4">4</option>
                                <option value="5">5</option>
                            </>
                        }

                        {props.selectedInput.stringIndex === "---" &&
                            <option value="---" defaultValue={true}>---</option>
                        }

                    </select>

                    <label htmlFor="fret-note">Fret or Note: </label>
                    <select value={props.selectedInput.fretOrNote} onChange={props.onSelect} id="fret-note" name="fret-note">
                        <option value="---" defaultValue={true}>---</option>
                        <option value="number">Fret</option>
                        <option value="note">Note</option>
                    </select>

                    {/* Tier I */}
                    <label htmlFor="direction">Direction: </label>
                    <select value={props.selectedInput.direction} onChange={props.onSelect} id="direction" name="direction">
                        <option value="ascending" default={true}>Ascending</option>
                        <option value="descending">Descending</option>
                    </select>

                    {/* Tier II */}
                    <label htmlFor="negative-harmony">Negative Harmony: </label>
                    <input type="checkbox" id="negative-harmony"></input>

                    <button id="final-step" disabled={props.submitUserInputButtonDisabled} onClick={props.onSubmitUserInput}>Generate!</button>

                    {/* Tier I */}
                    <button id="final-step" disabled={props.playButtonDisabled} onClick={props.onGenerateSound}> Play </button>

                    {/* Tier II */}
                    <button id="midi-output" disabled={true}>MIDI</button>
                </>
            } {/* ATG end */}

            {props.selectedPage == "MTM" &&
                <>
                    {/*Free Tier*/}
                    <label htmlFor="note">Root Note: </label>
                    <select defaultValue={props.selectedInput.note} onChange={props.onSelect} id="note" name="note">
                        <option value="" defaultValue={true}>---</option>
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

                    <label htmlFor="scale">Scale: </label>
                    <select value={props.selectedInput.scale} onChange={props.onSelect} id="scale" name="scale">
                        <option value="" defaultValue={true}>---</option>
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

                        {/* Tier I */}
                        <option value="pentamajor">Pentatonic Major</option>
                        <option value="pentaminor">Pentatonic Minor</option>
                    </select>

                    <label htmlFor="starting-octave">Octave: </label>
                    <select value={props.selectedInput.octave} onChange={props.onSelect} id="starting-octave">
                        <option value="---" defaultValue={true}>---</option>
                        <option value="2">2</option>
                        <option value="3">3</option>
                        <option value="4">4</option>
                        <option value="5">5</option>
                    </select>

                    <label htmlFor="fret-note">Fret or Note: </label>
                    <select value={props.selectedInput.fretOrNote} onChange={props.onSelect} id="fret-note" name="fret-note">
                        <option value="---" defaultValue={true}>---</option>
                        <option value="number">Fret</option>
                        <option value="note">Note</option>
                    </select>

                    <button id="final-step" disabled={false} onClick={()=>{console.log("add melody block")}}>Add Melody Block!</button>

                    <button id="final-step" disabled={true} onClick={()=>{console.log("play melody")}}> Play </button>

                </>
            } {/* MTM end */}


        </div>
    )
}

export default UserInput;