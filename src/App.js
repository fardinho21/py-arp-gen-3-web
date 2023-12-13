import './App.css';
import { Component } from 'react';
import UserInput from './components/UserInput';
import ArpeggioOutput from './components/ArpeggioOutput';
import Modal from './components/Modal';
import { BackendService } from './services/BackendService';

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
    }

    this.displayModal = this.displayModal.bind(this)
    this.setArpeggioObject = this.setArpeggioObject.bind(this)
    this.setModalDisplayInterval = this.setModalDisplayInterval.bind(this)
    this.toggleGenerateButton = this.toggleGenerateButton.bind(this)
    this.onModalExitButtonClick = this.onModalExitButtonClick.bind(this)
    this.onSelect = this.onSelect.bind(this)
    this.onGenerate = this.onGenerate.bind(this)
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
    console.log(event)
    switch (event.target.id) {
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

  onGenerate(event)
  {
      event.stopPropagation()
      event.preventDefault()

      var userInputObject = 
      {
          note: document.getElementById("note").value,
          scale: document.getElementById("scale").value,
          startingString: document.getElementById("starting-string").value,
          startingOctave: document.getElementById("starting-octave").value,
          fretOrNote: document.getElementById("fret-note").value
      }
      BackendService.submitUserInput(userInputObject)
      .then(response => 
      {
        response.json()
        .then(result =>
          {
            var temparp=[]
            var temp = result["result"].split("\n")
            for (var e in temp)
            {
              var esplit = temp[e].split(" {")
              temparp.push(esplit[0])
            }
            this.setArpeggioObject(temparp)
          })
      })
  }

  render () 
  {
    return (
      <div className="App">
        {this.state.displayModal && 
          
          <div className='modal-wrapper'>
            <Modal onModalExitButtonClick={this.onModalExitButtonClick}/>
          </div>
          
        }
        <h2>
          Arpeggio tab generato&#205;
        </h2>
  
        <div className='content'>
          <div className='input'>
            <UserInput 
              generateButtonDisabled={this.state.generateButtonDisabled} 
              toggleGenerateButton={this.toggleGenerateButton} 
              onGenerate={this.onGenerate} 
              onSelect={this.onSelect} selectedInput={this.state.selectedInput}/>
          </div>
          <div className='output'>
            <ArpeggioOutput arpeggio={this.state.arpeggio}/>
          </div>

          <div className="advertiser-space-app">
            <div className="advertiser-space-app-contents">
              ad goes here
            </div>
          </div>
        </div>
  
      </div>
    )
  }
  
}

export default App;
