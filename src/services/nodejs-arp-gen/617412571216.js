import util from "util";
import MusicObject from "./351K01313K7.js";
import notesDataBase from "./730M.js";

class GuitarString extends MusicObject
{
    #octaveRange = {};
    #fretboardText = [];
    #stringIndex = 0;
    #frets = 22;
    #didWePop  = false;
    #numberOrNote = "note";

    constructor(root, frets =22, octaveRange=[2,3,4], stringIndex=0, numberOrNote="note")
    {
        super();
        this.#frets = frets;
        this.#stringIndex = stringIndex;
        this.#numberOrNote = numberOrNote;
        this.setRoot(root);
        this.setOctaveRange(octaveRange);
        this.#fretboardText = "-.".repeat(frets*2).split(".");
        this.#fretboardText.pop();
        this.generateNotes();
    }
    
    toString()
    {
        return `${this.getRoot()}(${this.#stringIndex})|${this.#fretboardText.join("")} ${JSON.stringify(this.#octaveRange)}`;
    }

    [util.inspect.custom]()
    {
        return this.toString();
    }

    generateNotes()
    {
        var start = this.findChromaticIndex(this.getRoot());
        var notesSubset = [];
        for (var i = start; i <= start+this.#frets; i++)
        {
            notesSubset.push(notesDataBase[i % notesDataBase.length]);
        }
        this.setNotes(notesSubset);
    }

    getLengthOfFretboardText()
    {
        return this.#fretboardText.length;
    }

    getStringIndex()
    {
        return this.#stringIndex;
    }

    getStartingOctave()
    {
        return Object.keys(this.#octaveRange)[0];
    }

    setOctaveRange(octRange)
    {
        try
        {
            var octaveStartingFretIndex = 0;
            var halfStepsToNextOctave = this.getHalfStepsToNextOctaveOfC(this.getRoot());

            for (var octave of octRange)
            {
                if (!octaveStartingFretIndex)
                {
                    var temp = [...Array(halfStepsToNextOctave).keys()];
                    temp = temp.map(temp_e => temp_e + octaveStartingFretIndex);
                    this.#octaveRange[parseInt(octave)] = temp;
                    octaveStartingFretIndex=halfStepsToNextOctave;
                    continue;
                }

                var octaveEnd = octaveStartingFretIndex+12 < this.#frets ? octaveStartingFretIndex + 12 : (octaveStartingFretIndex+12) - (octaveStartingFretIndex + 12) % this.#frets;
                var rangeFinal = octaveEnd - octaveStartingFretIndex;
                var temp2 = [...Array(rangeFinal == 0 ? 1 : rangeFinal).keys()];
                temp2 = temp2.map(temp_e => temp_e + octaveStartingFretIndex);
                this.#octaveRange[parseInt(octave)] = temp2;
                octaveStartingFretIndex = octaveEnd;
                
            }
        }
        catch (error)
        {
            console.log(error);
        }
    }

    getOctaveRange()
    {
        return this.#octaveRange;
    }

    extend()
    {
        var extension = "-.".repeat(this.#frets).split(".");
        extension.pop();
        this.#fretboardText += extension;
        this.#fretboardText = this.#fretboardText.split(',');
    }

    fretIndexAndOctaveFromNote(note)
    {
        try
        {
            for (const [octave, octaveFretRange] of Object.entries(this.#octaveRange))
            {
                var fretIndex = this.fretIndexFromNoteAndOctave(note, octave);
                if (fretIndex != -1)
                {
                    return [octave, fretIndex];
                }
            }
        }
        catch (error)
        {   
            console.log(error);
            return [0,-1];
        }
    }

    fretIndexFromNoteAndOctave(note, octave) {
        var fretRangeForOctave = null;
        try {
            fretRangeForOctave = this.#octaveRange[octave];
        }
        catch (error) {
            console.log(error);
            return -1;
        }


        for (var i in fretRangeForOctave) {
            try {
                if (this.getNotes()[i].indexOf(note[0]) != -1) {
                    return i;
                }
            }
            catch (error) {
                continue;
            }
        }
        return -1;
    }

    noteOctaveFromFretIndex(fretIndex)
    {
        try
        {
            for (const [octave, octaveFretRange] of Object.entries(this.#octaveRange))
            {
                if( octaveFretRange.indexOf(parseInt(fretIndex)) != -1)
                {
                    return [this.getNotes()[fretIndex], octave];
                }
            }
        }
        catch (error)
        {
            return [0,-1];
        }
    }

    noteOctaveToFretRepresentation(note, octave, cursor)
    {
        this.#didWePop = false;
        var fretIndex = this.fretIndexFromNoteAndOctave(note, octave);
        var fretIndexAsString = "";
        if (fretIndex == -1)
        {
            fretIndexAsString = "X";
        }
        else 
        {
            if (this.#numberOrNote == "number")
            {
                fretIndexAsString=fretIndex;
            }
            else if (this.#numberOrNote == "note")
            {
                var v = this.noteOctaveFromFretIndex(fretIndex);
                console.log(v);
                fretIndexAsString=v[0][0];
            }

            if (fretIndexAsString >= 10)
            {
                this.popFretBoardText();
            }
        }
        
        this.#fretboardText[cursor] = `${fretIndexAsString}`;
        return [this.#didWePop, cursor];
    }

    popFretBoardText()
    {
        this.#fretboardText.pop();
        this.#didWePop = true;
    }

    isEmpty()
    {
        return this.#fretboardText.join('-').split("-").join('').length == 0;
    }
}

export default GuitarString;