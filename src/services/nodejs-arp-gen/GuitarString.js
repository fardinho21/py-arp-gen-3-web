import util from "util";
import ______WcDiPpEbS_tNbO___mLfCxQeHwQlGjUaUuXqTyGiRiQnSsBqZnV___________bOmLfCxQeH__wQlGjUaUuXqTyGiRiQn___mLfCxQeHwQlGjUaUuXqTyGi___RiQnSsBqZ_VdLxUhKuPrUaFpKlDgAhKhOqRmBnObNzKlOiJoS___________________UaFpKlDgAhKhOqRmBnObNzKlOiJoSeJ___________u_PrUaFpKlDgA_hKhOqRmBnObNzK__________PrUaFpKlDgAhKhOqRmBnObNzK______WoNaRhFwTtEhZfXqBy_____fXqByTcUhYmZcQvWpLbXqCc_______________WoNaRhFwTt______wTtEhZfXq__ByTcUhYmZcQ_vWpLbXqCcVaCjHjWyHeR_________qByTcUhYmZcQvWpLbXqCcVaCUzSgXvLuBtUmByFrQzPaMbPqUiQgIwYsReKo_______________FrQzPaMbP_LuBtU__mByFrQzPaMbPqUiQgIwYsReKoBjGcUzNvI___XvLuBtUmByFrQz______zSgXvLuBtUmByFrQzPaMbPq_QoMtJtZmXzOtHxDfBrOwRyFcAtMsMnVoUwJlVb__wRyFcAtMsMnVoUwJl__VbTdArC____wJlVbTdA_____RyFcAtMsMnVoUwJ______RyFcAtMsMnVoUwJlVbT______DrH_____vMaDxFoIyOvCuKoQtTsKcWqXfZmGtU_________sKcWqXfZ_________OvCuKoQtTsK______cWqXfZmGtUlTkZiX________CuKoQtTsKcWqXfZmGtUlTkZ_______HdWeApAdXqHlNnNyBmZySyKtMnUcZlQlKdUvJiCtQrBaYjO__________ZlQ___lK________tMnUcZlQlKdUvJiCtQrBaYj______________ApAdXqHlNnNyBmZySyKtMnUcZlQlKdUvJiCtQrBa______________OKiYcNrZnFeNsRhEbLaRz____CdEuBwOaEdQnSiEdQnSi_____________ZnFeNsRhE_________sRhEbLaRzCdEuBwOaEdQnSi_______F___sBbHmPvPjLvDbLeYhNiTgJiCzFvXxNcTa_DbLeYhNiTgJiCzFvXxNcTaWtNiMtAk________jLvDbLeYh______eYhNiTgJiCzFvXxNcTaWtN________CmKlEqHhWxUrQyCvMiKpQvOhLdLyMiDqMhLoTpGsXmKgSiLtG________OhLd____xUrQy_______qHhWxUrQyCvMiKp______QvOhLdLyMiDqMhLoTpGsXmKgSiLt_____OhLdLyMiDqMhLoTpGs___________PlQiKbNoVyEnLrVrLtInWuQ_________yEnLrVrLtInWuQtPbZuJuQkAiObNrPgGwZsUuUaR__uQkAiObNrPgGw________PlQiKbNoVyEnLrVrLtInWuQtPbZuJuQkAiObNrP______gGwZsU_____NsBeNxOfXrCcU____vWqAbQiEiDrBlVgEcOi_________cUv_____eNxOfXrCcUvWqAbQiEiDrBlVgEcOi__________iEiDrBlVgEcOiGrAlXiXlYsH____________Bl______IxZnZhFnTeGxBkSuRuZcItHfJ___GxBkSuRuZcItHfJkUtPuZlQiXtDdHeQ________hFnTeGxBkSuRuZcItHfJkU__________BkSuRu_______________________YyTfHzOeJaBjKaLiKpQyBaBeAsXlU________YyTfHzOeJaBjKaLiK________YyTfHzOeJaBjKaLiKpQyBaBeAsXlUkUbXvHsNbWcB_______KpQyBaBeAsXlUkUbX_vHsNbWcBsMsVtOmQ_________BeA__BIuQuPxTvQyLvLaKfKdUlDjKjGlFjNwJlQo__________KdUlDjKjGlFjN_____KjGlFjNwJlQoIgZyY_______________LvLaKfKdUl_xTvQyLvLaKfKdUlDjKjGlFjNwJlQoIgZyYqOoRh____NtYrNcWwCgSoHtUq__FaEyVjNeSdQyQbMkXlHzCuDnUpJmAsOvQ____MkXlHzCuDnUpJm______HtUqFaEyVjNeSdQyQ___________t___YrNcWwCgSoHtUqFaEyVj___NeSdQyQbMkXlHz___CuDnUpJmA____________WlJtSpXuVvNhXkWeBk____FzOwGfDvLtZySpUnQvY____tSpXuVvNhXk_WeBkFzOwGfDv_____JtSpXuVvNhXkWeBkFzOwGfDvLtZyS_________pXuVvNhXkWeBkFzOwG____WeBkFzOwGfDvLtZySpUnQvYw______LUqBbIsDnSvGtNk____BnYiIkMvJfWnBeUjR_____xM_____fOuLkG________tNkBnYiIkMvJfWnBeUjRxMfOuLkGvCpAsNgU_____________WnBeUjRxMfO_________I______xRbZdZySxWqCxMuZwWuRiCzZaJsOuPq_CzZaJsOuPqWvHfFoZrIaToIiSz_________IxRbZdZySxWqCxMuZwWuRiCzZaJsOuPqW__vHfFoZrIaToI______________RbZdZySxWqCxM_______ZuBnCiFhRtSjDsMoTpJmMe_____CiFhRtSjDsMoTpJmMeDlEpTpCnAhHkHpXbIlBuFz______________hRtSjDsMo____nCiFhRtSjDsMoTpJm_______ZuBnCiFhRtSjDsMoTpJ__mMeDlEpTpCnAhH__WlKoFzPsCgLiMoUzPnEiJmUyYsXwHzPg___EiJmUyYs________CgLiMoU______zPnEiJmUyYsXwHzPgUt_____WlKoFzPsCgLiMoUzPnEiJmUyYsX_________zPsCgLiMoUzPnEiJmUyYsXwHzPgUtSyOxGpGeMpMwU_____ShXnNtMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZoG_______tMtOkSvF____eNeNnInElMsDvJaOzRfQzDmWqKuWhZoGw____________tMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZ________nNtMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZoG________zRfQzDmWqKuWhZo_____NwDhNqYjLtMwGoZyKhMzRfKvQfOpUvVlOoZeLoOoDw_________KvQfOpUvVlOo___Z______eLoOoDwF__________NqYjLtMwGoZyKhMzRfKvQfOp____tMwGoZyKhMzRfKvQfOpUvVlOoZeL_________jLt_____E from "./NUB1K0133KT.js";
import AbNq__OmHvDdElKeDdCbZlGgAlPeNoTnHeDdJqFhIqAyK_______AbNqOmHvDdElKeDdCbZlGgAl______PeNoTnHeDdJq___________bZlGgAlPeNoTnHeDdJqFhIqAy________OiJmKyXwR_____lEfZdHoCwNyNzIoRhIuFuHvXrGc___EfIwBxJiYmX________RhIuFuHvX___________________XwRlEfZdHoCwNyNzIoR____hIuFuHvXrGcEfIwBxJiYmXe___HtReMhNxAhRhAbLnAeTdPgDsUzBuPoZhZpVtJcAtCm______sUzBuPoZhZpVtJ___________Bu________zBuPoZ_____hZpVtJcAtCm_Cq_____MhNxAhRhAbLnAeTdPgDsUzBuP______oZhZpVtJ__HuNjWeYkPmKeDxTpNuBtElFvHlNxNaNfEjBjDeXnS___________FvHlNxNaNfEjBjD_____eXnSrYtMqTjQ___YkPmKeDxTpNuBtElFvHlNxNaNfE___NjWeYkPmKeDxTpNuBtElFvHlNxNaNf______lFvHlNxNaNfEjBjDeXnSrYtMqTj_____BvKpGbCkXqVsKaPxOeFzVuDfPjKzEzIaWbWhAyEyTnMjYdVr______nMjYdVrI_____________KpGbCkXqVsKaPxOeFzVuDfPjKzEzIaWbWhAyEyTnMjYd_________pGbCkXqVsKaPxOeFzV______KaFhCaVyGgUtCnPaBkPtChEfCaXfVjMiKhP___________yGgU____tCnPaBkPtCh________CaVyGgUtCnPaBkPtChEfCaXfVjMiKhPr_________aFhCaVyGgUtCnPaBkPtChEfCaXfVjMiKhPrFfU___jHvOdNyVrN___GgUtCnPaBkP______KoDvKaIhQcMoLiWkVbIyWcRoZvXwMaKmFvWbG__wZtTk________WkVbIyWcRoZvXwMaKmFvWbGwZ___cMoLiWkVbIyWcRoZvXwMaKmFvW___________h___QcMoLiW___kVbIyWcRoZvXwMaKmFvWbGwZtTkXuK_______YImEuItVqYsYfEnVuXnE____dSsMgQrYdKcXvWjNzFlUnToPeDlLu___________VuXnEdSsMgQrYdKcXvWjNzFlUnToPeDlLu____YdKcXvWjNzFlUnToPeD________UuHlXdU______UxIrSqJnHoWtUvCaTvIfDiFpEeImNjJhXzYqKzVmJlU______HlXdUxIrSqJnHoWt______tU___________uHlXdUxIrSqJnHoWtUvCaTvIfDiFpEeImNjJh_________UvCaTvIfDiFpEeIm______FjKpZbYyFwWqQqEaLwWrIbIdUjHkQzTzEgZpRbCdNfGy______________EaLwWrIbIdUjHkQzTzEgZpRbCdNfGySq__bYyFwWqQqEaLwWrIbIdUjHkQzTzEgZ________LwWrIbIdU________WrTdGcSrIfFhTkNkVtUfJyHgDyBkPiYsOt______yBkPiYsOtDyCi____fFhTkNkVtUfJyHgDyBkPiYsOtDyCiPx_____yHgDyBkPiYsOtDyCiP_________PiYsOtDyCiPxFuV_________PmYhOwUaSkWdIvQtCaUgJqKuMvTrDjGhZaOaM______xNuRsIxSkAx___________UgJqKuMvTrDjGhZaOaMx___________UgJqKuMvTrDjGhZaOa_____MxNuRsIxSkA__________vTrDjGhZaOaMxNuRsIx_________JpWqWqVcGaSrNvZuHrKvCuRtKxKgI___VcGaSrNvZuHrKvCu_________pWqWqVcGaSrNvZuHrKvCuRtKxKgIkIuNnTiM________N_____aSrNvZuHrKvCuRtKxKgIkIuNnTiMuCkViRyJlO___ApMsAjBhSaUpKqOuGnH______AjBhSaUp_KqOuGnHpMiKjRuUsEnZrJtBdVpGuVcGpVt__________KqOuGn_____HpMiKjRuUs______EnZrJtBdVpGuVcGpVtWoW_____________ApMsAjBhSaUpKqOuGnHpMiKjRuUsEnZrJtBdVpGuVcGpVtWoW___WVdKcKiQoFeMyPhPyGhAgNxQsDyIeJiM_______gNxQsDyIeJiMyXlQ____________hPyGhAgNxQsDyIeJiMyXlQsU__________cKiQoFe______MyPhPy_GhAgNxQsDyIeJiMyXlQsUw_________dKcKiQoFeM___UiFsXuTdTfYqIoQaEhWcUzUqGwSjEqPsHdIyJbXoJr____________XuTdTfYqIoQaEhWcUzUqGwSjEqPsHdI__________TfYqIoQaEhWcUzUqGwSjEqPsHdIyJbXoJr_________QaEhWcUzUqGwSjEqPsHdIyJbXoJrMaOvSrY______PgAbVcHmAdRuEqBeXkVnBqFaBgVlBiJfXoVfJ___cKvHjWf_____C_______fJcKv____HjW______HmAdRuEqBeXkVnBqFaBgVlBiJfXoVf__J______cKvHjWfCfL_____QYvVdOsDdBtCfYySaQmYnCrRpTmSxLdEp____NqQoSxVuZjIe____BtTxL_____CfYySaQmYnCrRpTmSx___LdEpNqQoSxVu____ZjIeBtTx______________dBtCfYySaQmYnC____UfAsEiHtYyBeHhVyYkDwS______YkDwSlRiFdUsKzPiJaDoJxYqNe_________HtYyBeHhVyYkDwSl__sEiHtYy___________YyBeHhVyYkDwSlRiFdUsKzPiJaDoJxYqNe_______HtYy___MrNkNtSyWbIpVh______KhNj______yWbIpVhKhNjLoXgQnEqAvDdQmNxUoTi___bIpVhKhNjLoXgQnEqAvDdQmNxUoTiCt_____nEqAvDdQmNxU__________yWbIpVhKhNjL______PuYuBt___________PjJjB_____gFsU______oFyCmLtSrHnKuRq_____TsDiUaZfQlDqKy_________uRqTsDiUaZfQlDqKyKj__________JjBgFsUoFyCmLtSr______TdLpVxUtDwPqUvIpGyUcYhQjBdSfKtLwJgTnHlGxBlBgRg_________UcYhQjBdSfKtLwJgTnHlGxBlB_____qUvIpGyUcYhQjBdSfK__tLw_____yUcYhQjBdSfKtLwJgTn______qUvIpGyUcYhQjBdSfK__________UtDwPqUvIpGyUcYhQjBdSfKtLwJ__RiXoTbQhNjEeYfUkSyIqVcDgJpKrYtOsOcXzAkWpNa______RiXoTbQhNjEeYfUkSyIqVcDgJpKr__EeYfUkSy___IqVcDgJpKrYtOsOcXzAkWp__________oTbQhNjEeYfUkSyIqVcDgJ______A from "./M073.js";

class GuitarString extends ______WcDiPpEbS_tNbO___mLfCxQeHwQlGjUaUuXqTyGiRiQnSsBqZnV___________bOmLfCxQeH__wQlGjUaUuXqTyGiRiQn___mLfCxQeHwQlGjUaUuXqTyGi___RiQnSsBqZ_VdLxUhKuPrUaFpKlDgAhKhOqRmBnObNzKlOiJoS___________________UaFpKlDgAhKhOqRmBnObNzKlOiJoSeJ___________u_PrUaFpKlDgA_hKhOqRmBnObNzK__________PrUaFpKlDgAhKhOqRmBnObNzK______WoNaRhFwTtEhZfXqBy_____fXqByTcUhYmZcQvWpLbXqCc_______________WoNaRhFwTt______wTtEhZfXq__ByTcUhYmZcQ_vWpLbXqCcVaCjHjWyHeR_________qByTcUhYmZcQvWpLbXqCcVaCUzSgXvLuBtUmByFrQzPaMbPqUiQgIwYsReKo_______________FrQzPaMbP_LuBtU__mByFrQzPaMbPqUiQgIwYsReKoBjGcUzNvI___XvLuBtUmByFrQz______zSgXvLuBtUmByFrQzPaMbPq_QoMtJtZmXzOtHxDfBrOwRyFcAtMsMnVoUwJlVb__wRyFcAtMsMnVoUwJl__VbTdArC____wJlVbTdA_____RyFcAtMsMnVoUwJ______RyFcAtMsMnVoUwJlVbT______DrH_____vMaDxFoIyOvCuKoQtTsKcWqXfZmGtU_________sKcWqXfZ_________OvCuKoQtTsK______cWqXfZmGtUlTkZiX________CuKoQtTsKcWqXfZmGtUlTkZ_______HdWeApAdXqHlNnNyBmZySyKtMnUcZlQlKdUvJiCtQrBaYjO__________ZlQ___lK________tMnUcZlQlKdUvJiCtQrBaYj______________ApAdXqHlNnNyBmZySyKtMnUcZlQlKdUvJiCtQrBa______________OKiYcNrZnFeNsRhEbLaRz____CdEuBwOaEdQnSiEdQnSi_____________ZnFeNsRhE_________sRhEbLaRzCdEuBwOaEdQnSi_______F___sBbHmPvPjLvDbLeYhNiTgJiCzFvXxNcTa_DbLeYhNiTgJiCzFvXxNcTaWtNiMtAk________jLvDbLeYh______eYhNiTgJiCzFvXxNcTaWtN________CmKlEqHhWxUrQyCvMiKpQvOhLdLyMiDqMhLoTpGsXmKgSiLtG________OhLd____xUrQy_______qHhWxUrQyCvMiKp______QvOhLdLyMiDqMhLoTpGsXmKgSiLt_____OhLdLyMiDqMhLoTpGs___________PlQiKbNoVyEnLrVrLtInWuQ_________yEnLrVrLtInWuQtPbZuJuQkAiObNrPgGwZsUuUaR__uQkAiObNrPgGw________PlQiKbNoVyEnLrVrLtInWuQtPbZuJuQkAiObNrP______gGwZsU_____NsBeNxOfXrCcU____vWqAbQiEiDrBlVgEcOi_________cUv_____eNxOfXrCcUvWqAbQiEiDrBlVgEcOi__________iEiDrBlVgEcOiGrAlXiXlYsH____________Bl______IxZnZhFnTeGxBkSuRuZcItHfJ___GxBkSuRuZcItHfJkUtPuZlQiXtDdHeQ________hFnTeGxBkSuRuZcItHfJkU__________BkSuRu_______________________YyTfHzOeJaBjKaLiKpQyBaBeAsXlU________YyTfHzOeJaBjKaLiK________YyTfHzOeJaBjKaLiKpQyBaBeAsXlUkUbXvHsNbWcB_______KpQyBaBeAsXlUkUbX_vHsNbWcBsMsVtOmQ_________BeA__BIuQuPxTvQyLvLaKfKdUlDjKjGlFjNwJlQo__________KdUlDjKjGlFjN_____KjGlFjNwJlQoIgZyY_______________LvLaKfKdUl_xTvQyLvLaKfKdUlDjKjGlFjNwJlQoIgZyYqOoRh____NtYrNcWwCgSoHtUq__FaEyVjNeSdQyQbMkXlHzCuDnUpJmAsOvQ____MkXlHzCuDnUpJm______HtUqFaEyVjNeSdQyQ___________t___YrNcWwCgSoHtUqFaEyVj___NeSdQyQbMkXlHz___CuDnUpJmA____________WlJtSpXuVvNhXkWeBk____FzOwGfDvLtZySpUnQvY____tSpXuVvNhXk_WeBkFzOwGfDv_____JtSpXuVvNhXkWeBkFzOwGfDvLtZyS_________pXuVvNhXkWeBkFzOwG____WeBkFzOwGfDvLtZySpUnQvYw______LUqBbIsDnSvGtNk____BnYiIkMvJfWnBeUjR_____xM_____fOuLkG________tNkBnYiIkMvJfWnBeUjRxMfOuLkGvCpAsNgU_____________WnBeUjRxMfO_________I______xRbZdZySxWqCxMuZwWuRiCzZaJsOuPq_CzZaJsOuPqWvHfFoZrIaToIiSz_________IxRbZdZySxWqCxMuZwWuRiCzZaJsOuPqW__vHfFoZrIaToI______________RbZdZySxWqCxM_______ZuBnCiFhRtSjDsMoTpJmMe_____CiFhRtSjDsMoTpJmMeDlEpTpCnAhHkHpXbIlBuFz______________hRtSjDsMo____nCiFhRtSjDsMoTpJm_______ZuBnCiFhRtSjDsMoTpJ__mMeDlEpTpCnAhH__WlKoFzPsCgLiMoUzPnEiJmUyYsXwHzPg___EiJmUyYs________CgLiMoU______zPnEiJmUyYsXwHzPgUt_____WlKoFzPsCgLiMoUzPnEiJmUyYsX_________zPsCgLiMoUzPnEiJmUyYsXwHzPgUtSyOxGpGeMpMwU_____ShXnNtMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZoG_______tMtOkSvF____eNeNnInElMsDvJaOzRfQzDmWqKuWhZoGw____________tMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZ________nNtMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZoG________zRfQzDmWqKuWhZo_____NwDhNqYjLtMwGoZyKhMzRfKvQfOpUvVlOoZeLoOoDw_________KvQfOpUvVlOo___Z______eLoOoDwF__________NqYjLtMwGoZyKhMzRfKvQfOp____tMwGoZyKhMzRfKvQfOpUvVlOoZeL_________jLt_____E
{
    #octaveRange = {};
    #fretboardText = [];
    #stringIndex = 0;
    #frets = 22;
    #didWePop  = false;
    #numberOrNote = "number";

    constructor(root=["E"], frets =22, octaveRange=[2,3,4], stringIndex=0, numberOrNote="number")
    {
        super();
        this.#frets = frets;
        this.#stringIndex = stringIndex;
        this.#numberOrNote = numberOrNote;
        this.setRoot(root);
        this.setOctaveRange(octaveRange);
        this.#fretboardText = "-.".repeat(frets*2).split(".");
        this.#fretboardText.pop();
        this.generateNotes();
    }
    
    toString()
    {
        return `${this.getRoot()}(${this.#stringIndex})|${this.#fretboardText.join("")} ${JSON.stringify(this.#octaveRange)}`;
    }

    getGuitarStringDisplayLength()
    {
        return this.#fretboardText.length;
    }

    [util.inspect.custom]()
    {
        return this.toString();
    }

    generateNotes()
    {
        var start = this.findChromaticIndex(this.getRoot());
        var notesSubset = [];
        for (var i = start; i <= start+this.#frets; i++)
        {
            notesSubset.push(AbNq__OmHvDdElKeDdCbZlGgAlPeNoTnHeDdJqFhIqAyK_______AbNqOmHvDdElKeDdCbZlGgAl______PeNoTnHeDdJq___________bZlGgAlPeNoTnHeDdJqFhIqAy________OiJmKyXwR_____lEfZdHoCwNyNzIoRhIuFuHvXrGc___EfIwBxJiYmX________RhIuFuHvX___________________XwRlEfZdHoCwNyNzIoR____hIuFuHvXrGcEfIwBxJiYmXe___HtReMhNxAhRhAbLnAeTdPgDsUzBuPoZhZpVtJcAtCm______sUzBuPoZhZpVtJ___________Bu________zBuPoZ_____hZpVtJcAtCm_Cq_____MhNxAhRhAbLnAeTdPgDsUzBuP______oZhZpVtJ__HuNjWeYkPmKeDxTpNuBtElFvHlNxNaNfEjBjDeXnS___________FvHlNxNaNfEjBjD_____eXnSrYtMqTjQ___YkPmKeDxTpNuBtElFvHlNxNaNfE___NjWeYkPmKeDxTpNuBtElFvHlNxNaNf______lFvHlNxNaNfEjBjDeXnSrYtMqTj_____BvKpGbCkXqVsKaPxOeFzVuDfPjKzEzIaWbWhAyEyTnMjYdVr______nMjYdVrI_____________KpGbCkXqVsKaPxOeFzVuDfPjKzEzIaWbWhAyEyTnMjYd_________pGbCkXqVsKaPxOeFzV______KaFhCaVyGgUtCnPaBkPtChEfCaXfVjMiKhP___________yGgU____tCnPaBkPtCh________CaVyGgUtCnPaBkPtChEfCaXfVjMiKhPr_________aFhCaVyGgUtCnPaBkPtChEfCaXfVjMiKhPrFfU___jHvOdNyVrN___GgUtCnPaBkP______KoDvKaIhQcMoLiWkVbIyWcRoZvXwMaKmFvWbG__wZtTk________WkVbIyWcRoZvXwMaKmFvWbGwZ___cMoLiWkVbIyWcRoZvXwMaKmFvW___________h___QcMoLiW___kVbIyWcRoZvXwMaKmFvWbGwZtTkXuK_______YImEuItVqYsYfEnVuXnE____dSsMgQrYdKcXvWjNzFlUnToPeDlLu___________VuXnEdSsMgQrYdKcXvWjNzFlUnToPeDlLu____YdKcXvWjNzFlUnToPeD________UuHlXdU______UxIrSqJnHoWtUvCaTvIfDiFpEeImNjJhXzYqKzVmJlU______HlXdUxIrSqJnHoWt______tU___________uHlXdUxIrSqJnHoWtUvCaTvIfDiFpEeImNjJh_________UvCaTvIfDiFpEeIm______FjKpZbYyFwWqQqEaLwWrIbIdUjHkQzTzEgZpRbCdNfGy______________EaLwWrIbIdUjHkQzTzEgZpRbCdNfGySq__bYyFwWqQqEaLwWrIbIdUjHkQzTzEgZ________LwWrIbIdU________WrTdGcSrIfFhTkNkVtUfJyHgDyBkPiYsOt______yBkPiYsOtDyCi____fFhTkNkVtUfJyHgDyBkPiYsOtDyCiPx_____yHgDyBkPiYsOtDyCiP_________PiYsOtDyCiPxFuV_________PmYhOwUaSkWdIvQtCaUgJqKuMvTrDjGhZaOaM______xNuRsIxSkAx___________UgJqKuMvTrDjGhZaOaMx___________UgJqKuMvTrDjGhZaOa_____MxNuRsIxSkA__________vTrDjGhZaOaMxNuRsIx_________JpWqWqVcGaSrNvZuHrKvCuRtKxKgI___VcGaSrNvZuHrKvCu_________pWqWqVcGaSrNvZuHrKvCuRtKxKgIkIuNnTiM________N_____aSrNvZuHrKvCuRtKxKgIkIuNnTiMuCkViRyJlO___ApMsAjBhSaUpKqOuGnH______AjBhSaUp_KqOuGnHpMiKjRuUsEnZrJtBdVpGuVcGpVt__________KqOuGn_____HpMiKjRuUs______EnZrJtBdVpGuVcGpVtWoW_____________ApMsAjBhSaUpKqOuGnHpMiKjRuUsEnZrJtBdVpGuVcGpVtWoW___WVdKcKiQoFeMyPhPyGhAgNxQsDyIeJiM_______gNxQsDyIeJiMyXlQ____________hPyGhAgNxQsDyIeJiMyXlQsU__________cKiQoFe______MyPhPy_GhAgNxQsDyIeJiMyXlQsUw_________dKcKiQoFeM___UiFsXuTdTfYqIoQaEhWcUzUqGwSjEqPsHdIyJbXoJr____________XuTdTfYqIoQaEhWcUzUqGwSjEqPsHdI__________TfYqIoQaEhWcUzUqGwSjEqPsHdIyJbXoJr_________QaEhWcUzUqGwSjEqPsHdIyJbXoJrMaOvSrY______PgAbVcHmAdRuEqBeXkVnBqFaBgVlBiJfXoVfJ___cKvHjWf_____C_______fJcKv____HjW______HmAdRuEqBeXkVnBqFaBgVlBiJfXoVf__J______cKvHjWfCfL_____QYvVdOsDdBtCfYySaQmYnCrRpTmSxLdEp____NqQoSxVuZjIe____BtTxL_____CfYySaQmYnCrRpTmSx___LdEpNqQoSxVu____ZjIeBtTx______________dBtCfYySaQmYnC____UfAsEiHtYyBeHhVyYkDwS______YkDwSlRiFdUsKzPiJaDoJxYqNe_________HtYyBeHhVyYkDwSl__sEiHtYy___________YyBeHhVyYkDwSlRiFdUsKzPiJaDoJxYqNe_______HtYy___MrNkNtSyWbIpVh______KhNj______yWbIpVhKhNjLoXgQnEqAvDdQmNxUoTi___bIpVhKhNjLoXgQnEqAvDdQmNxUoTiCt_____nEqAvDdQmNxU__________yWbIpVhKhNjL______PuYuBt___________PjJjB_____gFsU______oFyCmLtSrHnKuRq_____TsDiUaZfQlDqKy_________uRqTsDiUaZfQlDqKyKj__________JjBgFsUoFyCmLtSr______TdLpVxUtDwPqUvIpGyUcYhQjBdSfKtLwJgTnHlGxBlBgRg_________UcYhQjBdSfKtLwJgTnHlGxBlB_____qUvIpGyUcYhQjBdSfK__tLw_____yUcYhQjBdSfKtLwJgTn______qUvIpGyUcYhQjBdSfK__________UtDwPqUvIpGyUcYhQjBdSfKtLwJ__RiXoTbQhNjEeYfUkSyIqVcDgJpKrYtOsOcXzAkWpNa______RiXoTbQhNjEeYfUkSyIqVcDgJpKr__EeYfUkSy___IqVcDgJpKrYtOsOcXzAkWp__________oTbQhNjEeYfUkSyIqVcDgJ______A[i % AbNq__OmHvDdElKeDdCbZlGgAlPeNoTnHeDdJqFhIqAyK_______AbNqOmHvDdElKeDdCbZlGgAl______PeNoTnHeDdJq___________bZlGgAlPeNoTnHeDdJqFhIqAy________OiJmKyXwR_____lEfZdHoCwNyNzIoRhIuFuHvXrGc___EfIwBxJiYmX________RhIuFuHvX___________________XwRlEfZdHoCwNyNzIoR____hIuFuHvXrGcEfIwBxJiYmXe___HtReMhNxAhRhAbLnAeTdPgDsUzBuPoZhZpVtJcAtCm______sUzBuPoZhZpVtJ___________Bu________zBuPoZ_____hZpVtJcAtCm_Cq_____MhNxAhRhAbLnAeTdPgDsUzBuP______oZhZpVtJ__HuNjWeYkPmKeDxTpNuBtElFvHlNxNaNfEjBjDeXnS___________FvHlNxNaNfEjBjD_____eXnSrYtMqTjQ___YkPmKeDxTpNuBtElFvHlNxNaNfE___NjWeYkPmKeDxTpNuBtElFvHlNxNaNf______lFvHlNxNaNfEjBjDeXnSrYtMqTj_____BvKpGbCkXqVsKaPxOeFzVuDfPjKzEzIaWbWhAyEyTnMjYdVr______nMjYdVrI_____________KpGbCkXqVsKaPxOeFzVuDfPjKzEzIaWbWhAyEyTnMjYd_________pGbCkXqVsKaPxOeFzV______KaFhCaVyGgUtCnPaBkPtChEfCaXfVjMiKhP___________yGgU____tCnPaBkPtCh________CaVyGgUtCnPaBkPtChEfCaXfVjMiKhPr_________aFhCaVyGgUtCnPaBkPtChEfCaXfVjMiKhPrFfU___jHvOdNyVrN___GgUtCnPaBkP______KoDvKaIhQcMoLiWkVbIyWcRoZvXwMaKmFvWbG__wZtTk________WkVbIyWcRoZvXwMaKmFvWbGwZ___cMoLiWkVbIyWcRoZvXwMaKmFvW___________h___QcMoLiW___kVbIyWcRoZvXwMaKmFvWbGwZtTkXuK_______YImEuItVqYsYfEnVuXnE____dSsMgQrYdKcXvWjNzFlUnToPeDlLu___________VuXnEdSsMgQrYdKcXvWjNzFlUnToPeDlLu____YdKcXvWjNzFlUnToPeD________UuHlXdU______UxIrSqJnHoWtUvCaTvIfDiFpEeImNjJhXzYqKzVmJlU______HlXdUxIrSqJnHoWt______tU___________uHlXdUxIrSqJnHoWtUvCaTvIfDiFpEeImNjJh_________UvCaTvIfDiFpEeIm______FjKpZbYyFwWqQqEaLwWrIbIdUjHkQzTzEgZpRbCdNfGy______________EaLwWrIbIdUjHkQzTzEgZpRbCdNfGySq__bYyFwWqQqEaLwWrIbIdUjHkQzTzEgZ________LwWrIbIdU________WrTdGcSrIfFhTkNkVtUfJyHgDyBkPiYsOt______yBkPiYsOtDyCi____fFhTkNkVtUfJyHgDyBkPiYsOtDyCiPx_____yHgDyBkPiYsOtDyCiP_________PiYsOtDyCiPxFuV_________PmYhOwUaSkWdIvQtCaUgJqKuMvTrDjGhZaOaM______xNuRsIxSkAx___________UgJqKuMvTrDjGhZaOaMx___________UgJqKuMvTrDjGhZaOa_____MxNuRsIxSkA__________vTrDjGhZaOaMxNuRsIx_________JpWqWqVcGaSrNvZuHrKvCuRtKxKgI___VcGaSrNvZuHrKvCu_________pWqWqVcGaSrNvZuHrKvCuRtKxKgIkIuNnTiM________N_____aSrNvZuHrKvCuRtKxKgIkIuNnTiMuCkViRyJlO___ApMsAjBhSaUpKqOuGnH______AjBhSaUp_KqOuGnHpMiKjRuUsEnZrJtBdVpGuVcGpVt__________KqOuGn_____HpMiKjRuUs______EnZrJtBdVpGuVcGpVtWoW_____________ApMsAjBhSaUpKqOuGnHpMiKjRuUsEnZrJtBdVpGuVcGpVtWoW___WVdKcKiQoFeMyPhPyGhAgNxQsDyIeJiM_______gNxQsDyIeJiMyXlQ____________hPyGhAgNxQsDyIeJiMyXlQsU__________cKiQoFe______MyPhPy_GhAgNxQsDyIeJiMyXlQsUw_________dKcKiQoFeM___UiFsXuTdTfYqIoQaEhWcUzUqGwSjEqPsHdIyJbXoJr____________XuTdTfYqIoQaEhWcUzUqGwSjEqPsHdI__________TfYqIoQaEhWcUzUqGwSjEqPsHdIyJbXoJr_________QaEhWcUzUqGwSjEqPsHdIyJbXoJrMaOvSrY______PgAbVcHmAdRuEqBeXkVnBqFaBgVlBiJfXoVfJ___cKvHjWf_____C_______fJcKv____HjW______HmAdRuEqBeXkVnBqFaBgVlBiJfXoVf__J______cKvHjWfCfL_____QYvVdOsDdBtCfYySaQmYnCrRpTmSxLdEp____NqQoSxVuZjIe____BtTxL_____CfYySaQmYnCrRpTmSx___LdEpNqQoSxVu____ZjIeBtTx______________dBtCfYySaQmYnC____UfAsEiHtYyBeHhVyYkDwS______YkDwSlRiFdUsKzPiJaDoJxYqNe_________HtYyBeHhVyYkDwSl__sEiHtYy___________YyBeHhVyYkDwSlRiFdUsKzPiJaDoJxYqNe_______HtYy___MrNkNtSyWbIpVh______KhNj______yWbIpVhKhNjLoXgQnEqAvDdQmNxUoTi___bIpVhKhNjLoXgQnEqAvDdQmNxUoTiCt_____nEqAvDdQmNxU__________yWbIpVhKhNjL______PuYuBt___________PjJjB_____gFsU______oFyCmLtSrHnKuRq_____TsDiUaZfQlDqKy_________uRqTsDiUaZfQlDqKyKj__________JjBgFsUoFyCmLtSr______TdLpVxUtDwPqUvIpGyUcYhQjBdSfKtLwJgTnHlGxBlBgRg_________UcYhQjBdSfKtLwJgTnHlGxBlB_____qUvIpGyUcYhQjBdSfK__tLw_____yUcYhQjBdSfKtLwJgTn______qUvIpGyUcYhQjBdSfK__________UtDwPqUvIpGyUcYhQjBdSfKtLwJ__RiXoTbQhNjEeYfUkSyIqVcDgJpKrYtOsOcXzAkWpNa______RiXoTbQhNjEeYfUkSyIqVcDgJpKr__EeYfUkSy___IqVcDgJpKrYtOsOcXzAkWp__________oTbQhNjEeYfUkSyIqVcDgJ______A.length]);
        }
        this.setNotes(notesSubset);
    }

    getLengthOfFretboardText()
    {
        return this.#fretboardText.length;
    }

    getStringIndex()
    {
        return this.#stringIndex;
    }

    getStartingOctave()
    {
        return Object.keys(this.#octaveRange)[0];
    }

    determineOctaveEnd(octaveStartingFretIndex)
    {
        return octaveStartingFretIndex+12 < this.#frets ? octaveStartingFretIndex + 12 : (octaveStartingFretIndex+12) - (octaveStartingFretIndex + 12) % this.#frets;
    }

    setOctaveRange(octRange)
    {
        try
        {
            var octaveStartingFretIndex = 0;
            var halfStepsToNextOctave = this.getHalfStepsToNextOctaveOfC(this.getRoot());

            for (var octave of octRange)
            {
                if (!octaveStartingFretIndex)
                {
                    var temp = [...Array(halfStepsToNextOctave).keys()];
                    temp = temp.map(temp_e => temp_e + octaveStartingFretIndex);
                    this.#octaveRange[parseInt(octave)] = temp;
                    octaveStartingFretIndex=halfStepsToNextOctave;
                    continue;
                }

                var octaveEnd = this.determineOctaveEnd(octaveStartingFretIndex);
                var rangeFinal = octaveEnd - octaveStartingFretIndex;
                var temp2 = [...Array(rangeFinal == 0 ? 1 : rangeFinal).keys()];
                temp2 = temp2.map(temp_e => temp_e + octaveStartingFretIndex);
                this.#octaveRange[parseInt(octave)] = temp2;
                octaveStartingFretIndex = octaveEnd;
                
            }
        }
        catch (error)
        {
            console.log(error);
        }
    }

    getOctaveRange()
    {
        return this.#octaveRange;
    }

    extend()
    {
        // investigate : this may have something to do with the double-dash bug
        var extension = "-.".repeat(this.#frets).split(".");
        extension.pop();
        this.#fretboardText += extension;
        var result = this.#fretboardText.search('--');
        var temp2 = this.#fretboardText.slice(0, result) + this.#fretboardText.slice(result+1);
        this.#fretboardText = temp2.split(',');
    }

    fretIndexAndOctaveFromNote(note)
    {
        try
        {
            for (const [octave, octaveFretRange] of Object.entries(this.#octaveRange))
            {
                var fretIndex = this.fretIndexFromNoteAndOctave(note, octave);
                if (fretIndex != -1)
                {
                    return [octave, fretIndex];
                }
            }
        }
        catch (error)
        {   
            console.log(error);
            return [0,-1];
        }
    }

    fretIndexFromNoteAndOctave(note, octave) 
    {
        var fretRangeForOctave = null;
        try 
        {
            fretRangeForOctave = this.#octaveRange[octave];
        }
        catch (error) 
        {
            console.log(error);
            return -1;
        }

        for (var i in fretRangeForOctave) 
        {
            try 
            {
                if (this.getNotes()[i].indexOf(note[0]) != -1) 
                {
                    return i;
                }
            }
            catch (error) 
            {
                continue;
            }
        }
        return -1;
    }

    noteOctaveFromFretIndex(fretIndex)
    {
        try
        {
            for (const [octave, octaveFretRange] of Object.entries(this.#octaveRange))
            {
                if( octaveFretRange.indexOf(parseInt(fretIndex)) != -1)
                {
                    return [this.getNotes()[fretIndex], octave];
                }
            }
        }
        catch (error)
        {
            return [0,-1];
        }
    }

    noteOctaveToFretRepresentation(note, octave, cursor)
    {
        this.#didWePop = false;
        var fretIndex = this.fretIndexFromNoteAndOctave(note, octave);
        var primordialFretIndex = null;
        if (fretIndex == -1)
        {
            primordialFretIndex = "X";
        }
        else 
        {
            if (this.#numberOrNote == "number")
            {
                primordialFretIndex=fretIndex;
            }
            else if (this.#numberOrNote == "note")
            {
                var v = this.noteOctaveFromFretIndex(fretIndex);
                console.log(v);
                primordialFretIndex=v[0][0];
            }

            if (typeof(primordialFretIndex) == "number" && primordialFretIndex >= 10 )
            {
                this.popFretBoardText();
            }
            else if (typeof(primordialFretIndex) == "string" && primordialFretIndex.length == 2)
            {
                this.popFretBoardText();
            }
        }
        
        this.#fretboardText[cursor] = `${primordialFretIndex}`;
        return [this.#didWePop, cursor];
    }

    popFretBoardText()
    {
        this.#fretboardText.pop();
        this.#didWePop = true;
    }

    appendToFretBoardText()
    {
        // todo : for adjustng the fretboard text display
    }

    isEmpty()
    {
        return this.#fretboardText.join('-').split("-").join('').length == 0;
    }
}

export default GuitarString;