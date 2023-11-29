import './App.css';
import UserInput from './components/UserInput';
import ArpeggioOutput from './components/ArpeggioOutput';
import { BackendService } from './services/BackendService';

function App() {
  return (
    <div className="App">
      <h2>
        Arpeggio tab generato&#205;
      </h2>

      <div className='content'>
        <div className='input'>
          <UserInput />
        </div>
        <div className='output'>
          <ArpeggioOutput />
        </div>
      </div>

    </div>
  );
}

export default App;
