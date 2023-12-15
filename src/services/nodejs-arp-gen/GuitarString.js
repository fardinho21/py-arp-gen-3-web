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

    E03711173K0307E1310K2KK1K1KK3K3KE00K1220E73EKE01231223E2032E3E321KK1123302KE221E1K1232011K0K2K0K1E0K3K2K71E032K01KKE0EE71212K2EKEE71KK2K03KK7322K10312302EK1KEEKK111200KKK27K30022K111130E3K102K21K1K1EKK0K131KKK202KE3K72K2270K1EEEK2722121037E0E1EE22KKK3E2K02K2KEE2K2K0K70KE2E20E3K01027E1KE2E21K727K031E12112032E11121K0130130KKEE0222KK12K2KK12K1E7120KKKK31EE33E02E1KK3E31K3KE1233EK0E2021E0KEEK0117EK3K7E0K3K31KK0KK322KK23E0EK071KK31KKKKK0K1123E121311K0KK0K11703E22KEK237217E370K27K321EK32KKE23330K70K0323KK0000EKK3KK2331211E30730200013102KKK0K10K1K12K1K71K71K1K23K27K2101272E32173E0K2KKKK0103E2731KKKK23121E72KE7310213772KK00211122730020EKK13272EK11EKK2K220123EK22E32K3311113101323022K32737K17EEEKKE3111221131K11KK10K1273EK12K3237KKK13EKE02232KK01EKK22EK2KE20EE3E23K1K011E713EE11K11EKE1KKE72EE33KKE3KE1220KK1213KKK710K02KE732KK0EKK3371110KK13701K0130001EEK3K3221K323K3K31EK1000K1KE30222220213120EKE1KK1031122322K22E1K2K3K03K10KKKKK3K0K7K2KK7220KK2310E230KK2270200331K232212012710KKE1722E7E222E321333E133130337202K2K2202K7K7210002__0K233E112KK03KK0KK7KK3K71703112E113K720KEKE27111EKE2E11E22231__12K1K22K1K070322E221123K0K212EE222121EK011K31E022K313332EKK3E772K202K1EK7KKEK13K2KKE00202KE0KE2EKE2131220720K0131073K0322102EK7132K7323EE111KE7E12020KK3KE30E32KE3K732K330K1EKK1K0E1E71221K312K2KK22K12E130221220K07123KKEKKK7222K33332K1EK3EE1K0K2E2K7E230K1KE000012011K22KKE03272KK2227__3E2KK1KKK13KKEE112E1KEK273K1270K23211K1121310E1K2K__1K1K3111KKKE1273217KE0E110KK12KE1313K1012712E2K20KK727EKKK1K00023777K23K23K00E7EK1K3KKK11E0722173E02K713123K2E0111K20112E0711E0K2K0K1KE13KK2111032EK0K20K02KEE10E0KK123EEKE302E7K10K3K1K1103E3KE3EE1K2K7110213E20KE133011K1KKEK1E2K2K0KE0K3020E212K11131KK01KE11700E21121KE2KKKK10K112K7(note)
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