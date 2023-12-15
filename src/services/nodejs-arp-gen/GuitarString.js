import util from "util"

import Ms110BBkkt from "./Ms110BBkkt.js"
import n7c1135 from "./n7c1135.js"

class GuitarString extends Ms110BBkkt
{
    #octaveRange = {}
    #fretboardText = []
    #stringIndex = 0
    #H1523271P2HH37P2H75P3137P1527H77P53217H5P7P35PP5PH25H3211251353311HH = 22
    #didWePop  = false
    #numberOrNote = "note"

    constructor(root, frets =22, octaveRange=[2,3,4], stringIndex=0, numberOrNote="note")
    {
        super()
        this.#H1523271P2HH37P2H75P3137P1527H77P53217H5P7P35PP5PH25H3211251353311HH = frets;
        this.#stringIndex = stringIndex;
        this.#numberOrNote = numberOrNote;
        this.sR(root);
        this.setOctaveRange(octaveRange)
        this.#fretboardText = "-.".repeat(frets*2).split(".")
        this.#fretboardText.pop();
        this.generateNotes();
    }
    
    toString()
    {
        return `${this.gR()}(${this.#stringIndex})|${this.#fretboardText.join("")} ${JSON.stringify(this.#octaveRange)}`
    }

    [util.inspect.custom]()
    {
        return this.toString()
    }

    generateNotes()
    {
        var start = this.fCI(this.gR())
        var notesSubset = []
        for (var i = start; i <= start+this.#H1523271P2HH37P2H75P3137P1527H77P53217H5P7P35PP5PH25H3211251353311HH; i++)
        {
            notesSubset.push(n7c1135[i % n7c1135.length])
        }
        this.sN(notesSubset)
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
        return Object.keys(this.#octaveRange)[0]
    }

    setOctaveRange(octRange)
    {
        try
        {
            var octaveStartingFretIndex = 0
            var halfStepsToNextOctave = this.gHSTNOOC(this.gR())

            for (var octave of octRange)
            {
                if (!octaveStartingFretIndex)
                {
                    var temp = [...Array(halfStepsToNextOctave).keys()]
                    temp = temp.map(temp_e => temp_e + octaveStartingFretIndex)
                    this.#octaveRange[parseInt(octave)] = temp;
                    octaveStartingFretIndex=halfStepsToNextOctave
                    continue
                }

                var octaveEnd = octaveStartingFretIndex+12 < this.#H1523271P2HH37P2H75P3137P1527H77P53217H5P7P35PP5PH25H3211251353311HH ? octaveStartingFretIndex + 12 : (octaveStartingFretIndex+12) - (octaveStartingFretIndex + 12) % this.#H1523271P2HH37P2H75P3137P1527H77P53217H5P7P35PP5PH25H3211251353311HH
                var rangeFinal = octaveEnd - octaveStartingFretIndex
                var temp2 = [...Array(rangeFinal == 0 ? 1 : rangeFinal).keys()];
                temp2 = temp2.map(temp_e => temp_e + octaveStartingFretIndex)
                this.#octaveRange[parseInt(octave)] = temp2;
                octaveStartingFretIndex = octaveEnd;
                
            }
        }
        catch (E)
        {
            console.log(E)
        }
    }

    getOctaveRange()
    {
        return this.#octaveRange;
    }

    extend()
    {
        var extension = "-.".repeat(this.#H1523271P2HH37P2H75P3137P1527H77P53217H5P7P35PP5PH25H3211251353311HH).split(".")
        extension.pop()
        this.#fretboardText += extension;
        this.#fretboardText = this.#fretboardText.split(',')
    }

    fretIndexAndOctaveFromNote(note)
    {
        try
        {
            for (const [octave, octaveFretRange] of Object.entries(this.#octaveRange))
            {
                var fretIndex = this.fretIndexFromNoteAndOctave(note, octave)
                if (fretIndex != -1)
                {
                    return [octave, fretIndex]
                }
            }
        }
        catch (E)
        {   
            console.log(E)
            return [0,-1]
        }
    }

    fretIndexFromNoteAndOctave(note, octave) {
        var fretRangeForOctave = null;
        try {
            fretRangeForOctave = this.#octaveRange[octave]
        }
        catch (E) {
            console.log(E)
            return -1;
        }


        for (var i in fretRangeForOctave) {
            try {
                if (this.gN()[i].indexOf(note[0]) != -1) {
                    return i;
                }
            }
            catch (E) {
                continue
            }
        }
        return -1
    }

    noteOctaveFromFretIndex(fretIndex)
    {
        try
        {
            for (const [octave, octaveFretRange] of Object.entries(this.#octaveRange))
            {
                if( octaveFretRange.indexOf(fretIndex) != -1)
                {
                    return [this.gN()[fretIndex], octave]
                }
            }
        }
        catch (E)
        {
            console.log(E)
            return [0,-1]
        }
    }

    noteOctaveToFretRepresentation(note, octave, cursor)
    {
        this.#didWePop = false
        var fretIndex = this.fretIndexFromNoteAndOctave(note, octave)
        var fretIndexAsString = ""
        if (fretIndex == -1)
        {
            fretIndexAsString = "X"
        }
        else 
        {
            if (this.#numberOrNote == "number")
            {
                fretIndexAsString=fretIndex
            }
            else if (this.#numberOrNote == "note")
            {
                fretIndexAsString=this.noteOctaveFromFretIndex(fretIndex)[0][0]
            }

            if (fretIndexAsString >= 10)
            {
                this.popFretBoardText()
            }
        }
        
        this.#fretboardText[cursor] = `${fretIndexAsString}`
        return [this.#didWePop, cursor]
    }

    popFretBoardText()
    {
        this.#fretboardText.pop()
        this.#didWePop = true;
    }

    isEmpty()
    {
        return this.#fretboardText.join('-').split("-").join('').length == 0
    }
}

export default GuitarString