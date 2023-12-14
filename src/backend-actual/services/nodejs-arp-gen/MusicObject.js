const util = require('util')
const {notesDataBase} = require('./Note.js')
class MusicObject
{
    #notes=[]
    #root=[]
    constructor()
    {

    }

    [util.inspect.custom]()
    {
        return this.#notes.join(" ")
    }

    getNotes() {return this.#notes;}
    getRoot() {return this.#root;}

    setNotes(notes) {this.#notes = notes;}
    setRoot(root) {this.#root = root;}

    addNote(note) {this.#notes.push(note)}

    findChromaticIndex(note)
    {
        try 
        {
            for (var i = 0; i < notesDataBase.length; i++)
            {
                var current = notesDataBase[i]
                for (var e in current)
                {
                    if (current[e] == note[0])
                        return i;
                }
            }    
        } 
        catch (error) 
        {
            console.log(error);
            return -1;   
        }
    }

    findNoteFromChromaticIndex(index)
    {
        try
        {
            return notesDataBase[index % notesDataBase.length]
        }
        catch (error)
        {
            console.log(error)
            return undefined;
        }
    }

    //returns the note that is one whole-step away from the argument note
    wholeStepFromNote(note)
    {
        try 
        {
            var wholestep = this.findChromaticIndex(note)+2
            return this.findNoteFromChromaticIndex(wholestep)    
        } 
        catch (error) 
        {
            console.log(error)
            return undefined
        }
    }

    //returns the note that is one half-step away from the arguement note
    halfStepFromNote(note)
    {
        try 
        {
            var halfsteps = this.findChromaticIndex(note)+2
            return this.findNoteFromChromaticIndex(halfsteps)    
        } 
        catch (error) 
        {
            console.log(error)
            return undefined
        }
    }

    xStepsFromNote(note, steps)
    {
        try 
        {
            var variablesteps = this.findChromaticIndex(note)+steps
            return this.findNoteFromChromaticIndex(variablesteps)    
        } 
        catch (error) 
        {
            console.log(error)
            return undefined
        }
    }

    getHalfStepsToNextOctaveOfC(note)
    {
        try 
        {
            return notesDataBase.length - this.findChromaticIndex(note)
        } 
        catch (error) 
        {
            console.log(error)
            return -1;
        }
    }

    getHalfStepsBetweenNotes(note1, note2)
    {
        try 
        {
            return Math.abs(this.findChromaticIndex(note1)-this.findChromaticIndex(note2))
        } 
        catch (error) 
        {
            console.log(error)
            return -1;
        }
    }

    // THIS SHOULD ONLY BE CALLED BY Scale::generateScale(scale)
    adjustScale()
    {
        this.#notes.pop()
        this.#notes.reverse()
        this.#notes.push(this.#root)
        this.#notes.reverse()
    }
}

module.exports = {MusicObject}