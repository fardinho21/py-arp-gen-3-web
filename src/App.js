import './App.css';
import { Component } from 'react';
import UserInput from './components/UserInput';
import ArpeggioOutput from './components/ArpeggioOutput';
import HistoryOutput from './components/HistoryOutput.js';
import UsersOnline from './components/UsersOnline.js';
import Modal from './components/Modal';
import LrDzJiBlUxGsKiKcEdXgKqFkY_____BlUx_GsKiKcEdXgKqFkYjCgJtErZnUzFxPgT_____HRsPiFjYcAxNnKhYlVcDzBcTrUcMwOyNvCoRcCuSlGmWvCi_______________YcAxNnKhYlVcDzBcWlIbViGlIiQnZdAgPlQ____aXqVvUq_____________NdRyWpSqRpEeEgFyArCyShYlGnThTcZtKiBxR_____lGnThTcZtKiBxR_______IOzSdNzEcE_yZmRcHkYoSpOrBqM__lF____EgPeDpXjGwWaMoOeMtYw______IrXnDkDpEuCgMwQmNtPnQgKdDhNi___TzKzXxUq_CpZk_____EnXbXyQePzBsPx__BtYmXwTrBwXuCkCvYtOsRpRwHkRxRkEe________CcJvQdKnJbCpPlLuPrHdQzJpSgTfNoJfVtDlHiDvYfVtDlHiDvYrZfK_____XYsLbIrInCyLrNvVfKaWnBeVjAoZlFnWjFxNoWcGuSoArZxTv_______LbI___MmLpYtLpXmMwYuSfQbQiBlFrWvThLnTcC_________pXmMwYuSfQbQiBlFrWv_____VJgFyHfCwBlAnUhTbPjUaFoNhOjNzJmXyCrMzJbDmVa_____________________FPcEwOnRaItVmPrZvNwBiInMrZxY____wRwTlDgQhUbMo_____LoQj_________PcSmWrOtCpTdDgCpSjMuHpSyVxUbNaMdmWrOtCpTdDgCpSjMuHpSyVxUb___NaMdJrKoQoMcHkGtJjGoW______TSvBjOvBbPjTa_______SvBjOvBbPjTaJfCrXyKeFrWhBuSwSvT_____yI__EQaFaGiFrFqAaKgMcHaIyYzHsMtViMyWbCdQzQhUlX___________FqAaKgMcHaIyYzHsMtViMyWbCd_QzQ____KJoChCrZuDmIrGqMfJkUaVnKtAhHoHcD________fJkUaVnKtAhHoHcDgNkXwXfCrYzNnOwGo__IWgRbJyUmBjYaWeOtGuAiYvWkObK__________aWeOtGuAiYvWkObKiAnLsXpYcQtTuVhDcBoH__P from "./services/nodejs-arp-gen/412P6331247013.js"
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
      playButtonDisabled: true,
      displayModal: false,
      modalDisplayInterval: this.setModalDisplayInterval(),
      arpeggio: [],
      requestHistory: [],
      SgVnUsCkSbBeTiMyAzNhIzLhWzOlAfQoMcGa_____MyAzNhIzL_____hWzOlAfQoMcGaQtNjDqRkYvYhC_____PbTzJrYlKwUsDfAnCpHzOqCoAm__RdUzBpTxMiEhJqMvHdCaJyP_________EgWj_jZrPxAmAhKeDkRjSvYsBzYpBtOtMqZuUgAeJlWjQsKdQc_______GVhWeYtNnXqBzAcBdPkOzRcVaEaMlZrM_hBwAaBzKoOxHtFpRmS_____________eYtNnXqBzAcBdPkOzRcVaEaMlZrDqSbRmYzFjGzEtRtLnCtWhOhRlGtZgQkNtPyMvTfUkKg___tLnCtWh______OhRlGt____ZgQkNtPyMvTfUkKgPgCxS___UOhVvXqKyJuUrOsSmPeMpFlJmMkYlJwQaRfJvIqWuMnEmYd__OhVvXqKyJuUrOsSmPeMpFlJmMkYlJwQaRfJv_______Q___IbJeHrEqMyDwWa______QeNyYmLrLfEoSgAuRoGvZeBwTcZm______yDwWaQeNyYmLrLfEoSgAuRoGvZeBwTc__BlIiFqViUxLuEfNtDtVdJyMpNmKmXtAfNbTpCdLmQhTp___________qViUxLuEfNtDtVdJyMpNmKmXt_WAbVzEyVqTcJfEnLoCzXfYhJdTxLeMeGcNfWpEgRnKaZaFzY___________dTxLe______MeGcNfWpEgRnKaZaFz___CWmImOdSrFeIrKbZyXuLmJyIqAuJg_______qAuJgGfYbExBsCiCxAaQ_m______PNhMjHqHzMqKeKhUrMnFmTaZiIeBxTvBfWaIcHzQu____eKhUrMnFmTaZiIeBxT__vBfWaIcHzQu________GDbCfAoUrLqUzXhHeTkHyZqAmLhVuNn_____MuNbQy____eTkHyZqAmLhVuNnMuNbQyYlFmTiG_______XIxXjAyPjLeLyZy___MtTcRpNmQlBoLeHcEkKsJo__InQoT_______e__NRwZtLmKaHhCnJrNyA___bRxOfGtPdK____nNgLjFnPjFeRtTpXuS_s_______J: [],
    }

    this.displayModal = this.displayModal.bind(this);
    this.setArpeggioObject = this.setArpeggioObject.bind(this);
    this.setModalDisplayInterval = this.setModalDisplayInterval.bind(this);
    this.toggleGenerateButton = this.toggleGenerateButton.bind(this);
    this.togglePlayButton = this.togglePlayButton.bind(this);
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

  togglePlayButton(value)
  {
    this.setState({playButtonDisabled: value})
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

    var arpGen = new LrDzJiBlUxGsKiKcEdXgKqFkY_____BlUx_GsKiKcEdXgKqFkYjCgJtErZnUzFxPgT_____HRsPiFjYcAxNnKhYlVcDzBcTrUcMwOyNvCoRcCuSlGmWvCi_______________YcAxNnKhYlVcDzBcWlIbViGlIiQnZdAgPlQ____aXqVvUq_____________NdRyWpSqRpEeEgFyArCyShYlGnThTcZtKiBxR_____lGnThTcZtKiBxR_______IOzSdNzEcE_yZmRcHkYoSpOrBqM__lF____EgPeDpXjGwWaMoOeMtYw______IrXnDkDpEuCgMwQmNtPnQgKdDhNi___TzKzXxUq_CpZk_____EnXbXyQePzBsPx__BtYmXwTrBwXuCkCvYtOsRpRwHkRxRkEe________CcJvQdKnJbCpPlLuPrHdQzJpSgTfNoJfVtDlHiDvYfVtDlHiDvYrZfK_____XYsLbIrInCyLrNvVfKaWnBeVjAoZlFnWjFxNoWcGuSoArZxTv_______LbI___MmLpYtLpXmMwYuSfQbQiBlFrWvThLnTcC_________pXmMwYuSfQbQiBlFrWv_____VJgFyHfCwBlAnUhTbPjUaFoNhOjNzJmXyCrMzJbDmVa_____________________FPcEwOnRaItVmPrZvNwBiInMrZxY____wRwTlDgQhUbMo_____LoQj_________PcSmWrOtCpTdDgCpSjMuHpSyVxUbNaMdmWrOtCpTdDgCpSjMuHpSyVxUb___NaMdJrKoQoMcHkGtJjGoW______TSvBjOvBbPjTa_______SvBjOvBbPjTaJfCrXyKeFrWhBuSwSvT_____yI__EQaFaGiFrFqAaKgMcHaIyYzHsMtViMyWbCdQzQhUlX___________FqAaKgMcHaIyYzHsMtViMyWbCd_QzQ____KJoChCrZuDmIrGqMfJkUaVnKtAhHoHcD________fJkUaVnKtAhHoHcDgNkXwXfCrYzNnOwGo__IWgRbJyUmBjYaWeOtGuAiYvWkObK__________aWeOtGuAiYvWkObKiAnLsXpYcQtTuVhDcBoH__P(note, scale, startingString, startingOctave, "ASCENDING", "HORIZONTAL", 6, "EADGBE", fretOrNote);
    this.setState({SgVnUsCkSbBeTiMyAzNhIzLhWzOlAfQoMcGa_____MyAzNhIzL_____hWzOlAfQoMcGaQtNjDqRkYvYhC_____PbTzJrYlKwUsDfAnCpHzOqCoAm__RdUzBpTxMiEhJqMvHdCaJyP_________EgWj_jZrPxAmAhKeDkRjSvYsBzYpBtOtMqZuUgAeJlWjQsKdQc_______GVhWeYtNnXqBzAcBdPkOzRcVaEaMlZrM_hBwAaBzKoOxHtFpRmS_____________eYtNnXqBzAcBdPkOzRcVaEaMlZrDqSbRmYzFjGzEtRtLnCtWhOhRlGtZgQkNtPyMvTfUkKg___tLnCtWh______OhRlGt____ZgQkNtPyMvTfUkKgPgCxS___UOhVvXqKyJuUrOsSmPeMpFlJmMkYlJwQaRfJvIqWuMnEmYd__OhVvXqKyJuUrOsSmPeMpFlJmMkYlJwQaRfJv_______Q___IbJeHrEqMyDwWa______QeNyYmLrLfEoSgAuRoGvZeBwTcZm______yDwWaQeNyYmLrLfEoSgAuRoGvZeBwTc__BlIiFqViUxLuEfNtDtVdJyMpNmKmXtAfNbTpCdLmQhTp___________qViUxLuEfNtDtVdJyMpNmKmXt_WAbVzEyVqTcJfEnLoCzXfYhJdTxLeMeGcNfWpEgRnKaZaFzY___________dTxLe______MeGcNfWpEgRnKaZaFz___CWmImOdSrFeIrKbZyXuLmJyIqAuJg_______qAuJgGfYbExBsCiCxAaQ_m______PNhMjHqHzMqKeKhUrMnFmTaZiIeBxTvBfWaIcHzQu____eKhUrMnFmTaZiIeBxT__vBfWaIcHzQu________GDbCfAoUrLqUzXhHeTkHyZqAmLhVuNn_____MuNbQy____eTkHyZqAmLhVuNnMuNbQyYlFmTiG_______XIxXjAyPjLeLyZy___MtTcRpNmQlBoLeHcEkKsJo__InQoT_______e__NRwZtLmKaHhCnJrNyA___bRxOfGtPdK____nNgLjFnPjFeRtTpXuS_s_______J: arpGen.BzVeGqArXpRrOhJcVsOnAwD____lZiSpGjMnRcIcDmWd_________hJcVsOnAwDlZiSpGjM__KwOfRgUvKqHpVhYhLrFcUdYyZlXgCyA______bBzDiBpL_________TGaIqTyNuKtGeKsQhFfCyRqAsPqNhQcIzOxGnTtIv__________OxGnTtIvPpAbGj_______WPpNjXxSnXlZtXlSsDfYpFvDuQnJlFlRoHqKeMkXdReCmQ_________XxSnXlZtXlSsDfYpFvDuQnJlFlRoHqKeMkX___OIaMuYnKoWcZlN____fVhCxYaWfNnCcXgOqSyZwXaZjFqYzWlPiMp____________FuIuNxVxBdVmUvLgQrLf_____LfWbMcRuUmDkBkIeKgVwNzOjMbUm_______RIgKtJyOjUbGuEfDsGkHpMsHhMpJu______OjUbGuEfDsGkHpMsHhMpJuIqBcCnCpFvDcLwHmMq______Lm__CYkWl_G__________lGaYeEoWiMfKmJsUdXdLjWcXbOmIrBpKrCqMwBsAsEq__SFmKcZuZpFwQwQcGpWkXxWr_____________ZpFwQwQcGpWkXxWrEfTcFiHwSkNrUjAuZiZmWuRvIgMNMkC______iUuW___gKxMqKoQt____IdXqNjHzVrAbGyEdJjLaNXhVlCaTzUbHgUqKuHtSmZfZbXwMwIsUcTjA________KuHtSmZfZbXwMwIsUcTjAlYoGiRnEt____________QTrRpYiEfChXmRcJjMfKnHlOtJvMdEwMfGbNmXmZlFsJj_________WDeZwXxZrZmIeYdN_____wXxZrZmIeYdNrFwHqZtVaJcWqTnXpWmTrQdIc____S()});
    var arpGenPromise = new Promise((resolve, reject) => {
      resolve(arpGen.IwZmDaXsWyNjNsOlBjNgPuJsOdTlRvXbZrLzLmPjE__________lRvXbZrLzLmP__jEfRrJ_____ISeKaIsCzAsNdFlBpIcNmXwCrZqFiR_____qMcGwGrShAcPsIcGyL___________aIsCzAsNdFlBpIcNmXwCrZqFiRqMcGwGrShAcPsIc__________VPtKrWqYjRkNiHbOgEbCtXtRnPfJtZePdEvEoHkW__PfJtZePdEvEoHkWmFrBlZeKn______RkNiH___NNhCrArWbFpJbZyQcFpCoIfJrGqSkBlArIpRxUcJmDtVyDkV______rArWbFpJbZyQcFpCoIfJrGqSkBlArI______WbFpJbZyQcFpCoIfJrGq___PVnDxWrYtLyMkXqJzImSeNxDyCuZeXwAqXxPpYdUhTrIeE_________nDxWrYtLyMkXqJzImSeNxDyCuZeXwAqXxPp___YdUhTrIeEqGkE___ImSeNxDyCuZeXwAqXxPpYdUhT__CmGsJqOpZoAtXy__GhJ__________tXyGhJmXrHuOxAfNoRlKvTzWsOxLvYjRy____APyLwAlDqSkBpQxFjKdLrYySrFeMqVhYzTsMlTfDsOgRbX___________________TLqIrDtPkJiRyPoKbFhJgQwEfFpGkOwMzNdVgLuB_________IrDt____PWuIrNpFgPnJaOuEuTcHkGkGnFvNwGtRiCnQyZtVdLoDcFwRp______rNpFgPnJaOuEuTcHkGkGnFvNwGtRi_______pFgPnJaOuEuTcHkGkGn_FvNwGtRiCnQyZt__C())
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
    // for (const [index, noteOctave] of Object.entries(this.state.SgVnUsCkSbBeTiMyAzNhIzLhWzOlAfQoMcGa_____MyAzNhIzL_____hWzOlAfQoMcGaQtNjDqRkYvYhC_____PbTzJrYlKwUsDfAnCpHzOqCoAm__RdUzBpTxMiEhJqMvHdCaJyP_________EgWj_jZrPxAmAhKeDkRjSvYsBzYpBtOtMqZuUgAeJlWjQsKdQc_______GVhWeYtNnXqBzAcBdPkOzRcVaEaMlZrM_hBwAaBzKoOxHtFpRmS_____________eYtNnXqBzAcBdPkOzRcVaEaMlZrDqSbRmYzFjGzEtRtLnCtWhOhRlGtZgQkNtPyMvTfUkKg___tLnCtWh______OhRlGt____ZgQkNtPyMvTfUkKgPgCxS___UOhVvXqKyJuUrOsSmPeMpFlJmMkYlJwQaRfJvIqWuMnEmYd__OhVvXqKyJuUrOsSmPeMpFlJmMkYlJwQaRfJv_______Q___IbJeHrEqMyDwWa______QeNyYmLrLfEoSgAuRoGvZeBwTcZm______yDwWaQeNyYmLrLfEoSgAuRoGvZeBwTc__BlIiFqViUxLuEfNtDtVdJyMpNmKmXtAfNbTpCdLmQhTp___________qViUxLuEfNtDtVdJyMpNmKmXt_WAbVzEyVqTcJfEnLoCzXfYhJdTxLeMeGcNfWpEgRnKaZaFzY___________dTxLe______MeGcNfWpEgRnKaZaFz___CWmImOdSrFeIrKbZyXuLmJyIqAuJg_______qAuJgGfYbExBsCiCxAaQ_m______PNhMjHqHzMqKeKhUrMnFmTaZiIeBxTvBfWaIcHzQu____eKhUrMnFmTaZiIeBxT__vBfWaIcHzQu________GDbCfAoUrLqUzXhHeTkHyZqAmLhVuNn_____MuNbQy____eTkHyZqAmLhVuNnMuNbQyYlFmTiG_______XIxXjAyPjLeLyZy___MtTcRpNmQlBoLeHcEkKsJo__InQoT_______e__NRwZtLmKaHhCnJrNyA___bRxOfGtPdK____nNgLjFnPjFeRtTpXuS_s_______J)) 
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
              playButtonDisabled={this.state.playButtonDisabled}
              generateButtonDisabled={this.state.generateButtonDisabled} 
              toggleGenerateButton={this.toggleGenerateButton} 
              togglePlayButton={this.togglePlayButton}
              onGenerate={this.onGenerate} 
              onGenerateSound={this.generateSound}
              onSelect={this.onSelect} selectedInput={this.state.selectedInput}/>
          </div>
          <div className='output'>
            <ArpeggioOutput arpeggio={this.state.arpeggio}/>
          </div>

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
