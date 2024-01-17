import util from "util";
import MusicObject from "./MusicObject.js";
import GuitarString from "./GuitarString.js";


class Fretboard extends MusicObject
{

    #guitarStrings = {}; /*{int:guitarStrings}*/
    #frets = 22;
    #numberOrNote = "number";
    #fretboardDisplaylength = 0;
    #tuning = "EADGBE";
    #cursor = 1;
    #extendCount = 0;

    constructor(frets=22, tuning="EADGBE", numberOrNote="number")
    {
        super();
        this.#tuning = tuning;
        this.#frets = frets;
        this.#numberOrNote = numberOrNote;
        this.initializeFretboard();
    }
    
    [util.inspect.custom]()
    {
        return this.toString();
    }

    toString()
    {
        var s = [];
        for (const [guitarStringIndex, guitarString] of Object.entries(this.#guitarStrings))
        {
            s.push(`${guitarString} \n`);
        }
        s.reverse();
        var s2 = "";

        for (var c in s)
        {
            s2+= s[c].toString();
        }
        return s2;
    }

    initializeFretboard()
    {
        for (const [guitarStringIndex, guitarStringTuning] of Object.entries(this.#tuning))
        {
            var octaveRange = [];
            var gsidx = parseInt(guitarStringIndex);
            if (guitarStringIndex < 2)
            {
                octaveRange = [2,3,4];
            }
            else if (gsidx < 5 && gsidx >= 2)
            {
                octaveRange = [3,4,5];
            }
            else if (gsidx == 5)
            {
                octaveRange = [4,5,6];
            }
            this.#guitarStrings[gsidx] = new GuitarString([guitarStringTuning], this.#frets, octaveRange, gsidx, this.#numberOrNote );
        }
        this.#fretboardDisplaylength = this.#guitarStrings[0].getLengthOfFretboardText();
    }

    getGuitarStringMap()
    {
        return this.#guitarStrings;
    }

    getGuitarStringFromIndex(stringIndex)
    {
        return this.#guitarStrings[stringIndex];
    }

    getNumberOfStrings()
    {
        return Object.keys(this.#guitarStrings).length;
    }

    getNumberOfFrets()
    {
        return this.#frets;
    }

    getFretboardDisplayLength()
    {
        return this.#fretboardDisplaylength;
    }

    getCursor()
    {
        return this.#cursor
    }

    resetCursor()
    {
        this.#cursor=1;
    }

    incrementCursor(i=1)
    {
        this.#cursor+=i;
    }

    decrementCursor(i=1)
    {
        this.#cursor-=i;
    }

    isEmpty()
    {
        for (const [guitarStringIndex, guitarString] of Object.entries(this.#guitarStrings))
        {
            if (!guitarString.isEmpty())
            {
                return false;
            }
        }
        return true;
    }

    extendFretboard()
    {
        for (const [guitarStringIndex, guitarString] of Object.entries(this.#guitarStrings))
        {
            guitarString.extend();
        }
        this.#fretboardDisplaylength+=this.#frets;
    }
}

export default Fretboard;