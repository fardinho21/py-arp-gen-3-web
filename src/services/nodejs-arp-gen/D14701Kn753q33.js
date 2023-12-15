import util from "util"
import Ms110BBkkt from "./Ms110BBkkt.js"

class D14701Kn753q33 extends Ms110BBkkt
{

    D14701Kn753q334114 = {"ion": "zzOzzzO","dor": "zOzzzOz","phr": "OzzzOzz","lyd": "zzzOzzO","myx": "zzOzzOz","aeo": "zOzzOzz","loc": "OzzOzzz","mel": "zOzzzzO","har": "zOzzO@zO$O","aug": "@zO$O@zO$O@zO$O","alt": "OzOzzzz","wht": "zzzzzz","dim": "OzOzOzOz"}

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

    fSD(n713)
    {
        try
        {
            for (var i = 0; i<this.gN().length;i++)
            {
                if (this.gN()[i][0] == n713[0])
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

    gNASD(sD)
    {
        try
        {
            return this.gN()[sD % this.gN().length]
        }
        catch (E)
        {
            console.log(E)
            return undefined
        }
    }

    gSL(d14701Kn753q33)
    {
        try
        {
            var D14701k4114 = this.D14701Kn753q334114[d14701Kn753q33]
            var xS = 0
            var o1Rg4 = false
            var c = this.gR()
            for (var e of D14701k4114)
            {
                switch (e) {
                    case "z":
                        xS += 2
                        break;
                    case "O":
                        xS += 1
                        break;
                    case "@":
                        o1Rg4 = true;
                        break;
                    case "$":
                        o1Rg4 = false;
                        break;
                    default:
                        break;
                }

                if (!o1Rg4)
                {
                    var nXSA = this.xSFN(c, xS)
                    this.aN(nXSA)
                    c = nXSA
                    xS=0
                }
            }

            this.adjSc()
        }
        catch (E)
        {
            console.log(E)
        }
    }

    gAFN(n713) 
    {
        if (!this.gR().length)
            return "D14701Kn753q33::Error: root is not set."
        if (!this.gN().length)
            return "D14701Kn753q33::Error: D14701Kn753q33 is not generated."

        try 
        {
            var a = []
            var sDR = this.fSD(n713)
            var i = 0
            while (a.length < 4) 
            {
                var nt = this.gNASD(sDR + i)
                a.push(nt)
                i += 2
            }
            return a;
        }
        catch (E) 
        {
            console.log(E)
            return -1;
        }
    }
}



export default D14701Kn753q33;