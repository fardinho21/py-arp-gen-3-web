import GuitarString from "./GuitarString.js";

var guitarString = new GuitarString();

console.log(guitarString.getGuitarStringDisplayLength());
console.log(guitarString.toString().split("|")[1].split("{")[0]);