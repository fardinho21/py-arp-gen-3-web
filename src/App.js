import './App.css';
import { Component } from 'react';
import UserInput from './components/UserInput';
import ArpeggioOutput from './components/ArpeggioOutput';
import HistoryOutput from './components/HistoryOutput.js';
import UsersOnline from './components/UsersOnline.js';
import Modal from './components/Modal';
import VpPnHjHjVyKeMfIlXvMsNeDpYpYlJp_____SeO_______________yKeMfIlXvMsNeDpYpYlJpSeOjUgEyJb____________yKeMfIlXvMsN____ZuXzVpFnOvXuIkSsYaVzJiWrIqQoWzHeSgEaIaPj___IrLf___aIaPjIrLfQiHyG___________nOvXuIkSsYaVzJiWrIqQoWzHeSgEaIaPjIrLfQiHy_______vXuIkSsYaVzJiWrIqQoWzHeSgEaIaPjIrL_zVpFnOvXuIkSsYaVzJiWrIqQoWzHeSgEaIaPjIrLfQi_____BrCgYfPhTjVfOuHsBmEbIgPxVj______BrCgYfPhTjVfOuHsBmEbIg___PxVjNbFtYxWxGhPd______g_____YfPhTjVfOuHsBmEbIgPxVjNbFtYxWxGhPdQhQ_____HsBmEbIgPxVjNbFtYxWxGhPdQhQzWmUqHeS____PnOxBiLhDhFzGlEdQqYlVmLkJmIqKvSbVaXoQlRcJeWoZ__________PnOxBiLhDhFzGlEdQqYlVmLkJmIqKvSbVaXoQlRcJeWoZaY_________KvSbVaXo___________OxBiLhDhFzGlEdQqYlVmLkJmIqKvSbVaXoQlRcJeWo___LkJmIqKvSbVaXoQlR____________X_gGwTtGcLuBdNeKjNrCmRxJqSqUoKhDhNrAhEiBiAiWgI__GcLuBdNeKjNrCmRxJqSqUoKhDhNrAhEiBi_______qSqUoKhDhNrAh_____EiBiAiWgI_____iWgIx_____AyZbXpJpOoEpQxCgFxZwZnAoYcKhDlLpDnEfEjEm______ZwZnAoYcKhDlLpDnEfEjE____DlL_________AyZbXpJpOoEpQxCgFxZw_ZnAoYcKhDlLpDnEfEjEmGpMu________ZbXpJpOoEpQxCgFxZwZnAoYcKhDlLpDnEfEjEmGpMuFjSlE_____PpVrFxAgJjMtJsNlIlWuE___pVr____FxAgJjMtJsNlIlWuEcNsErMxZbBbAyKy_______NsErMxZbBbAyKyHxFi____WuE____cNsErMxZbBbAyKyH____ZZwUfDd______FoKgWcSnPgXlHjYoQeWoCeQjPbPtWtHcNiMeJ______wUfDdFoKgWcSnPgXl__HjYoQeWoCeQjPbP____SnPgXlHjYoQeWoCeQjPbPtWtHcNiMeJhTx________________TeLhZfLfKhQhFuJmMwKxSnJ_______rMxXqZkWmBeWkKjNyKeEiL_________ZfLfKhQhFuJmMw_KxSnJrM__________TeLhZfLfKhQhF_uJmMwKxSn______FuJmMwKxSnJrMxXqZkWmBe___KsVpWxUuMsXwXlQnUa_StPdSoOqLeDjWkSmKbMiLqQyYkVs______QnUaStPdSoOqLeDjWkSmKb_______XlQnUaStPdSoOqLeDjWkSmKbMiL_____U___uMsXwXlQnUaStPdSoOqLeDjWkSmKbMiLq____NdOlYnSlUpLvMhHbD_zQuKaUgClM__uPkOfKlEfOc______________SlUpLvMhHbDzQuKaUgClMuPkOfKlEfOcXu___aUgClMuPkOfKlEfOcXuGkUf___________LvMhHbDzQuKaUgCYgDmYfLgApPiXxXvEuGsYbFa____YgDmYfLgApPiXxXvEuGsYbFaFjZxPs___xPsNeCvGrWiOjTrLcUh__Eu______GsYbFaFjZxPsNeCvGrWiO__jTrL_____YgDmYfLgApPiXxXvEuGsYbFaFjZx__QgLkOcHsCqNeYtLmXjIyPzDwJl__IqRnDuKgCvR______cHsCqNeYtLmXjIyPzDwJlIqRnDuKgCvRcQm_____OcHsCqNeYtLmXjIy___PzDwJlIqRnDuKgCv___________LkOcHsCqNeYt__LmXjIyPzDwJlIqRnDuKgCvRcQm____IfFiTvVkBmFoFhMrBvYhRqS___________RqS__________SkRoCuRxVrZbRrRxSxTyKpKzBw_______________kRoCuRxVr_______UGxEhFvRfXuNlBsHrQbMdAyFyYmAqZiKvCgOpZoLpBoDmQ__bEj________FvRfXuNlBsHrQbMdAyFyYmAqZi__MdAyFyYmAqZiKvCgOpZoLpBoDm_______________fXuNlBsHrQbMdAyFyYmAqZiKvCgOpZoLpB__o_MoLoAkVkGaMsRnQyTfPbQrBiKu___BpLgS_____yTfPbQrBiKuBpL_____________AkVkGaMsRnQyTfPb___QrBiKuBpLgS_uCuMcFgLd____________JoLuJqZlWhBtGgTaLmMdEwChTkOkQtTaJiNmLoBpZlDvXoLwE_________QtTaJiNmLoBp_____________qZlWhBtGgTaLmMdEwChTkOkQtTaJiNmLoBpZlDvXoLw__________LuJqZlWhBtGgTaLmMdEwChTkOkQtTa_________tGgTaLmMdEwChTkOkQtTaJiNmLoBpZl____PMvPsYpCdKmIs_____AfHbMpLjDwRfMnOzTjSk_____________OzTjSkBgTxAtNqMnJvIiKs_________________jDwRfMnOzTjSkBgTxAtNqMnJvIiK___dKmIsAfHbMpLj__HrNrQgDyErEpMsDsFaJxTxScBm__AfJfZyHwUhZsJdQiVoNiU________pMsDsFaJxTxScBmAfJfZyHwUhZsJdQiV_______rQgDyErEpMsDsFaJxTxScBmAfJfZyHwUhZsJdQiVoNiU______ZsJdQiVo______________MzUpWrGaYxAiQn___BxFtVyMvJuBtZbQuSqXoG_____gMjO____jZq___________YxAiQnBxFtVyMvJuBtZbQuSqXoGgMjOjZqM___FtVyMvJuBtZbQu______nBxFtVyMvJuBtZbQuSqXoGgMjOj________TaXnSfShJbBfFoEwMrOuCeArOySiRbZfYlStDqYvWgBjWd__________rOuCeArOySiRbZfY______aXnSfShJbBfFoEwMrOuCeArOySiRb__BfFoEwMrOuCeArOy_SiRbZfYlStDqYvWg____BjBbRjYxJpUqZiWjPiWxIbUhCpSkG__sOrEiN____bYjKiWnQlDj______jKiWnQlDjNjOcP_______bUhCpSkGsOrEiNbYjKiWnQlDjNjOc_______WxIbUhCpSkGsOrEiNbYjK___LpUaKwTaVfAuThWhEg______fAuThWhEgCbTdQzIeZqOiFdHtQlZoNuTbJfWfFy_O__iFd______LpUaKwTaVfAuThW_____hEgCbTdQzIeZqOiFdHtQlZoNuTbJfWf_________LpUaKwTaVfAuThWhEgCbT___dQzIeZqOiFdHtQlZoNuTbJfWfZ from "./services/nodejs-arp-gen/412P3614701R.js"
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
    this.generateSound = this.generateSound.bind(this);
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

    //generate the pattern
    var arpGen = new VpPnHjHjVyKeMfIlXvMsNeDpYpYlJp_____SeO_______________yKeMfIlXvMsNeDpYpYlJpSeOjUgEyJb____________yKeMfIlXvMsN____ZuXzVpFnOvXuIkSsYaVzJiWrIqQoWzHeSgEaIaPj___IrLf___aIaPjIrLfQiHyG___________nOvXuIkSsYaVzJiWrIqQoWzHeSgEaIaPjIrLfQiHy_______vXuIkSsYaVzJiWrIqQoWzHeSgEaIaPjIrL_zVpFnOvXuIkSsYaVzJiWrIqQoWzHeSgEaIaPjIrLfQi_____BrCgYfPhTjVfOuHsBmEbIgPxVj______BrCgYfPhTjVfOuHsBmEbIg___PxVjNbFtYxWxGhPd______g_____YfPhTjVfOuHsBmEbIgPxVjNbFtYxWxGhPdQhQ_____HsBmEbIgPxVjNbFtYxWxGhPdQhQzWmUqHeS____PnOxBiLhDhFzGlEdQqYlVmLkJmIqKvSbVaXoQlRcJeWoZ__________PnOxBiLhDhFzGlEdQqYlVmLkJmIqKvSbVaXoQlRcJeWoZaY_________KvSbVaXo___________OxBiLhDhFzGlEdQqYlVmLkJmIqKvSbVaXoQlRcJeWo___LkJmIqKvSbVaXoQlR____________X_gGwTtGcLuBdNeKjNrCmRxJqSqUoKhDhNrAhEiBiAiWgI__GcLuBdNeKjNrCmRxJqSqUoKhDhNrAhEiBi_______qSqUoKhDhNrAh_____EiBiAiWgI_____iWgIx_____AyZbXpJpOoEpQxCgFxZwZnAoYcKhDlLpDnEfEjEm______ZwZnAoYcKhDlLpDnEfEjE____DlL_________AyZbXpJpOoEpQxCgFxZw_ZnAoYcKhDlLpDnEfEjEmGpMu________ZbXpJpOoEpQxCgFxZwZnAoYcKhDlLpDnEfEjEmGpMuFjSlE_____PpVrFxAgJjMtJsNlIlWuE___pVr____FxAgJjMtJsNlIlWuEcNsErMxZbBbAyKy_______NsErMxZbBbAyKyHxFi____WuE____cNsErMxZbBbAyKyH____ZZwUfDd______FoKgWcSnPgXlHjYoQeWoCeQjPbPtWtHcNiMeJ______wUfDdFoKgWcSnPgXl__HjYoQeWoCeQjPbP____SnPgXlHjYoQeWoCeQjPbPtWtHcNiMeJhTx________________TeLhZfLfKhQhFuJmMwKxSnJ_______rMxXqZkWmBeWkKjNyKeEiL_________ZfLfKhQhFuJmMw_KxSnJrM__________TeLhZfLfKhQhF_uJmMwKxSn______FuJmMwKxSnJrMxXqZkWmBe___KsVpWxUuMsXwXlQnUa_StPdSoOqLeDjWkSmKbMiLqQyYkVs______QnUaStPdSoOqLeDjWkSmKb_______XlQnUaStPdSoOqLeDjWkSmKbMiL_____U___uMsXwXlQnUaStPdSoOqLeDjWkSmKbMiLq____NdOlYnSlUpLvMhHbD_zQuKaUgClM__uPkOfKlEfOc______________SlUpLvMhHbDzQuKaUgClMuPkOfKlEfOcXu___aUgClMuPkOfKlEfOcXuGkUf___________LvMhHbDzQuKaUgCYgDmYfLgApPiXxXvEuGsYbFa____YgDmYfLgApPiXxXvEuGsYbFaFjZxPs___xPsNeCvGrWiOjTrLcUh__Eu______GsYbFaFjZxPsNeCvGrWiO__jTrL_____YgDmYfLgApPiXxXvEuGsYbFaFjZx__QgLkOcHsCqNeYtLmXjIyPzDwJl__IqRnDuKgCvR______cHsCqNeYtLmXjIyPzDwJlIqRnDuKgCvRcQm_____OcHsCqNeYtLmXjIy___PzDwJlIqRnDuKgCv___________LkOcHsCqNeYt__LmXjIyPzDwJlIqRnDuKgCvRcQm____IfFiTvVkBmFoFhMrBvYhRqS___________RqS__________SkRoCuRxVrZbRrRxSxTyKpKzBw_______________kRoCuRxVr_______UGxEhFvRfXuNlBsHrQbMdAyFyYmAqZiKvCgOpZoLpBoDmQ__bEj________FvRfXuNlBsHrQbMdAyFyYmAqZi__MdAyFyYmAqZiKvCgOpZoLpBoDm_______________fXuNlBsHrQbMdAyFyYmAqZiKvCgOpZoLpB__o_MoLoAkVkGaMsRnQyTfPbQrBiKu___BpLgS_____yTfPbQrBiKuBpL_____________AkVkGaMsRnQyTfPb___QrBiKuBpLgS_uCuMcFgLd____________JoLuJqZlWhBtGgTaLmMdEwChTkOkQtTaJiNmLoBpZlDvXoLwE_________QtTaJiNmLoBp_____________qZlWhBtGgTaLmMdEwChTkOkQtTaJiNmLoBpZlDvXoLw__________LuJqZlWhBtGgTaLmMdEwChTkOkQtTa_________tGgTaLmMdEwChTkOkQtTaJiNmLoBpZl____PMvPsYpCdKmIs_____AfHbMpLjDwRfMnOzTjSk_____________OzTjSkBgTxAtNqMnJvIiKs_________________jDwRfMnOzTjSkBgTxAtNqMnJvIiK___dKmIsAfHbMpLj__HrNrQgDyErEpMsDsFaJxTxScBm__AfJfZyHwUhZsJdQiVoNiU________pMsDsFaJxTxScBmAfJfZyHwUhZsJdQiV_______rQgDyErEpMsDsFaJxTxScBmAfJfZyHwUhZsJdQiVoNiU______ZsJdQiVo______________MzUpWrGaYxAiQn___BxFtVyMvJuBtZbQuSqXoG_____gMjO____jZq___________YxAiQnBxFtVyMvJuBtZbQuSqXoGgMjOjZqM___FtVyMvJuBtZbQu______nBxFtVyMvJuBtZbQuSqXoGgMjOj________TaXnSfShJbBfFoEwMrOuCeArOySiRbZfYlStDqYvWgBjWd__________rOuCeArOySiRbZfY______aXnSfShJbBfFoEwMrOuCeArOySiRb__BfFoEwMrOuCeArOy_SiRbZfYlStDqYvWg____BjBbRjYxJpUqZiWjPiWxIbUhCpSkG__sOrEiN____bYjKiWnQlDj______jKiWnQlDjNjOcP_______bUhCpSkGsOrEiNbYjKiWnQlDjNjOc_______WxIbUhCpSkGsOrEiNbYjK___LpUaKwTaVfAuThWhEg______fAuThWhEgCbTdQzIeZqOiFdHtQlZoNuTbJfWfFy_O__iFd______LpUaKwTaVfAuThW_____hEgCbTdQzIeZqOiFdHtQlZoNuTbJfWf_________LpUaKwTaVfAuThWhEgCbT___dQzIeZqOiFdHtQlZoNuTbJfWfZ(note, scale, startingString, startingOctave, direction, "HORIZONTAL", 6, "EADGBE", fretOrNote);

    //grab the notes generated
    this.setState({toneJSNoteList: arpGen.getToneJSNoteList()});

    var arpGenPromise = new Promise((resolve, reject) => {
      resolve(arpGen.NfQcFsYzQrUfSu_JbI_________NfQcFsYzQrUfSuJbIvGdLrRjUzSqKnXqGp_____TgIxFf_____fSuJbIvGdLrRjUz____sYzQrUfSuJbI__vGdLrRj_____FkOtQdStBdYkGyXyOcJeTdUmApBuZiRePxDcQg________GyXyOcJeTdUmApBuZiRePxDcQgIzPwIxEtBk_______dStBdYkGyXyOcJeTdUmApBu____yXyOcJeTdUmApBuZiRePxDcQgI__z__________mApBuZiRePxDcQg_____CdFfLnVrPfQaKhCtXwFcAkSmT_____rGmEvIqPbRw__GlWrBiYkUxCpQ___________tXwFcAkSmTrGmEvIqPbRwG___________wFcAkSmTrGmEvIqPbRwGlWr__Bi_____EsHpKvPkWtDqKfBxItFkI_bYzCrLyPdGrNjSoPjFgRxTlLwYrM__________________zCrLyPdGrNj______________KfBx__________CpDaXgXrVtKpBxSgIp__ZyTeFcXcRiClQwLcFcSvQnXxZ______________ClQwLcFcSvQnXxZrJdAbG___________TeFcXcRiClQwLcFcSvQ___XiMdXoHaIcXnAsPcOlQxYwBzClLsTxOdLpTmZmQjHkEiY___xUy____________XoHaIcXnAsPcOlQxYwBzClLsTxOdLpTmZmQj__OdLpTmZmQj____dXoHaIcXnAsPcOlQxYwBzClLsTx_______oHaIcXnAsPcOlQxYwBzC__FbShNbZrTkViFuKsImJqYsLo________YsLoKqUvKl__QjDhB____FbShNbZrTkViFuKsImJqYsLoKqUvKlQjDhBsEkByPxA__________sLoKqUvK____________FuKsImJqYTJiPaIhQlDlQrGuOiGl____KxZiRrPjGyXoUdQhK____Qr____________rGuOiGlKxZiRrPjGyXoUdQhKySfCdKbOzBj____GuOiGlKxZiRrPjGyXoUdQhKySfCdKb________lQrGuOiGlKxZi__VqImZzKeFkMwYlTaItEmTlMkWbAgNeF___________aItEmTlMkWbAgNeF_______AgNeFmVnPdQsYy________lTaItEmTlMkWbAgNeFmVnPdQs______YyTdTcWhZu______FmVnPdQsYyTdTcW________zKe__KlNoHwWdKzImIaOpYsHaNhPzDhJlXoKfJpQdYzJo_________________sHaNhPzDhJlXoKfJpQdYzJoQlJq_______________oHwWdKzImIaOpYs____z__ImIaOpYEpMbAjLrPeIxAmFvYcSzOeFgNvTdVdPiWjHvRvEiXlHbZ_____NvTdVdPiWjH_____PeIxAmFvYcSzOe______FgNvTdVdPiWjHvRvEiXlHbZlGuR______SzOe_FgNvTdVdPiWjHvRvEiXlH_________TdVdP_UoByJhAhWxPsElMkAeRwAuHqVrYqUeLmApQvNaGzVqYzAvUg________ElMkAeRwAuHqVrYqUeLmApQvNaG____AeRwAuHqVrYqU_______ByJhAhWxPsElMkAeRwAuHqVrYqUeLmApQvNaGzVqY________NaGzVqYzAvUg___________YvMvFoO_oMzFeEpY________vMvFoOoMzFeEpYkNyOaAz____WgZqQkNsBmWwIwEnCmK_______YvMvFoOoMzFeEpYkNyOaAzWgZqQkNsBmWwIwEnCmKj___________vFoOoMzFeEpYkNyOaAzW__gZqQkNsBmWwIwEnCmKjWySuYiYhWeUbImNcXoGbEoBfK______nOjDlGaBrLjB_sC_____________UbImNcXoGbEoBfKnOjDlGaBrLjBsCoKhSz___________GbEoB___fKnO_____jPNpOqBnUrQeUgHuQjHpNeWoRfEq________RfEqWsHjEwUiQbMsHcCqAyJsDrW__________OqBnUrQeUgHuQjHpNeWoRfEqWsHjEwUiQbMsHc__________UrQeUgHuQjHpNeWoRfEqWsHjEwUiQbMsHcCqAyJsD___NpOqBnUrQeUgHuQjHpNeWoRfEqWsHjEwUiQbMsHcCqAyJs_PyGyFmEoIoJlYdVuRsFlHqXnMtJxZjVuVmFpVbEqU_________IoJlYdVuRsFlHqXnMtJxZjVuV___m_____ZjVuVmFpV_____yFmEo____yFmEoIoJlYdVuRsFlHqXn___NmLhEzYkBwJeLkAlJdLzCsIeSdJpRmQuQaDoFpZfMwO____________AlJdLzCsIeSdJpR_____mQuQaD___oFpZfMwOwRi__________RmQuQaDoFp__________EzYkBwJeLkAlJdLzCsIeSdJpRmQuQaDoF_________IFhUbDmRdJgPmJtWmQdT_dLrR_________________dJgPmJtW___mQdT______dLrRkWxOgEoRzSa_____dJgPmJtWm______QdTdLrRkWxOgEoRz___________ZmUjXdElCmTkEiAgWsCmTrLb_____JyI_____CmTk_______UjXdElCmTkEiAgWsCmTrLbJyIzKeVoRbAdGvMjB______bIjFpU__dElCmTkEiAgWsCmTrLbJyIz______________mTkEiAgWsCmTrLbJyIzKeVoRbAdGvMjBbIj______GdYaHmFbAkRiVrEnMjQ__________YaHmFbAkRiVrEnMjQkSyNpNfKmPo__BvJkBtQbUbWpXzWr____________RiVrEnMjQkSyNpNfKmPoB______kRiVrEnMjQkSyNpNfKmPoBvJkBtQbUbWpXzWr________jQkSyNpNfKmPoBvJkBtQbUbWpXz_____MqQpCrArHjThGqVzHdXvGtCnDoJgTnJt__CrArHjThGqVzHdXvGtCnDoJ________CrArHjThGqVzHd______XvGtCnDoJgTnJtNvIyDl______ThGqVzHdXvGtCnDoJgTnJtNvIyDlEeLaUhQ___CnDoJgTnJtNvIyDlEeLaUhQoCl_______LiKxFkKcFkOmP______bToUdPuSrHgBmJkLnObHrPlZlCjHmQkIx______KxFkKcFkOmPbToUdPuSrHgBm____JkLnOb_______________kOmPbToUdPuSrHgB_GwAcBkXvKqJeOpCeOhPvRdVlFyCiKdXcPb_BkXvKqJeOpCeOhPvRdVlFyCiKdXcPb__XvKqJeOpCeOhPvRdVlFyCiKdXcPb_______________AcBkXvKqJeOpCeOhPvRdVlFyCiKdXcPbMqE_____KdXcPbMqEmXqLo___Q());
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
    var synth = new Tone.Synth().toDestination();
    var sequence = [];

    await this.state.toneJSNoteList.map((tjs, index) => {
      var note = tjs[0].length == 2 ? tjs[0][0]:tjs[0];
      var octavestring = String(tjs[1]);
      var tosynth = note + octavestring;
      sequence.push(tosynth)
    });
    console.log(sequence);
    let now = Tone.Time();
    let currentTime = 0;
    sequence.map((note, index) => {
      synth.triggerAttackRelease(note,"8n", now + currentTime);
      currentTime+= Tone.Time("8n").toSeconds();
   });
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
