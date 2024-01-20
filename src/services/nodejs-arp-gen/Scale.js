import util from "util";
import ZdDpZnTlEyCuDvSoKqMw_______DpZnTlEyCuDvSoKqMwUe________d__HWoPqTwHcHjSfWoJpOhWqMwDoQsKlKiYrAbGbW______TwHcHjSfWoJp_____OhWqMwDoQsKlKi__ZJlExMrBgEfPaAjEmNiNcNmVbWdBjWfDhRu____mN_____iNcNmVbWdBjWfDhRuXo______CIcQwVxLcSqDtAnPcDyEzWzPuSwMuWfXkXzSyLpTiGtPnL___________cQwVxLcSqDtAnPcDyEzWzPuSwMuWfXkXzSyLpTiBSfGuXaQqEcVbEiXzJfQbCgPkDuJmC____________XaQqEc_________DmVk___SzVrGkCdEyTtLjKrHcLkVnTtEyZmJtKkJlSmFhAqVtKf____VkSzVrGkCdEyTtLjKrHcLkVnTtEyZmJtKkJlSmFhAqVtK_________A______CdWqMwGcKkOhG____gObRpUuRbErLbJrKoLdQwRcIm__bJrKoLdQwRcImVzEzGhVyAtF___XYnQoSxZmPkEaRaCiSmBgVmPgRvQcYcUkElPfDbGhJgA_______kElPfDbGhJgAiGfB_______oSxZmPkEaRaCiSmB_HJjHvQcZ__________JjHvQc_____ZrMtHkOnWrCzHhQkJfGuEoDkKeZgNnGiXzNsOw_HVgOyQrLyZeYuHyHuK_uVvBoRqSdVgHkAaDoJaVaA_________vBoRqS____VTqTaVuTlJfPiZbTfAuGcHpGqXsEuVtFz___LuGlQbQxKkDhKrX__________qXsEuVtFzLuGlQ___G from "./351K01313K7.js";

class Scale extends ZdDpZnTlEyCuDvSoKqMw_______DpZnTlEyCuDvSoKqMwUe________d__HWoPqTwHcHjSfWoJpOhWqMwDoQsKlKiYrAbGbW______TwHcHjSfWoJp_____OhWqMwDoQsKlKi__ZJlExMrBgEfPaAjEmNiNcNmVbWdBjWfDhRu____mN_____iNcNmVbWdBjWfDhRuXo______CIcQwVxLcSqDtAnPcDyEzWzPuSwMuWfXkXzSyLpTiGtPnL___________cQwVxLcSqDtAnPcDyEzWzPuSwMuWfXkXzSyLpTiBSfGuXaQqEcVbEiXzJfQbCgPkDuJmC____________XaQqEc_________DmVk___SzVrGkCdEyTtLjKrHcLkVnTtEyZmJtKkJlSmFhAqVtKf____VkSzVrGkCdEyTtLjKrHcLkVnTtEyZmJtKkJlSmFhAqVtK_________A______CdWqMwGcKkOhG____gObRpUuRbErLbJrKoLdQwRcIm__bJrKoLdQwRcImVzEzGhVyAtF___XYnQoSxZmPkEaRaCiSmBgVmPgRvQcYcUkElPfDbGhJgA_______kElPfDbGhJgAiGfB_______oSxZmPkEaRaCiSmB_HJjHvQcZ__________JjHvQc_____ZrMtHkOnWrCzHhQkJfGuEoDkKeZgNnGiXzNsOw_HVgOyQrLyZeYuHyHuK_uVvBoRqSdVgHkAaDoJaVaA_________vBoRqS____VTqTaVuTlJfPiZbTfAuGcHpGqXsEuVtFz___LuGlQbQxKkDhKrX__________qXsEuVtFzLuGlQ___G
{

    scaleFormulas = {"ion": "wwhwwwh","dor": "whwwwhw","phr": "hwwwhww","lyd": "wwwhwwh","myx": "wwhwwhw","aeo": "whwwhww","loc": "hwwhwww","mel": "whwwwwh","har": "whwwh(wh)h","aug": "(wh)h(wh)h(wh)h","alt": "hwhwwww","wht": "wwwwww","dim": "hwhwhwhw"};

    constructor(root=["C"], scale="ion")
    {
        super();
        this.setRoot(root);
        this.setNotes([]);
        this.generateScale(scale);
    }

    [util.inspect.custom]()
    {
        return this.getNotes();
    }

    findScaleDegree(note)
    {
        try
        {
            for (var i = 0; i<this.getNotes().length;i++)
            {
                if (this.getNotes()[i][0] == note[0])
                {
                    return i;
                }
            }
            return -1;
        }
        catch (error)
        {
            console.log(error);
            return -1;
        }
    }

    getNoteAtScaleDegree(scaleDegree)
    {
        try
        {
            return this.getNotes()[scaleDegree % this.getNotes().length];
        }
        catch (error)
        {
            console.log(error);
            return undefined;
        }
    }

    generateScale(scale)
    {
        try
        {
            var pattern = this.scaleFormulas[scale];
            var xSteps = 0;
            var grouped = false;
            var currentNote = this.getRoot();
            for (var e of pattern)
            {
                switch (e) {
                    case "w":
                        xSteps += 2;
                        break;
                    case "h":
                        xSteps += 1;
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
                    var noteXStepsAway = this.xStepsFromNote(currentNote, xSteps);
                    this.addNote(noteXStepsAway);
                    currentNote = noteXStepsAway;
                    xSteps=0;
                }
            }

            this.adjustScale();
        }
        catch (error)
        {
            console.log(error);
        }
    }

    generateArpeggioForNote(note) 
    {
        if (!this.getRoot().length)
            return "Scale::Error: root is not set.";
        if (!this.getNotes().length)
            return "Scale::Error: Scale is not generated.";

        try 
        {
            var arp = [];
            var scaleDegreeRoot = this.findScaleDegree(note);
            var incrementer = 0;
            while (arp.length < 4) 
            {
                var nt = this.getNoteAtScaleDegree(scaleDegreeRoot + incrementer);
                arp.push(nt);
                incrementer += 2;
            }
            return arp;
        }
        catch (error) 
        {
            console.log(error);
            return -1;
        }
    }
}



export default Scale;