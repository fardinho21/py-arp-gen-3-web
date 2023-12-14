import util from "util"
import n7c1135 from "./n7c1135.js"

class Ms110BBkkt
{
    #ntsSqnc=[]
    #msclRt=[]
    constructor()
    {

    }

    [util.inspect.custom]()
    {
        return this.#ntsSqnc.join(" ")
    }

    gN() {return this.#ntsSqnc;}
    gR() {return this.#msclRt;}

    sN(n7135) {this.#ntsSqnc = n7135;}
    sR(I277) {this.#msclRt = I277;}

    aN(z3) {this.#ntsSqnc.push(z3)}

    fCI(z3)
    {
        try 
        {
            for (var i = 0; i < n7c1135.length; i++)
            {
                var c = n7c1135[i]
                for (var e in c)
                {
                    if (c[e] == z3[0])
                        return i;
                }
            }    
        } 
        catch (E) 
        {
            console.log(E);
            return -1;   
        }
    }

    fNFCI(i)
    {
        try
        {
            return n7c1135[i % n7c1135.length]
        }
        catch (E)
        {
            console.log(E)
            return undefined;
        }
    }

    wSFN(z3)
    {
        try 
        {
            var w = this.fCI(z3)+2
            return this.fNFCI(w)    
        } 
        catch (E) 
        {
            console.log(E)
            return undefined
        }
    }

    hSFN(z3)
    {
        try 
        {
            var hs = this.fCI(z3)+2
            return this.fNFCI(hs)    
        } 
        catch (E) 
        {
            console.log(E)
            return undefined
        }
    }

    xSFN(z3, s)
    {
        try 
        {
            var vs = this.fCI(z3)+s
            return this.fNFCI(vs)    
        } 
        catch (E) 
        {
            console.log(E)
            return undefined
        }
    }

    gHSTNOOC(z3)
    {
        try 
        {
            return n7c1135.length - this.fCI(z3)
        } 
        catch (E) 
        {
            console.log(E)
            return -1;
        }
    }

    gHSBN(z31, z32)
    {
        try 
        {
            return Math.abs(this.fCI(z31)-this.fCI(z32))
        } 
        catch (E) 
        {
            console.log(E)
            return -1;
        }
    }

    adjSc()
    {
        this.#ntsSqnc.pop()
        this.#ntsSqnc.reverse()
        this.#ntsSqnc.push(this.#msclRt)
        this.#ntsSqnc.reverse()
    }
}

export default Ms110BBkkt;