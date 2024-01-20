import util from "util";
import ______WcDiPpEbS_tNbO___mLfCxQeHwQlGjUaUuXqTyGiRiQnSsBqZnV___________bOmLfCxQeH__wQlGjUaUuXqTyGiRiQn___mLfCxQeHwQlGjUaUuXqTyGi___RiQnSsBqZ_VdLxUhKuPrUaFpKlDgAhKhOqRmBnObNzKlOiJoS___________________UaFpKlDgAhKhOqRmBnObNzKlOiJoSeJ___________u_PrUaFpKlDgA_hKhOqRmBnObNzK__________PrUaFpKlDgAhKhOqRmBnObNzK______WoNaRhFwTtEhZfXqBy_____fXqByTcUhYmZcQvWpLbXqCc_______________WoNaRhFwTt______wTtEhZfXq__ByTcUhYmZcQ_vWpLbXqCcVaCjHjWyHeR_________qByTcUhYmZcQvWpLbXqCcVaCUzSgXvLuBtUmByFrQzPaMbPqUiQgIwYsReKo_______________FrQzPaMbP_LuBtU__mByFrQzPaMbPqUiQgIwYsReKoBjGcUzNvI___XvLuBtUmByFrQz______zSgXvLuBtUmByFrQzPaMbPq_QoMtJtZmXzOtHxDfBrOwRyFcAtMsMnVoUwJlVb__wRyFcAtMsMnVoUwJl__VbTdArC____wJlVbTdA_____RyFcAtMsMnVoUwJ______RyFcAtMsMnVoUwJlVbT______DrH_____vMaDxFoIyOvCuKoQtTsKcWqXfZmGtU_________sKcWqXfZ_________OvCuKoQtTsK______cWqXfZmGtUlTkZiX________CuKoQtTsKcWqXfZmGtUlTkZ_______HdWeApAdXqHlNnNyBmZySyKtMnUcZlQlKdUvJiCtQrBaYjO__________ZlQ___lK________tMnUcZlQlKdUvJiCtQrBaYj______________ApAdXqHlNnNyBmZySyKtMnUcZlQlKdUvJiCtQrBa______________OKiYcNrZnFeNsRhEbLaRz____CdEuBwOaEdQnSiEdQnSi_____________ZnFeNsRhE_________sRhEbLaRzCdEuBwOaEdQnSi_______F___sBbHmPvPjLvDbLeYhNiTgJiCzFvXxNcTa_DbLeYhNiTgJiCzFvXxNcTaWtNiMtAk________jLvDbLeYh______eYhNiTgJiCzFvXxNcTaWtN________CmKlEqHhWxUrQyCvMiKpQvOhLdLyMiDqMhLoTpGsXmKgSiLtG________OhLd____xUrQy_______qHhWxUrQyCvMiKp______QvOhLdLyMiDqMhLoTpGsXmKgSiLt_____OhLdLyMiDqMhLoTpGs___________PlQiKbNoVyEnLrVrLtInWuQ_________yEnLrVrLtInWuQtPbZuJuQkAiObNrPgGwZsUuUaR__uQkAiObNrPgGw________PlQiKbNoVyEnLrVrLtInWuQtPbZuJuQkAiObNrP______gGwZsU_____NsBeNxOfXrCcU____vWqAbQiEiDrBlVgEcOi_________cUv_____eNxOfXrCcUvWqAbQiEiDrBlVgEcOi__________iEiDrBlVgEcOiGrAlXiXlYsH____________Bl______IxZnZhFnTeGxBkSuRuZcItHfJ___GxBkSuRuZcItHfJkUtPuZlQiXtDdHeQ________hFnTeGxBkSuRuZcItHfJkU__________BkSuRu_______________________YyTfHzOeJaBjKaLiKpQyBaBeAsXlU________YyTfHzOeJaBjKaLiK________YyTfHzOeJaBjKaLiKpQyBaBeAsXlUkUbXvHsNbWcB_______KpQyBaBeAsXlUkUbX_vHsNbWcBsMsVtOmQ_________BeA__BIuQuPxTvQyLvLaKfKdUlDjKjGlFjNwJlQo__________KdUlDjKjGlFjN_____KjGlFjNwJlQoIgZyY_______________LvLaKfKdUl_xTvQyLvLaKfKdUlDjKjGlFjNwJlQoIgZyYqOoRh____NtYrNcWwCgSoHtUq__FaEyVjNeSdQyQbMkXlHzCuDnUpJmAsOvQ____MkXlHzCuDnUpJm______HtUqFaEyVjNeSdQyQ___________t___YrNcWwCgSoHtUqFaEyVj___NeSdQyQbMkXlHz___CuDnUpJmA____________WlJtSpXuVvNhXkWeBk____FzOwGfDvLtZySpUnQvY____tSpXuVvNhXk_WeBkFzOwGfDv_____JtSpXuVvNhXkWeBkFzOwGfDvLtZyS_________pXuVvNhXkWeBkFzOwG____WeBkFzOwGfDvLtZySpUnQvYw______LUqBbIsDnSvGtNk____BnYiIkMvJfWnBeUjR_____xM_____fOuLkG________tNkBnYiIkMvJfWnBeUjRxMfOuLkGvCpAsNgU_____________WnBeUjRxMfO_________I______xRbZdZySxWqCxMuZwWuRiCzZaJsOuPq_CzZaJsOuPqWvHfFoZrIaToIiSz_________IxRbZdZySxWqCxMuZwWuRiCzZaJsOuPqW__vHfFoZrIaToI______________RbZdZySxWqCxM_______ZuBnCiFhRtSjDsMoTpJmMe_____CiFhRtSjDsMoTpJmMeDlEpTpCnAhHkHpXbIlBuFz______________hRtSjDsMo____nCiFhRtSjDsMoTpJm_______ZuBnCiFhRtSjDsMoTpJ__mMeDlEpTpCnAhH__WlKoFzPsCgLiMoUzPnEiJmUyYsXwHzPg___EiJmUyYs________CgLiMoU______zPnEiJmUyYsXwHzPgUt_____WlKoFzPsCgLiMoUzPnEiJmUyYsX_________zPsCgLiMoUzPnEiJmUyYsXwHzPgUtSyOxGpGeMpMwU_____ShXnNtMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZoG_______tMtOkSvF____eNeNnInElMsDvJaOzRfQzDmWqKuWhZoGw____________tMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZ________nNtMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZoG________zRfQzDmWqKuWhZo_____NwDhNqYjLtMwGoZyKhMzRfKvQfOpUvVlOoZeLoOoDw_________KvQfOpUvVlOo___Z______eLoOoDwF__________NqYjLtMwGoZyKhMzRfKvQfOp____tMwGoZyKhMzRfKvQfOpUvVlOoZeL_________jLt_____E from "./NUB1K0133KT.js";
import W______rE___nRmOiSqMyDqPqPuT___xOnWfHi_HwCzIuCkQyUbJqVuDrTzCtM___________MyDqPqPuTxOnWfHiHwCzIuC__kQyU____qPqPuTxOnWfH________WrGmYqXqNrCwHsTeGvIyZgEvJtAeMrEtNgErFgRnM________rGmYqXqNrCwHsTeGvIyZgEvJtAeMrEtNgEr___________y________TeGvIyZgEvJtAeMr___JtAe___________NkLxEoRkCwUpEdUqKoZqHdSqTjPuBiXzOlKsPuWhAwCuQoOs_____RkCwUpEdUqKoZqHdSqT____qHdSqTjPuBiX_zOlKsPuWhAwCu______LxEoRkCwUpEdUq____KoZqHdSqTjP____uBiXzOlKs__AvFvLgPvEnQfYqEpMfKdMiOmZwXpFhWbZnPgZvPdAvHg__________wXpFhWbZnPgZvPdAvH_________________LgPvEnQfYqEpMfKdMiOmZwXpFhWbZnPgZvPdAvHgMuPiD_______XpFhWb______KkDvKxUvLjVoXuKq_____IkCxCa__xCaFz__oXuKqIkCxCaFzQvN____dGnGlMwFsHc___oXuKqIkCxCaFzQvNdGnGlMwFsHcXdCsGtHqYtY________________qIkCxCaFzQvNdGnGlMwFsHcXdCsG______CcJaZuPzKpVjFfEvQoQuLnWy____AwAeWsAxXpDgFcLjLxF____________WyAwAeWsA__xXpDgFcLjL___VjFfEvQoQuLnWyAwAeWsAxXpDgFcLj____________QuLnWyAwAeWsAxXp______uLnWyAwA______KrHuZjHbVwEeXqYdNgIvX_yDkFlIjU____eLtVqJxTpTsOpTuI_____eJhN_________________eXqYdNgIvXyDkFlI_________ZjHbVwEeXqYdNgIvX_______________AQwNcChSnOgYcXzW_____uLjRqJhEmFqPtLtNvTrXvOuZiUtUiJdAk________SnOg____YcXzWuLjRqJhEmFqPtLtNvTrXvOuZiU__q_____________Og____________BxVwRyA____gYxEyOm__Nq______YzIkAqGwUy____UyMjEhViDmAdLnIdDePrN____________RyAgYxEyOmNqYzIkAqGwUyMjEhViDmAdLnIdDePrNt______UyMjEhVi____VaWzMkVqNfMrEiDoIjQmEt_______kVqNfMrEiDoIjQmEtJwSqRtDrUeIlTqUyZ_____RtDrUeIlT_____RtDrUeIlTqU_________aWzMkVqNfMrEiDoIjQmEtJwSqRtDrUeIlTqUyZlEeMvRmM_____________IcGnQmFyIgTkPzDpXoHwFaJpLgUlYaMeAeFwFv_____________cGnQmFyIgTkPzDpXoHwFaJpLgUlYaM____________pXoHwF___XoHwFaJpLgUlYaMeAeFwFvIsBdNgR_________cGnQm____FyIgTkPzDpXoHwFaJpLgUlYaMeAeFwFXaDdXk______LdPfZfDbUpRrHcApPeLmUsMhCrXyPwQbHePvCrIi_ZfDbUpRrHcApPeLmUsMhCrXyPwQbHePvCr______rIiU_______kLdPfZfDbUpRrHcApPeLmUsMhCrX____yPwQb___________HwFrNvDsIeHlTmAkVdDfOmLhAzYsPeRkFnR___________dDfOmLhAzYsPeRkFnRfPeJeTyQpNcA_____v______TmAkVdDfOmLhAzYsPeRkFnRfPeJeTyQ__y_________IeHlTmAkVdDfOmLhAzYsPeRkFnR______GqNwTqGrNdZzAiGtJrJmZcPnPsErGfJlUyWxMkXnRj______Pv_____________NdZzAiGtJrJ_________NwTqGrNdZz____AiGtJrJ_______qNwTqGrNdZzAiGtJrJm__KIoQiQtPwHkJmUdHgRmJiHyRrLaCbIdY__bXhPkAsNhK__________RrLaCbIdYbXhPkA_________IoQiQtPwHkJmUdHgRmJiHyRrLaCbIdYbXhPkAsNhKnEqDcTp_____QtPwHkJmUdHgRmJ_____iHyRrLaCbIdYb____RlHbIbZvCpJdUvVyRrImHuQeBmI____IqWiAl____vVyRrImHuQeBmIq________bIbZvCpJdUvVyRrImHuQeB____mIqWiAlVqT____bIbZvCpJdUvVyRrImHuQeBmIqW___________HaVrZgZeTlUoTqHaUsHaWdNnCsRvNdDjCdSpMnHbQcP_________oTqHaUsHaWdNnCsRvNdDjCdSpMnHbQ______pMnHbQcPeRt_____aVrZgZeTlUoTqHaU__sHaWdNnCsRvNdDjCdSpMnHbQcPe_____Wd______WGvXlGeY____oOyMvOtWeOhRwOiEeRgKiUdXrNqP_________oOyMvOtWeOhRwOiEeRgKiUdXrNqPqFnXcOmIiPpW______XlGeYoOyM___vOtWeOhRwOiEe___RgKiUdXrNqPqFnXcOmIiPpWmE______oOyMvOtWeOhRwOiEeR____MxQwIlEeLiYbBxHdTkR______________xQwIlEeLiYbBxHdTkRwVeOlYnGkSsDhZuQzDnWxAvBrXnMm_____eLiYbBxHdT______kRwVeOlYnGkSsDh______ZuQzDn_____LiYbBxHdTkRwVeOlYnGkSsDh_ZuQzDnWxAvBrXn__IbFmGrQvNpTfTtRnSuVnOlMaTePeGfWoGyYgIhIhOkXhPi_____SuVnOlMaTePVnOlMaTePeGf________TfTtRnSuVnOlMaTePeG______vNpTfTtRnS_____fTtRnSuVnOlMaT_____LcDiMlOoIqZhPfCvYtPqOlLdVyBpCfTzHkSoFsElFy__ZnQhS____________LcDiMlOoIqZhPfCvYtPqOlLdVyBpCf___hPfCvYtPqOlLdVyBp___CfTzHkSoFsElFy_ZnQhSjQ_______sElFyZ______KwJqXzZgKpIqArRuAwFeP____bKsVeOuIjOwBfO______________KwJqXzZgKpIqArRuAwFePbKsVeOuIjOw_____ZgKp__ZgKpIqArRuAwFePbKsVeOuIjOwBfOy_____FkEiMhBoKvYwEfCrAwDxAaBiVeIe_____McLmSmEvCyDaLe____OnFsSqB__________EiMhBoKvYwEfCrAwDxAaBiVeIeMcLmSmEvCyDaL____YwEfCrAwDxAaBiVeIeMcLmSmEvCyDaLeOnFsS_____________KvYwEfCrAwDxA______E from  "./5K47ES3.js";
import Fretboard from './Fretboard.js';

class ArpeggioGenerator extends ______WcDiPpEbS_tNbO___mLfCxQeHwQlGjUaUuXqTyGiRiQnSsBqZnV___________bOmLfCxQeH__wQlGjUaUuXqTyGiRiQn___mLfCxQeHwQlGjUaUuXqTyGi___RiQnSsBqZ_VdLxUhKuPrUaFpKlDgAhKhOqRmBnObNzKlOiJoS___________________UaFpKlDgAhKhOqRmBnObNzKlOiJoSeJ___________u_PrUaFpKlDgA_hKhOqRmBnObNzK__________PrUaFpKlDgAhKhOqRmBnObNzK______WoNaRhFwTtEhZfXqBy_____fXqByTcUhYmZcQvWpLbXqCc_______________WoNaRhFwTt______wTtEhZfXq__ByTcUhYmZcQ_vWpLbXqCcVaCjHjWyHeR_________qByTcUhYmZcQvWpLbXqCcVaCUzSgXvLuBtUmByFrQzPaMbPqUiQgIwYsReKo_______________FrQzPaMbP_LuBtU__mByFrQzPaMbPqUiQgIwYsReKoBjGcUzNvI___XvLuBtUmByFrQz______zSgXvLuBtUmByFrQzPaMbPq_QoMtJtZmXzOtHxDfBrOwRyFcAtMsMnVoUwJlVb__wRyFcAtMsMnVoUwJl__VbTdArC____wJlVbTdA_____RyFcAtMsMnVoUwJ______RyFcAtMsMnVoUwJlVbT______DrH_____vMaDxFoIyOvCuKoQtTsKcWqXfZmGtU_________sKcWqXfZ_________OvCuKoQtTsK______cWqXfZmGtUlTkZiX________CuKoQtTsKcWqXfZmGtUlTkZ_______HdWeApAdXqHlNnNyBmZySyKtMnUcZlQlKdUvJiCtQrBaYjO__________ZlQ___lK________tMnUcZlQlKdUvJiCtQrBaYj______________ApAdXqHlNnNyBmZySyKtMnUcZlQlKdUvJiCtQrBa______________OKiYcNrZnFeNsRhEbLaRz____CdEuBwOaEdQnSiEdQnSi_____________ZnFeNsRhE_________sRhEbLaRzCdEuBwOaEdQnSi_______F___sBbHmPvPjLvDbLeYhNiTgJiCzFvXxNcTa_DbLeYhNiTgJiCzFvXxNcTaWtNiMtAk________jLvDbLeYh______eYhNiTgJiCzFvXxNcTaWtN________CmKlEqHhWxUrQyCvMiKpQvOhLdLyMiDqMhLoTpGsXmKgSiLtG________OhLd____xUrQy_______qHhWxUrQyCvMiKp______QvOhLdLyMiDqMhLoTpGsXmKgSiLt_____OhLdLyMiDqMhLoTpGs___________PlQiKbNoVyEnLrVrLtInWuQ_________yEnLrVrLtInWuQtPbZuJuQkAiObNrPgGwZsUuUaR__uQkAiObNrPgGw________PlQiKbNoVyEnLrVrLtInWuQtPbZuJuQkAiObNrP______gGwZsU_____NsBeNxOfXrCcU____vWqAbQiEiDrBlVgEcOi_________cUv_____eNxOfXrCcUvWqAbQiEiDrBlVgEcOi__________iEiDrBlVgEcOiGrAlXiXlYsH____________Bl______IxZnZhFnTeGxBkSuRuZcItHfJ___GxBkSuRuZcItHfJkUtPuZlQiXtDdHeQ________hFnTeGxBkSuRuZcItHfJkU__________BkSuRu_______________________YyTfHzOeJaBjKaLiKpQyBaBeAsXlU________YyTfHzOeJaBjKaLiK________YyTfHzOeJaBjKaLiKpQyBaBeAsXlUkUbXvHsNbWcB_______KpQyBaBeAsXlUkUbX_vHsNbWcBsMsVtOmQ_________BeA__BIuQuPxTvQyLvLaKfKdUlDjKjGlFjNwJlQo__________KdUlDjKjGlFjN_____KjGlFjNwJlQoIgZyY_______________LvLaKfKdUl_xTvQyLvLaKfKdUlDjKjGlFjNwJlQoIgZyYqOoRh____NtYrNcWwCgSoHtUq__FaEyVjNeSdQyQbMkXlHzCuDnUpJmAsOvQ____MkXlHzCuDnUpJm______HtUqFaEyVjNeSdQyQ___________t___YrNcWwCgSoHtUqFaEyVj___NeSdQyQbMkXlHz___CuDnUpJmA____________WlJtSpXuVvNhXkWeBk____FzOwGfDvLtZySpUnQvY____tSpXuVvNhXk_WeBkFzOwGfDv_____JtSpXuVvNhXkWeBkFzOwGfDvLtZyS_________pXuVvNhXkWeBkFzOwG____WeBkFzOwGfDvLtZySpUnQvYw______LUqBbIsDnSvGtNk____BnYiIkMvJfWnBeUjR_____xM_____fOuLkG________tNkBnYiIkMvJfWnBeUjRxMfOuLkGvCpAsNgU_____________WnBeUjRxMfO_________I______xRbZdZySxWqCxMuZwWuRiCzZaJsOuPq_CzZaJsOuPqWvHfFoZrIaToIiSz_________IxRbZdZySxWqCxMuZwWuRiCzZaJsOuPqW__vHfFoZrIaToI______________RbZdZySxWqCxM_______ZuBnCiFhRtSjDsMoTpJmMe_____CiFhRtSjDsMoTpJmMeDlEpTpCnAhHkHpXbIlBuFz______________hRtSjDsMo____nCiFhRtSjDsMoTpJm_______ZuBnCiFhRtSjDsMoTpJ__mMeDlEpTpCnAhH__WlKoFzPsCgLiMoUzPnEiJmUyYsXwHzPg___EiJmUyYs________CgLiMoU______zPnEiJmUyYsXwHzPgUt_____WlKoFzPsCgLiMoUzPnEiJmUyYsX_________zPsCgLiMoUzPnEiJmUyYsXwHzPgUtSyOxGpGeMpMwU_____ShXnNtMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZoG_______tMtOkSvF____eNeNnInElMsDvJaOzRfQzDmWqKuWhZoGw____________tMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZ________nNtMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZoG________zRfQzDmWqKuWhZo_____NwDhNqYjLtMwGoZyKhMzRfKvQfOpUvVlOoZeLoOoDw_________KvQfOpUvVlOo___Z______eLoOoDwF__________NqYjLtMwGoZyKhMzRfKvQfOp____tMwGoZyKhMzRfKvQfOpUvVlOoZeL_________jLt_____E
{

    #toneJSNoteList = [];

    #previousString = null;
    #previousFretIndex = -1;
    #previousOctave = 0;
    #previousNote = [];

    #currentString = null;
    #currentOctave = 0;
    
    #patternRootOctave = 0;
    #patternRootFretIndex = -1;
    #patternRootStringIndex = null;
    #patternRootNote = [];

    #fretboard = null;
    #scale = null;
    #direction = "";
    #axis = "";

    constructor(root=["E"], scale="ion", stringIndex=0, octave=2, direction="ASCENDING", axis="HORIZONTAL", numberOfStrings=6, tuning="EADGBE", numberOrNote="number")
    {
        super();
        this.#fretboard = new Fretboard(22, tuning, numberOrNote);
        this.sR(root);
        this.setScale(scale);
        this.setPreviousNote(root);
        this.setCurrentOctave(octave);
        this.setPreviousOctave(0);
        this.setCurrentString(stringIndex);
        this.setPreviousString(null);
        this.sN([]);
        this.setDirection(direction);
        
    }

    [util.inspect.custom]()
    {
        return this.#fretboard.toString();
    }

    setDirection(direction)
    {
        this.#direction = direction === "ascending" ? "ASCENDING" : "DESCENDING";
    }

    setScale(scale)
    {
        this.#scale = new W______rE___nRmOiSqMyDqPqPuT___xOnWfHi_HwCzIuCkQyUbJqVuDrTzCtM___________MyDqPqPuTxOnWfHiHwCzIuC__kQyU____qPqPuTxOnWfH________WrGmYqXqNrCwHsTeGvIyZgEvJtAeMrEtNgErFgRnM________rGmYqXqNrCwHsTeGvIyZgEvJtAeMrEtNgEr___________y________TeGvIyZgEvJtAeMr___JtAe___________NkLxEoRkCwUpEdUqKoZqHdSqTjPuBiXzOlKsPuWhAwCuQoOs_____RkCwUpEdUqKoZqHdSqT____qHdSqTjPuBiX_zOlKsPuWhAwCu______LxEoRkCwUpEdUq____KoZqHdSqTjP____uBiXzOlKs__AvFvLgPvEnQfYqEpMfKdMiOmZwXpFhWbZnPgZvPdAvHg__________wXpFhWbZnPgZvPdAvH_________________LgPvEnQfYqEpMfKdMiOmZwXpFhWbZnPgZvPdAvHgMuPiD_______XpFhWb______KkDvKxUvLjVoXuKq_____IkCxCa__xCaFz__oXuKqIkCxCaFzQvN____dGnGlMwFsHc___oXuKqIkCxCaFzQvNdGnGlMwFsHcXdCsGtHqYtY________________qIkCxCaFzQvNdGnGlMwFsHcXdCsG______CcJaZuPzKpVjFfEvQoQuLnWy____AwAeWsAxXpDgFcLjLxF____________WyAwAeWsA__xXpDgFcLjL___VjFfEvQoQuLnWyAwAeWsAxXpDgFcLj____________QuLnWyAwAeWsAxXp______uLnWyAwA______KrHuZjHbVwEeXqYdNgIvX_yDkFlIjU____eLtVqJxTpTsOpTuI_____eJhN_________________eXqYdNgIvXyDkFlI_________ZjHbVwEeXqYdNgIvX_______________AQwNcChSnOgYcXzW_____uLjRqJhEmFqPtLtNvTrXvOuZiUtUiJdAk________SnOg____YcXzWuLjRqJhEmFqPtLtNvTrXvOuZiU__q_____________Og____________BxVwRyA____gYxEyOm__Nq______YzIkAqGwUy____UyMjEhViDmAdLnIdDePrN____________RyAgYxEyOmNqYzIkAqGwUyMjEhViDmAdLnIdDePrNt______UyMjEhVi____VaWzMkVqNfMrEiDoIjQmEt_______kVqNfMrEiDoIjQmEtJwSqRtDrUeIlTqUyZ_____RtDrUeIlT_____RtDrUeIlTqU_________aWzMkVqNfMrEiDoIjQmEtJwSqRtDrUeIlTqUyZlEeMvRmM_____________IcGnQmFyIgTkPzDpXoHwFaJpLgUlYaMeAeFwFv_____________cGnQmFyIgTkPzDpXoHwFaJpLgUlYaM____________pXoHwF___XoHwFaJpLgUlYaMeAeFwFvIsBdNgR_________cGnQm____FyIgTkPzDpXoHwFaJpLgUlYaMeAeFwFXaDdXk______LdPfZfDbUpRrHcApPeLmUsMhCrXyPwQbHePvCrIi_ZfDbUpRrHcApPeLmUsMhCrXyPwQbHePvCr______rIiU_______kLdPfZfDbUpRrHcApPeLmUsMhCrX____yPwQb___________HwFrNvDsIeHlTmAkVdDfOmLhAzYsPeRkFnR___________dDfOmLhAzYsPeRkFnRfPeJeTyQpNcA_____v______TmAkVdDfOmLhAzYsPeRkFnRfPeJeTyQ__y_________IeHlTmAkVdDfOmLhAzYsPeRkFnR______GqNwTqGrNdZzAiGtJrJmZcPnPsErGfJlUyWxMkXnRj______Pv_____________NdZzAiGtJrJ_________NwTqGrNdZz____AiGtJrJ_______qNwTqGrNdZzAiGtJrJm__KIoQiQtPwHkJmUdHgRmJiHyRrLaCbIdY__bXhPkAsNhK__________RrLaCbIdYbXhPkA_________IoQiQtPwHkJmUdHgRmJiHyRrLaCbIdYbXhPkAsNhKnEqDcTp_____QtPwHkJmUdHgRmJ_____iHyRrLaCbIdYb____RlHbIbZvCpJdUvVyRrImHuQeBmI____IqWiAl____vVyRrImHuQeBmIq________bIbZvCpJdUvVyRrImHuQeB____mIqWiAlVqT____bIbZvCpJdUvVyRrImHuQeBmIqW___________HaVrZgZeTlUoTqHaUsHaWdNnCsRvNdDjCdSpMnHbQcP_________oTqHaUsHaWdNnCsRvNdDjCdSpMnHbQ______pMnHbQcPeRt_____aVrZgZeTlUoTqHaU__sHaWdNnCsRvNdDjCdSpMnHbQcPe_____Wd______WGvXlGeY____oOyMvOtWeOhRwOiEeRgKiUdXrNqP_________oOyMvOtWeOhRwOiEeRgKiUdXrNqPqFnXcOmIiPpW______XlGeYoOyM___vOtWeOhRwOiEe___RgKiUdXrNqPqFnXcOmIiPpWmE______oOyMvOtWeOhRwOiEeR____MxQwIlEeLiYbBxHdTkR______________xQwIlEeLiYbBxHdTkRwVeOlYnGkSsDhZuQzDnWxAvBrXnMm_____eLiYbBxHdT______kRwVeOlYnGkSsDh______ZuQzDn_____LiYbBxHdTkRwVeOlYnGkSsDh_ZuQzDnWxAvBrXn__IbFmGrQvNpTfTtRnSuVnOlMaTePeGfWoGyYgIhIhOkXhPi_____SuVnOlMaTePVnOlMaTePeGf________TfTtRnSuVnOlMaTePeG______vNpTfTtRnS_____fTtRnSuVnOlMaT_____LcDiMlOoIqZhPfCvYtPqOlLdVyBpCfTzHkSoFsElFy__ZnQhS____________LcDiMlOoIqZhPfCvYtPqOlLdVyBpCf___hPfCvYtPqOlLdVyBp___CfTzHkSoFsElFy_ZnQhSjQ_______sElFyZ______KwJqXzZgKpIqArRuAwFeP____bKsVeOuIjOwBfO______________KwJqXzZgKpIqArRuAwFePbKsVeOuIjOw_____ZgKp__ZgKpIqArRuAwFePbKsVeOuIjOwBfOy_____FkEiMhBoKvYwEfCrAwDxAaBiVeIe_____McLmSmEvCyDaLe____OnFsSqB__________EiMhBoKvYwEfCrAwDxAaBiVeIeMcLmSmEvCyDaL____YwEfCrAwDxAaBiVeIeMcLmSmEvCyDaLeOnFsS_____________KvYwEfCrAwDxA______E(this.gR(), scale);
    }

    getScale()
    {
        return this.#scale;
    }

    setPreviousString(stringIndexOrNull)
    {
        if (stringIndexOrNull == null)
        {
            this.#previousString = null;
            this.setPreviousOctave(0);
            return null;
        }
        this.#previousString = this.#fretboard.getGuitarStringFromIndex(stringIndexOrNull);
        this.setPreviousOctave(this.#previousString.getStartingOctave());
    }

    setPreviousNote(note)
    {
        this.#previousNote = note;
    }

    setPreviousOctave(octave)
    {
        this.#previousOctave = parseInt(octave);
    }

    setPreviousFretIndex(fretIndex)
    {
        this.#previousFretIndex = parseInt(fretIndex);
    }

    setCurrentString(stringIndex)
    {
        this.#currentString = this.#fretboard.getGuitarStringFromIndex(stringIndex);
        this.setCurrentOctave(this.#currentString.getStartingOctave());
    }

    setCurrentOctave(octave)
    {
        this.#currentOctave = parseInt(octave);
    }

    clearVariables()
    {
        this.#previousString = null;
        this.#previousNote = [];
        this.#previousOctave = 0;
        this.#currentString = null;
        this.#currentOctave = 0;
    }

    /* 
    Checks if the fret board display needs to be extended.
    Extending the fretboard is determined based on if the cursor is 
    within 3 characters of half of the fretboard display length
    */
    shouldTheFretboardDisplayBeExtended()
    {
        return Math.ceil(this.#fretboard.getCursor()/2) >= (Math.floor(this.#fretboard.getFretboardDisplayLength()/2) - 3);
    }

    arpeggiateScale()
    {
        this.#patternRootNote = this.#scale.gN()[0];
        this.#patternRootStringIndex = this.#currentString.getStringIndex();
        this.#patternRootFretIndex = this.#fretboard.getGuitarStringFromIndex(this.#patternRootStringIndex).fretIndexAndOctaveFromNote(this.#patternRootNote)[1];
        this.#patternRootOctave = this.#fretboard.getGuitarStringFromIndex(this.#patternRootStringIndex).noteOctaveFromFretIndex(this.#patternRootFretIndex);

        for (const [scaleDegree, scaleNote] of Object.entries(this.#scale.gN()))
        {/* generate an 4 note arpeggio for the current scaleNote*/
            var fourNoteArpeggio = this.#scale.E__wZySvJaUjFvPxVgWkQlUvGhYqCuRnM_____________ZySvJaUjFvPxVgW______kQlUvGhYqCuRnMnAvOpNySmGuLgLcGvE_R_____aUjFvPxVgWkQlUvG______EuOcGzYbFdZwXrQdKgKnV_QdKg__KnVgZuFlQiNr______H____yYwWnFuUfAxFpDxR__________cGzYbFdZwXrQdKgKnVgZuFl________QpEgIjLpOfJaZbNkYpGhA_____zXaGvUqQpPwElPsCqYvN_________JaZbNkYpGhAzXaGvUqQpPwElPsCqYvNdR_______aZbNkYp___GhAzXaGvUqQpPwElPsCq_________pOfJaZbNkYpGhAzXaGvUqQpP______LjHgRfFtWbLeEcLhEyHdUoSfVaEeIkNkPpNhPpMxUl______Nh_____tWbLeEcLhEyHdUoSfVaEeI_______RfFtWbLeEcLhEyHdUoSfVaEeIkNkPpN_____hPpMxUlZ_____HgRfFtWbLeEcLhEyHdUoSfVaEeIkNkPpNhPpMxUlZsAcOa_______LjHgRfFtWbLeEcLhEyHdUoSfVaEeIkNkPpNh______EqYeTk__XjJgElObVmLbXsOtChXpBjLzHfNnQnGoVcDeUwIl________kXjJgElOb_VmLbXsOt____ChXpBjLzHfNnQnGo____TkXjJgElObVmLbXsOtChXpBjLzHfNnQnGoVcDeU_____VtEgZaSwHdUjIlS___gKoCuAzMbAiBfCpAxGnWzMpH____oDvU______UjIlSgKoCuAzMb_______tEgZaSwHdUjIlSgKoCuAzMbAiBfC______gKoCuAzMbAiBfCpAxGnWzMp__________AuCzCbWoZmCvIvQsSdAiQeGzVs_________CzCb__WoZmCvCvIvQsSdAiQe__GzVsMbCoCuLyIxIkZdRj_____mCvIvQs______ZmCvIvQsSdAiQeGzVsMbC_____oCuLyIxIkZdRjAqIqDr__PPmTjIlGuCuFfEdMbIgRvVrWhPxGbIwC______yDwMuFa__________Fa_______mTjIlGuCuFfEdMbIgRvVrWhPxGbIwCyDwMuFaWxQsVdSm_________bIgRvVrWhPxGbIwCyDwMuFaWx_________WsXrQzVgRnSmVbFnBqUoEkBwXgXpTnYbOjZtOsM____x_____sXrQzVgRnSmVbFnBqUoEkBwXgXpTnYbOjZtO___nBqUoEkB_______BwXgXpTnYbOjZtOs_______WsXrQzVgRnSmVbFnBqUoEkBwXgXpTnYbOjZtOsMxGmGgXcXo_RkWxGqRwWuSqEqQmSfVpRjXx_________kWx______GqRwWuSqEqQmSf___VpRjXxVyGcUvWtO______tEsFhXaIxEv_________VpRjXxVyGcUvWtOtEsFhXa__IxEv______XxVyGcUvWtOtEsFhXa______XbZmSwYzDhMbWyUqIeBmWwLw____FwO__________bZmSwYzDhMb_____bWyUqIe______BmWwLwFwOsExQuHcAd___AdRtXxAjZoKvB___YzDhMbWyUqIeBmWwLwFwOsExQuHcAdRtXxAjZoKv_________KpHkVg___GwVsFpKvWlNvIr_______vWlNvIrXzUrBiGsKv_____vIrXzUrBiGsKvEhNsPrHtRpYdYbEzA_____BiGsK__vEhNsPr_________NqEyXdLmXtBkFxDgRhCtAzUa___EeMdWkF______yXdLmXtBkFxDgRhCtAzUaEeMdWkFeI____aEeMdWkFeIiSvCvDmAf______xDgRhCtA_zUaEeMdWkFeIiSvCvDmAfOhKu___________NqEyX___PwDz_____AmVyZbMfXuTdDtUlCwNiKeByRzNdXjUrEnQpNvToGmOjI____KeByRzNdXjUrEnQpNvToGmO____________PwDzAmVyZbMfXuTdDtUlCwNiKeByRzN______dXjUrEn______QpNvToGmOj___XVnUcReGjVoMvVzCnPrZhRoUdJtMtSzRuVc__PpPiMjZjMs___Mv___VzC____nPrZhRoUdJ____oMvVzCnPrZhRoUdJtMtSzRuV__tMtSzRuVcPpPiM___________XkOcX__gOmEzBnWtYmCkBkRtOsQlNtKbV_____kBkRt_________XgOmEzBnWtYmCkBkRt_____OmEzBnWtYm____CkBkRtOsQlNtKbVxP______YmCkBkRtOsQlNtKbVxPqKgGfMaWqBhNdDfBoUxEuC______iZaWdRzMkOlFbIrKoChNdNlCqGjT_____EuCiZaWdRzMkOlFbIrKoChNdNlCqGjTy________________EuCiZaWdRzMkOlFbIrKoChNdNlCqGjTyNjRkYbNaS_______kOlFbIrKoC___________ZWeEhTdXhFxJjKzFmDxHjFr___________zFmDxHjFrCnKoYtYfOm______xJjKzFmDxHjFrCnKoYtYfOmYgPo_____________hTdXhF_____xJjKzFm___hTdXhFxJjKzFmDxHjFrCnKoYtYfOmYgPoHyBjVbQwZ____DvApHtRiCuLmPjKfOiAzMrVhP______OiAzMrVhPpAzIeDiFiUiKiZ__q_______rVhPpAzIeDiF______iFiUiKiZqNbSuS___lJ___________KfOiAz____MrVhPpAzIeDiFiUiKiZqNbSuSlJ__NqJsQtEgWlHhSiAiWmWhUaYfCoRrZxKsN______tEgWlHhSiAiWmWhUaYfCoRrZxKsNmWwYpCg__KrBdRhGbG___CgKr_____qJsQtEgWlHhSiAiWmWhUaYfCoRrZxKsN_____FpVqPuNdLuEdPyB_____gGtWkUaLgTwInJxYdPdFoWrLdJvCo__________aLgTwInJxYdPdFoWrLdJv______uNdLuEdPyBgGtWkUa___________NdLuEdPyBgGtWkUaLgTwInJxYdPdFoWrLdJvCoRo__WrL____DlRxKgAi__DcDhFrGtQlFhFmHrGvQjJbIb_AnTwFw_________hFrGtQlFhFmH____xKgAiDc______DhFrGtQlF____hFmHrGvQjJbIbAnTwFwAuKgLiGxM____________AxFpDyVjKjHcQoSaUxNcNgYfXeZqDkJgNxCzKwLcZqBuRd_____________FpDyVjKjHcQoSaUxNcNgYfXeZqDkJg_N_______SaUxNcNgYfXe__ZqDkJgNxCzKwLcZqBuRdP_____cN____gYf___XeZ___U(scaleNote);
            if (this.#direction === "DESCENDING")
            {
                fourNoteArpeggio = fourNoteArpeggio.reverse();
            }
            var arpStartStringIndex = this.#currentString.getStringIndex();
            var didWePopAndCursorPosition = [];

            for (const [arpNoteIndex, arpNote] of Object.entries(fourNoteArpeggio))
            { /*determine where to place the arpNote*/
                if (this.#fretboard.isEmpty())
                {
                    didWePopAndCursorPosition = this.#currentString.noteOctaveToFretRepresentation(arpNote, this.#currentOctave, this.#fretboard.getCursor());
                    /* add note and octave to list of notes to play using Tone.*/
                    /*this.#toneJSNoteList.push([arpNote, this.#currentOctave]);*/
                    this.setPreviousFretIndex(this.#currentString.fretIndexAndOctaveFromNote(arpNote)[1]);
                }
                else if (!this.#fretboard.isEmpty())
                {
                    var determinedFretIndex =0;
                    var determinedOctave = 0;
                    var determinedString = null;
                    var noteOctaveAndGuitarStringForNextArpNotePosition = null;
                    
                    if (this.shouldTheFretboardDisplayBeExtended())
                    {
                        this.#fretboard.extendFretboard();
                    }
                    if (arpNoteIndex == 0)
                    {
                        noteOctaveAndGuitarStringForNextArpNotePosition = this.determineStartArpNotePosition(arpNote);
                    }
                    else 
                    {
                        noteOctaveAndGuitarStringForNextArpNotePosition = this.determineNextArpNotePosition(arpNote);
                    }

                    if (noteOctaveAndGuitarStringForNextArpNotePosition[0] != -1)
                    {
                        determinedFretIndex = (noteOctaveAndGuitarStringForNextArpNotePosition[0][1]);
                        determinedOctave = (noteOctaveAndGuitarStringForNextArpNotePosition[0][0]);
                        determinedString = noteOctaveAndGuitarStringForNextArpNotePosition[1];
                        didWePopAndCursorPosition = determinedString.noteOctaveToFretRepresentation(arpNote, determinedOctave, this.#fretboard.getCursor());
                        /* add note and octave to list of notes to play using Tone.*/
                        this.#toneJSNoteList.push([arpNote, this.#currentOctave]);
                        if (didWePopAndCursorPosition[0])
                        {
                            didWePopAndCursorPosition = [];
                        }
                        this.setCurrentString(determinedString.getStringIndex());
                        this.setCurrentOctave(determinedOctave);
                        this.setPreviousFretIndex(determinedFretIndex);
                    }
                    else 
                    {
                        continue;
                    }
                }
                this.setPreviousNote(arpNote);
                this.setPreviousString(this.#currentString.getStringIndex());
                this.#fretboard.incrementCursor(4);

            }
            
            this.setCurrentString(arpStartStringIndex);
            this.setPreviousNote([]);
            this.setPreviousString(null);
            this.setPreviousFretIndex(-1);
        }
        this.evenOutFretboardDisplay();

        return this.#fretboard.toString();
    }

    evenOutFretboardDisplay()
    {
        var saveThis = {};
        for (const guitarIndex in this.#fretboard.getGuitarStringMap())
        {
            saveThis[guitarIndex] = this.#fretboard.getGuitarStringMap()[guitarIndex].getGuitarStringDisplayLength();
        }
        console.log(saveThis);

        var minimum = Math.min(...Object.values(saveThis));
        console.log(minimum);
        for (const guitarIndex in Object.keys(saveThis))
        {
            var gs = this.#fretboard.getGuitarStringFromIndex(guitarIndex);
            if (gs.getGuitarStringDisplayLength() == minimum)
            {
                //todo
            }
        }

    }

    /* Returns an array containing the determined arpeggio note's fret index, octave, and the guitar string
    index for the next note to be placed. TODO: Handle direction changes*/
    determineNextArpNotePosition(currentArpNote)
    {
        /* starting from the current guitar string index, 
        this loops through consecutive guitar string index values */
        for (var index = this.#currentString.getStringIndex(); index < this.#fretboard.getNumberOfStrings(); index++)
        {
            var determinedArpNotesFretIndexAndOctave = 
                this.#fretboard.getGuitarStringFromIndex(index).fretIndexAndOctaveFromNote(currentArpNote);
            
            var differenceFromPreviousNote = Math.abs(determinedArpNotesFretIndexAndOctave[1] - this.#previousFretIndex);
            if (differenceFromPreviousNote > 3)
            {
                continue;
            }
            else
            {
                return [determinedArpNotesFretIndexAndOctave, this.#fretboard.getGuitarStringFromIndex(index)];
            }
        } 
        return [-1,-1];
    }

    /* Returns an array containing the determined arpeggio note's fret index, octave, and the guitar string
    index for the starting note to be placed. TODO: Handle direction changes*/
    determineStartArpNotePosition(currentArpNote)
    {


        for (var index = this.#currentString.getStringIndex(); index < this.#fretboard.getNumberOfStrings(); index++)
        {
            var determinedStartingArpNotesFretIndexAndOctave = 
                this.#fretboard.getGuitarStringFromIndex(index).fretIndexAndOctaveFromNote(currentArpNote);
            
            var differenceFromPatternRoot = Math.abs(determinedStartingArpNotesFretIndexAndOctave[1] - this.#patternRootFretIndex);
            if (differenceFromPatternRoot > 3)
            {
                continue;
            }
            else
            {
                return [determinedStartingArpNotesFretIndexAndOctave, this.#fretboard.getGuitarStringFromIndex(index)];
            }
        }
        return [-1,-1];
    }

    getToneJSNoteList()
    {
        return this.#toneJSNoteList;
    }
}

export default ArpeggioGenerator;