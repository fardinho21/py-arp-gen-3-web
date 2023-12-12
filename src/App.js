import './App.css';
import { useState } from 'react';
import UserInput from './components/UserInput';
import ArpeggioOutput from './components/ArpeggioOutput';
import Modal from './components/Modal';
import { BackendService } from './services/BackendService';

const App = () => 
{

  const [selectedInput, setSelectedInput] = useState({
          note:"---", 
          scale:"---",
          stringIndex:"---", 
          octave:"---", 
          fretOrNote: "---"
        })
  const [generateButtonDisabled, toggleGenerateButton] = useState(true);
  const [arpeggio, setArpeggioObject] = useState([]);
  const [displayModal, toggleModalDisplay] = useState(false)
  var modalDisplayInterval = setInterval(() => {toggleModalDisplay(true)}, 10000);

  const onModalExitButtonClick = (event) => 
  {
    // event.preventDefault()
    // event.stopPropagation()
    toggleModalDisplay(false)
  }

  const onSelect = (event) => 
  {
      console.log(event.target)
      switch (event.target.id) {
          case "note":
              setSelectedInput({...selectedInput, note: event.target.value})
              break;
          case "scale":
              setSelectedInput({...selectedInput, scale: event.target.value})
              break;
          case "starting-string":
              setSelectedInput({...selectedInput, octave: "---", stringIndex: event.target.value})
              toggleGenerateButton(true);
              break;
          case "starting-octave":
              setSelectedInput({...selectedInput, octave: event.target.value})
              break;
          case "fret-note":
              setSelectedInput({...selectedInput, fretOrNote: event.target.value});
              break;
          default:
              break;
      }
  }

  const onGenerate = (event) =>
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
            setArpeggioObject(temparp)
          })
      })
  }

  return (
    <div className="App">
      {displayModal && 
        
        <div className='modal-wrapper'>
          <Modal onModalExitButtonClick={onModalExitButtonClick}/>
        </div>
        
      }
      <h2>
        Arpeggio tab generato&#205;
      </h2>

      <div className='content'>
        <div className='input'>
          <UserInput 
            generateButtonDisabled={generateButtonDisabled} 
            toggleGenerateButton={toggleGenerateButton} 
            onGenerate={onGenerate} 
            onSelect={onSelect} selectedInput={selectedInput}/>
        </div>
        <div className='output'>
          <ArpeggioOutput arpeggio={arpeggio}/>
        </div>
      </div>

    </div>
  );
}

export default App;
