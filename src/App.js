import './App.css';
import { Component } from 'react';
import UserInput from './components/UserInput';
import ArpeggioOutput from './components/ArpeggioOutput';
import HistoryOutput from './components/HistoryOutput.js';
import UsersOnline from './components/UsersOnline.js';
import Modal from './components/Modal';
import ArpeggioGenerator from "./services/nodejs-arp-gen/ArpeggioGenerator.js"
import * as Tone from "tone";

class App extends Component 
{

  state = {};
  #synth = null;
  #part = null;

  constructor(props)
  {
    super(props);
    this.state = 
    {
      selectedInput: {note:"---", direction: "ASCENDING", scale:"---",stringIndex:"---",octave:"---",fretOrNote:"---"},
      generateButtonDisabled: true,
      playButtonDisabled: true,
      displayModal: false,
      modalDisplayInterval: this.setModalDisplayInterval(),
      arpeggio: [],
      requestHistory: [],
      toneJSNoteList: [],
      audioServiceLoaded: false
    };

    this.displayModal = this.displayModal.bind(this);
    this.setArpeggioObject = this.setArpeggioObject.bind(this);
    this.setModalDisplayInterval = this.setModalDisplayInterval.bind(this);
    this.toggleGenerateButton = this.toggleGenerateButton.bind(this);
    this.togglePlayButton = this.togglePlayButton.bind(this);
    this.onModalExitButtonClick = this.onModalExitButtonClick.bind(this);
    this.onSelect = this.onSelect.bind(this);
    this.onGenerateArpeggio = this.onGenerateArpeggio.bind(this);
    this.audioServiceLoaded = this.loadAudioService.bind(this);
    this.loadAudioService();
  }

  loadAudioService()
  {
    this.setState({audioServiceLoaded: true});
    this.#synth = new Tone.Synth().toDestination();
    this.#part = new Tone.Part(((time, note) => {
      this.#synth.triggerAttackRelease(note, "8n", time);
    }), [[0, "C3"],["0:2", "D3"],["0:3:2", "G3"]]);

  }

  componentWillUnmount()
  {
    clearInterval(this.state.modalDisplayInterval);
  }

  componentDidMount()
  {
    // this.loadAudioService();
  }
  
  displayModal(value)
  {
    this.setState({displayModal: value});
  }

  setArpeggioObject(arpeggioObject)
  {
    this.setState({arpeggio: arpeggioObject});
    var l = this.state.requestHistory;
    l.push(arpeggioObject);
    this.setState({requestHistory: l});
    console.log(this.state);
  }

  setModalDisplayInterval()
  {
    return setInterval(() => {
      if (!this.state.displayModal)
        this.setState({ displayModal: true });
    }, 15000);
  } 

  toggleGenerateButton(value)
  {
    this.setState({generateButtonDisabled: value});
  }

  togglePlayButton(value)
  {
    this.setState({playButtonDisabled: value});
  }

  onModalExitButtonClick(event) 
  {
    this.setState({displayModal: false});
  }

  onSelect(event) 
  {
    switch (event.target.id) 
    {
      case "note":
        this.setState({selectedInput: {...this.state.selectedInput, note: event.target.value}});
        break;
      case "scale":
        this.setState({selectedInput: {...this.state.selectedInput, scale: event.target.value}});
        break;
      case "starting-string":
        this.setState({ selectedInput: { ...this.state.selectedInput, stringIndex: event.target.value}});
        this.toggleGenerateButton(true);
        break;
      case "starting-octave":
        this.setState({ selectedInput: { ...this.state.selectedInput, octave: event.target.value}});
        break;
      case "fret-note":
        this.setState({ selectedInput: { ...this.state.selectedInput, fretOrNote: event.target.value }});
        break;
      case "direction":
        this.setState({selectedInput: { ...this.state.selectedInput, direction: event.target.value }});
        break;
      default:
        break;
    }
  }

  async onGenerateArpeggio(event)
  {
    event.stopPropagation();
    event.preventDefault();
    var note= document.getElementById("note").value;
    var scale= document.getElementById("scale").value;
    var startingString= document.getElementById("starting-string").value;
    var startingOctave= document.getElementById("starting-octave").value;
    var fretOrNote= document.getElementById("fret-note").value;
    var direction= document.getElementById("direction").value;

    var arpGen = new ArpeggioGenerator(note, scale, startingString, startingOctave, direction, "HORIZONTAL", 6, "EADGBE", fretOrNote);
    this.setState({toneJSNoteList: arpGen.getToneJSNoteList()});

    var arpGenPromise = new Promise((resolve, reject) => {
      resolve(arpGen.arpeggiateScale());
    });

    arpGenPromise
    .then(result => 
    {
      var temparp = [];
      var temp = result.split("\n");
      for (var e in temp) {
        var esplit = temp[e].split(" {");
        temparp.push(esplit[0]);
      }
      this.setArpeggioObject(temparp);
    });
  }

  generateSound()
  { 
    Tone.start();
    this.#part.start(0);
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
              playButtonDisabled={this.state.playButtonDisabled}
              generateButtonDisabled={this.state.generateButtonDisabled} 
              toggleGenerateButton={this.toggleGenerateButton} 
              togglePlayButton={this.togglePlayButton}
              onGenerateArpeggio={this.onGenerateArpeggio} 
              onGenerateSound={this.generateSound}
              onSelect={this.onSelect} selectedInput={this.state.selectedInput}/>
          </div>
          <div className='output'>
            <ArpeggioOutput arpeggio={this.state.arpeggio}/>
          </div>

          {/* Tier I */}
          <div className="history">
            <HistoryOutput requestHistory={this.state.requestHistory}/>
          </div>

        </div>
        {/* style this so that its fixed at the bottom of the screen */}
        <UsersOnline /> 
      </div>
    )
  }
  
}

export default App;
