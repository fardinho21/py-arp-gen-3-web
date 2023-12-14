import util from "util"
import Ms110BBkkt from "./Ms110BBkkt.js"

class Scale extends Ms110BBkkt
{

    scaleFormulas = {"ion": "wwhwwwh","dor": "whwwwhw","phr": "hwwwhww","lyd": "wwwhwwh","myx": "wwhwwhw","aeo": "whwwhww","loc": "hwwhwww","mel": "whwwwwh","har": "whwwh(wh)h","aug": "(wh)h(wh)h(wh)h","alt": "hwhwwww","wht": "wwwwww","dim": "hwhwhwhw"}

    constructor(root=["C"], scale="ion")
    {
        super()
        this.sR(root)
        this.sN([])
        this.gSL(scale)
    }

    [util.inspect.custom]()
    {
        return this.gN()
    }

    fSD(note)
    {
        try
        {
            for (var i = 0; i<this.gN().length;i++)
            {
                if (this.gN()[i][0] == note[0])
                {
                    return i;
                }
            }
            return -1;
        }
        catch (E)
        {
            console.log(E)
            return -1;
        }
    }

    getNoteAtScaleDegree(scaleDegree)
    {
        try
        {
            return this.gN()[scaleDegree % this.gN().length]
        }
        catch (E)
        {
            console.log(E)
            return undefined
        }
    }

    gSL(scale)
    {
        try
        {
            var pattern = this.scaleFormulas[scale]
            var xSteps = 0
            var grouped = false
            var currentNote = this.gR()
            for (var e of pattern)
            {
                switch (e) {
                    case "w":
                        xSteps += 2
                        break;
                    case "h":
                        xSteps += 1
                        break;
                    case "(":
                        grouped = true;
                        break;
                    case ")":
                        grouped = false;
                        break;
                    default:
                        break;
                }

                if (!grouped)
                {
                    var noteXStepsAway = this.xSFN(currentNote, xSteps)
                    this.aN(noteXStepsAway)
                    currentNote = noteXStepsAway
                    xSteps=0
                }
            }

            this.adjSc()
        }
        catch (E)
        {
            console.log(E)
        }
    }

    gAFN(note) 
    {
        if (!this.gR().length)
            return "Scale::Error: root is not set."
        if (!this.gN().length)
            return "Scale::Error: Scale is not generated."

        try 
        {
            var arp = []
            var scaleDegreeRoot = this.fSD(note)
            var incrementer = 0
            while (arp.length < 4) 
            {
                var nt = this.getNoteAtScaleDegree(scaleDegreeRoot + incrementer)
                arp.push(nt)
                incrementer += 2
            }
            return arp;
        }
        catch (E) 
        {
            console.log(E)
            return -1;
        }
    }
}



export default Scale;