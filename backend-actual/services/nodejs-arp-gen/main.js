const {ArpeggioGenerator} = require("./ArpeggioGenerator.js")
const {Scale} = require("./Scale.js")
const {GuitarString} = require("./GuitarString.js")
const {Fretboard} = require("./Fretboard.js")
// var arp = new ArpeggioGenerator();

// console.log(arp.findChromaticIndex(["A"]))
// console.log(arp.findNoteFromChromaticIndex(9))
// console.log(arp.toString())
// console.log(arp)




// console.log(gui)
// gui.extend()
// console.log(gui)
// console.log(gui.isEmpty())
// console.log(gui.fretIndexFromNoteAndOctave(["E"], 3))

// console.log(gui.noteOctaveFromFretIndex(15))
// console.log(gui.noteOctaveToFretRepresentation(['G'], 3, 10))
// console.log(gui)

// var fb = new Fretboard()

// console.log(fb)

// var sc = new Scale()

// console.log(sc.generateArpeggioForNote(['C']))

var arpGen = new ArpeggioGenerator(["A"], "aeo", 0, 3, "ASCENDING", "HORIZONTAL", 6, "EADGBE", "number")
arpGen.arpeggiateScale()
console.log(arpGen)