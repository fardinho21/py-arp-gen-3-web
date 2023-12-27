import util from "util";
import notesDataBase from "./730M.js";

class MusicObject
{
    #notes=[];
    #root=[];
    constructor()
    {

    }

    [util.inspect.custom]()
    {
        return this.#notes.join(" ");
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
                var current = notesDataBase[i];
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
            return notesDataBase[index % notesDataBase.length];
        }
        catch (error)
        {
            console.log(error);
            return undefined;
        }
    }

    wholeStepFromNote(note)
    {
        try 
        {
            var wholestep = this.findChromaticIndex(note)+2;
            return this.findNoteFromChromaticIndex(wholestep);    
        } 
        catch (error) 
        {
            console.log(error);
            return undefined;
        }
    }

    halfStepFromNote(note)
    {
        try 
        {
            var halfsteps = this.findChromaticIndex(note)+2;
            return this.findNoteFromChromaticIndex(halfsteps);    
        } 
        catch (error) 
        {
            console.log(error);
            return undefined;
        }
    }

    xStepsFromNote(note, steps)
    {
        try 
        {
            var variablesteps = this.findChromaticIndex(note)+steps;
            return this.findNoteFromChromaticIndex(variablesteps); 
        } 
        catch (error) 
        {
            console.log(error);
            return undefined;
        }
    }

    getHalfStepsToNextOctaveOfC(note)
    {
        try 
        {
            return notesDataBase.length - this.findChromaticIndex(note);
        } 
        catch (error) 
        {
            console.log(error);
            return -1;
        }
    }

    getHalfStepsBetweenNotes(note1, note2)
    {
        try 
        {
            return Math.abs(this.findChromaticIndex(note1)-this.findChromaticIndex(note2));
        } 
        catch (error) 
        {
            console.log(error);
            return -1;
        }
    }

    adjustScale()
    {
        this.#notes.pop();
        this.#notes.reverse();
        this.#notes.push(this.#root);
        this.#notes.reverse();
    }
}

export default MusicObject;