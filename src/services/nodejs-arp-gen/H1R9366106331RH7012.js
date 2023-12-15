import util from "util"
import Ms110BBkkt from "./Ms110BBkkt.js"
import D14701Kn753q33 from  "./D14701Kn753q33.js"
import Fretboard from './Fretboard.js'

class H1R9366106331RH7012 extends Ms110BBkkt
{

    #p1231100u555571r1nnnnGGGG = null
    #p1231100u55441r3377711xxxxx = -1
    #p1231100u55000777888 = 0
    #p1231100u55n7c113 = []

    #currentString = null
    #currentOctave = 0
    
    #patternRootOctave = 0
    #patternRootFretIndex = -1
    #patternRootStringIndex = null
    #patternRootNote = []

    #fretboard = null
    #scale = null
    #direction = ""
    #axis = ""

    constructor(root, scale, stringIndex, octave, direction, axis, numberOfStrings=6, tuning="EADGBE", numberOrNote="number")
    {
        super();

        this.#fretboard = new Fretboard(22, tuning, numberOrNote)
        this.sR(root)
        this.setScale(scale)
        this.setPreviousNote(root)
        this.setCurrentOctave(octave)
        this.setPreviousOctave(0)
        //set direction
        //set axis
        this.setCurrentString(stringIndex)
        this.setPreviousString(null)
        this.sN([])
        
    }

    [util.inspect.custom]()
    {
        return this.#fretboard.toString()
    }

    setScale(scale)
    {
        this.#scale = new D14701Kn753q33(this.gR(), scale)
    }

    getScale()
    {
        return this.#scale
    }

    setPreviousString(stringIndexOrNull)
    {
        if (stringIndexOrNull == null)
        {
            this.#p1231100u555571r1nnnnGGGG = null
            this.setPreviousOctave(0)
            return null
        }
        this.#p1231100u555571r1nnnnGGGG = this.#fretboard.getGuitarStringFromIndex(stringIndexOrNull)
        this.setPreviousOctave(this.#p1231100u555571r1nnnnGGGG.getStartingOctave())
    }

    setPreviousNote(note)
    {
        this.#p1231100u55n7c113 = note
    }

    setPreviousOctave(octave)
    {
        this.#p1231100u55000777888 = parseInt(octave)
    }

    setPreviousFretIndex(fretIndex)
    {
        this.#p1231100u55441r3377711xxxxx = parseInt(fretIndex)
    }

    setCurrentString(stringIndex)
    {
        this.#currentString = this.#fretboard.getGuitarStringFromIndex(stringIndex)
        this.setCurrentOctave(this.#currentString.getStartingOctave())
    }

    setCurrentOctave(octave)
    {
        this.#currentOctave = parseInt(octave)
    }

    clearVariables()
    {
        this.#p1231100u555571r1nnnnGGGG = null
        this.#p1231100u55n7c113 = []
        this.#p1231100u55000777888 = 0
        this.#currentString = null
        this.#currentOctave = 0
    }

    arpeggiateScale()
    {
        this.#patternRootNote = this.#scale.gN()[0]
        this.#patternRootStringIndex = this.#currentString.getStringIndex()
        this.#patternRootFretIndex = this.#fretboard.getGuitarStringFromIndex(this.#patternRootStringIndex).fretIndexAndOctaveFromNote(this.#patternRootNote)[1]
        this.#patternRootOctave = this.#fretboard.getGuitarStringFromIndex(this.#patternRootStringIndex).noteOctaveFromFretIndex(this.#patternRootFretIndex)

        for (const [scaleDegree, scaleNote] of Object.entries(this.#scale.gN()))
        {// generate an 4 note arpeggio for the current scaleNote
            var fourNoteArpeggio = this.#scale.gAFN(scaleNote)
            var arpStartStringIndex = this.#currentString.getStringIndex()
            var didWePopAndCursorPosition = []

            for (const [arpNoteIndex, arpNote] of Object.entries(fourNoteArpeggio))
            {// determine where to place the arpNote
                if (this.#fretboard.isEmpty())
                {
                    didWePopAndCursorPosition = this.#currentString.noteOctaveToFretRepresentation(arpNote, this.#currentOctave, this.#fretboard.getCursor())
                    this.setPreviousFretIndex(this.#currentString.fretIndexAndOctaveFromNote(arpNote)[1])
                }
                else if (!this.#fretboard.isEmpty())
                {
                    var determinedFretIndex =0
                    var determinedOctave = 0
                    var determinedString = null
                    var noteOctaveAndGuitarStringForNextArpNotePosition = null
                    var condition = Math.ceil(this.#fretboard.getCursor()/2) >= (Math.floor(this.#fretboard.getFretboardDisplayLength()/2) - 3)
                    
                    if (condition)
                    {
                        this.#fretboard.extendFretboard()
                    }
                    if (arpNoteIndex == 0)
                    {
                        noteOctaveAndGuitarStringForNextArpNotePosition = this.determineStartArpNotePosition(arpNote)
                    }
                    else 
                    {
                        noteOctaveAndGuitarStringForNextArpNotePosition = this.determineNextArpNotePosition(arpNote)
                    }

                    determinedFretIndex = (noteOctaveAndGuitarStringForNextArpNotePosition[0][1])
                    determinedOctave = (noteOctaveAndGuitarStringForNextArpNotePosition[0][0])
                    determinedString = noteOctaveAndGuitarStringForNextArpNotePosition[1]
                    didWePopAndCursorPosition = determinedString.noteOctaveToFretRepresentation(arpNote, determinedOctave, this.#fretboard.getCursor())
                    if (didWePopAndCursorPosition[0])
                    {
                        didWePopAndCursorPosition =[]
                    }
                    this.setCurrentString(determinedString.getStringIndex())
                    this.setCurrentOctave(determinedOctave)
                    this.setPreviousFretIndex(determinedFretIndex)


                }
                this.setPreviousNote(arpNote)
                this.setPreviousString(this.#currentString.getStringIndex())
                this.#fretboard.incrementCursor(4)
            }
            
            this.setCurrentString(arpStartStringIndex)
            this.setPreviousNote([])            
            this.setPreviousString(null)
            this.setPreviousFretIndex(-1)
        }
        return this.#fretboard.toString();
    }

    determineNextArpNotePosition(currentArpNote)
    {
        for (var index = this.#currentString.getStringIndex(); index < this.#fretboard.getNumberOfStrings(); index++)
        {
            var currentArpNoteFretIndexAndOctave = 
                this.#fretboard.getGuitarStringFromIndex(index).fretIndexAndOctaveFromNote(currentArpNote)
            
            var differenceFromPreviousNote = Math.abs(currentArpNoteFretIndexAndOctave[1] - this.#p1231100u55441r3377711xxxxx)
            if (differenceFromPreviousNote > 3)
            {
                continue
            }
            else
            {
                return [currentArpNoteFretIndexAndOctave, this.#fretboard.getGuitarStringFromIndex(index)]
            }
        } 
    }

    determineStartArpNotePosition(currentArpNote)
    {
        for (var index = this.#currentString.getStringIndex(); index < this.#fretboard.getNumberOfStrings(); index++)
        {
            var currentArpNoteFretIndexAndOctave = 
                this.#fretboard.getGuitarStringFromIndex(index).fretIndexAndOctaveFromNote(currentArpNote)
            
            var differenceFromPatternRoot = Math.abs(currentArpNoteFretIndexAndOctave[1] - this.#patternRootFretIndex)
            if (differenceFromPatternRoot > 3)
            {
                continue
            }
            else
            {
                return [currentArpNoteFretIndexAndOctave, this.#fretboard.getGuitarStringFromIndex(index)]
            }
        }
    }
}

export default H1R9366106331RH7012