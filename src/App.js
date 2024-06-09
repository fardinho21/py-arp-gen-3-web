import './App.css';
import { Component } from 'react';
import UserInput from './components/UserInput';
import Output from './components/Output.js';
import HistoryOutput from './components/HistoryOutput.js';
import UsersOnline from './components/UsersOnline.js';
import Modal from './components/Modal';
import ArpeggioGenerator from "./services/nodejs-arp-gen/ArpeggioGenerator.js"
import * as Tone from "tone";

class App extends Component 
{

  state = {};
  #oscillator = {};
  #part = {};

  constructor(props)
  {
    super(props);
    this.state = 
    {
      selectedInput: {note:"A", direction: "ASCENDING", scale:"aeo",stringIndex:"0",octave:"2",fretOrNote:"number"},
      submitUserInputButtonDisabled: true,
      playButtonDisabled: true,
      displayModal: false,
      modalDisplayInterval: this.setModalDisplayInterval(),
      arpeggio: [],
      requestHistory: [],
      toneJSNoteList: [],
      audioServiceLoaded: false,
      selectedPage: "ATG"
    };

    this.displayModal = this.displayModal.bind(this);
    this.setArpeggioObject = this.setArpeggioObject.bind(this);
    this.setModalDisplayInterval = this.setModalDisplayInterval.bind(this);
    this.toggleGenerateButton = this.toggleGenerateButton.bind(this);
    this.togglePlayButton = this.togglePlayButton.bind(this);
    this.onModalExitButtonClick = this.onModalExitButtonClick.bind(this);
    this.onSelect = this.onSelect.bind(this);
    this.onSubmitUserInput = this.onSubmitUserInput.bind(this);
    this.generateSound = this.generateSound.bind(this);
    this.navigateToPage = this.navigateToPage.bind(this);
  }

  componentWillUnmount()
  {
    clearInterval(this.state.modalDisplayInterval);
  }

  componentDidMount()
  {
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
    this.setState({submitUserInputButtonDisabled: value});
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

  async onSubmitUserInput(event)
  {
    event.stopPropagation();
    event.preventDefault();
    var note= document.getElementById("note").value;
    var scale= document.getElementById("scale").value;
    var startingString= document.getElementById("starting-string").value;
    var startingOctave= document.getElementById("starting-octave").value;
    var fretOrNote= document.getElementById("fret-note").value;
    var direction= document.getElementById("direction").value;
    var negativeHarmony= document.getElementById("negative-harmony").checked;
    console.log(negativeHarmony);
    //generate the pattern
    var arpGen = new ArpeggioGenerator(note, scale, startingString, startingOctave, direction, "HORIZONTAL", 6, "EADGBE", fretOrNote, negativeHarmony);

    //grab the notes generated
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

  async generateSound()
  { 
    // var synth = new Tone.FMSynth().toDestination();
    var distortion = new Tone.Distortion().toDestination();
    // synth.connect(distortion);
    var sequence = [];

    await this.state.toneJSNoteList.map((tjs, index) => {
      var note = tjs[0].length == 2 ? tjs[0][0]:tjs[0];
      // console.log(note);
      var octavestring = String(tjs[1]);
      var tosynth = note + octavestring;
      sequence.push(tosynth)
    });
    // console.log(sequence);
    // let now = Tone.Time();
    let currentTime = 0;
    sequence.map((note, index) => {
      console.log(currentTime);
      var osc  = new Tone.FMOscillator(note, "sawtooth").toDestination();
      osc.partials = [1, 0.6, 0.4, 0.3, 0.2, 0.1];
      osc.connect(distortion);
      osc.start("+"+currentTime.toString());
      // osc.start();
      // synth.triggerAttackRelease(note,"8n", now + currentTime);
      currentTime+= Tone.Time("8n").toSeconds();
      osc.stop("+"+currentTime.toString());
   });
  }

  navigateToPage(event)
  {
    if (event.target.value == "ATG")
    {
      this.setState({selectedPage : event.target.value});
    }
    else if (event.target.value == "MTM")
    {
      this.setState({selectedPage: event.target.value});
    }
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
          <div className="main-title">
            {this.state.selectedPage == "ATG" && 
              <><h2>Arpeggio </h2> <h4>tab</h4> <h2>generato&#205;</h2></>}
            {this.state.selectedPage == "MTM" && 
              <><h2>Melody</h2> <h4>tab</h4> <h2>maker&#205;</h2></>}
          </div>
          <div className='nav-menu'>
            <input type="button" onClick={this.navigateToPage} value="ATG"/>
            <input type="button" onClick={this.navigateToPage} value="MTM"/> {/* Tier 1 */}
          </div>
        </div>
        
        {/* Content Start */}
        <div className='content'>
          <div className='input'>
            <UserInput 
              playButtonDisabled={this.state.playButtonDisabled}
              submitUserInputButtonDisabled={this.state.submitUserInputButtonDisabled} 
              toggleGenerateButton={this.toggleGenerateButton} 
              togglePlayButton={this.togglePlayButton}
              onSubmitUserInput={this.onSubmitUserInput} 
              onGenerateSound={this.generateSound}
              onSelect={this.onSelect} selectedInput={this.state.selectedInput}
              selectedPage={this.state.selectedPage}/>
              {/* TODO: add controls and relevant functions for MTM to UserInput */}
          </div>

          <div className='output'>
            <Output arpeggio={this.state.arpeggio}/> 
            {/* TODO: make output display chord sequences */}
          </div>

          {/* Tier I */}
          <div className="history">
            <HistoryOutput requestHistory={this.state.requestHistory}/> 
            {/* TODO: make history list-items, selectable and playable  WIP*/}
          </div>

        </div> 
        {/* Content End */}
        
        {/* style this so that its fixed at the bottom of the screen */}
        <UsersOnline /> 
      </div>
    )
  }
  
}

export default App;
