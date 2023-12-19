import './App.css';
import { Component } from 'react';
import UserInput from './components/UserInput';
import ArpeggioOutput from './components/ArpeggioOutput';
import Modal from './components/Modal';
import ArpeggioGenerator from "./services/nodejs-arp-gen/ArpeggioGenerator.js"
import * as Tone from 'tone'

class App extends Component 
{

  state = {}
  constructor(props)
  {
    super(props)
    this.state = 
    {
      selectedInput: {note:"---",scale:"---",stringIndex:"---",octave:"---",fretOrNote:"---"},
      generateButtonDisabled: true,
      displayModal: false,
      modalDisplayInterval: this.setModalDisplayInterval(),
      arpeggio: [],
      requestHistory: [],
      toneJSNoteList: [],
    }

    this.displayModal = this.displayModal.bind(this);
    this.setArpeggioObject = this.setArpeggioObject.bind(this);
    this.setModalDisplayInterval = this.setModalDisplayInterval.bind(this);
    this.toggleGenerateButton = this.toggleGenerateButton.bind(this);
    this.onModalExitButtonClick = this.onModalExitButtonClick.bind(this);
    this.onSelect = this.onSelect.bind(this);
    this.onGenerate = this.onGenerate.bind(this);
    this.generateSound = this.generateSound.bind(this);
  }

  componentWillUnmount()
  {
    clearInterval(this.state.modalDisplayInterval)
  }
  
  displayModal(value)
  {
    this.setState({displayModal: value})
  }

  setArpeggioObject(arpeggioObject)
  {
    this.setState({arpeggio: arpeggioObject})
    var l = this.state.requestHistory
    l.push(arpeggioObject)
    this.setState({requestHistory: l})
    console.log(this.state)
  }

  setModalDisplayInterval()
  {
    return setInterval(() => {
      if (!this.state.displayModal)
        this.setState({ displayModal: true })
    }, 15000);
  
  } 

  toggleGenerateButton(value)
  {
    this.setState({generateButtonDisabled: value})
  }

  onModalExitButtonClick(event) 
  {
    this.setState({displayModal: false})
  }

  onSelect(event) 
  {
    switch (event.target.id) 
    {
      case "note":
        this.setState({selectedInput: {...this.state.selectedInput, note: event.target.value}})
        break;
      case "scale":
        this.setState({selectedInput: {...this.state.selectedInput, scale: event.target.value}})
        break;
      case "starting-string":
        this.setState({ selectedInput: { ...this.state.selectedInput, stringIndex: event.target.value}})
        this.toggleGenerateButton(true);
        break;
      case "starting-octave":
        this.setState({ selectedInput: { ...this.state.selectedInput, octave: event.target.value}})
        break;
      case "fret-note":
        this.setState({ selectedInput: { ...this.state.selectedInput, fretOrNote: event.target.value }})
        break;
      default:
        break;
    }
  }

  async onGenerate(event)
  {
      event.stopPropagation();
      event.preventDefault();
      var note= document.getElementById("note").value;
      var scale= document.getElementById("scale").value;
      var startingString= document.getElementById("starting-string").value;
      var startingOctave= document.getElementById("starting-octave").value;
      var fretOrNote= document.getElementById("fret-note").value;

    var arpGen = new ArpeggioGenerator(note, scale, startingString, startingOctave, "ASCENDING", "HORIZONTAL", 6, "EADGBE", fretOrNote);
    this.setState({toneJSNoteList: arpGen.getToneJSNoteList()});
    var arpGenPromise = new Promise((resolve, reject) => {
      resolve(arpGen.arpeggiateScale())
    })
    arpGenPromise
    .then(result => 
    {
      var temparp = []
      var temp = result.split("\n")
      for (var e in temp) {
        var esplit = temp[e].split(" {")
        temparp.push(esplit[0])
      }
      this.setArpeggioObject(temparp)

    })
  }

  generateSound()
  {
    // const synth = new Tone.Synth().toDestination();
    // var now = Tone.now();
    // for (const [index, noteOctave] of Object.entries(this.state.toneJSNoteList)) 
    // {
    //   console.log(index, noteOctave[0][0] + noteOctave[1])
    //   synth.triggerAttackRelease(noteOctave[0][0]+noteOctave[1], now + index)
    // }
  }

  render () 
  {
    return (
      <div className="App">
        {/* {this.state.displayModal && 
          
          <div className='modal-wrapper'>
            <Modal onModalExitButtonClick={this.onModalExitButtonClick}/>
          </div>
          
        } */}

        <div className='header'>
          <h2>Arpeggio </h2> <h4>tab</h4> <h2>generato&#205;</h2>
        </div>
  
        <div className='content'>
          <div className='input'>
            <UserInput 
              generateButtonDisabled={this.state.generateButtonDisabled} 
              toggleGenerateButton={this.toggleGenerateButton} 
              togglePlayButton={this.state.toneJSNoteList.length === 0}
              onGenerate={this.onGenerate} 
              onGenerateSound={this.generateSound}
              onSelect={this.onSelect} selectedInput={this.state.selectedInput}/>
          </div>
          <div className='output'>
            <ArpeggioOutput arpeggio={this.state.arpeggio}/>
          </div>

          <div className="history-wrapper">
            <div className="history-wrapper-contents">
              { 
                this.state.requestHistory.length === 0 ? <p>No history</p> :
                this.state.requestHistory.map((entry, index) => 
                  <>{entry.map((e,i) => 
                    <><p>{e}</p></>)}<br/></>)
              }
            </div>
          </div>
        </div>
  
      </div>
    )
  }
  
}

export default App;
