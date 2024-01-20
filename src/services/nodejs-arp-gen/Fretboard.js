import util from "util";
import ______WcDiPpEbS_tNbO___mLfCxQeHwQlGjUaUuXqTyGiRiQnSsBqZnV___________bOmLfCxQeH__wQlGjUaUuXqTyGiRiQn___mLfCxQeHwQlGjUaUuXqTyGi___RiQnSsBqZ_VdLxUhKuPrUaFpKlDgAhKhOqRmBnObNzKlOiJoS___________________UaFpKlDgAhKhOqRmBnObNzKlOiJoSeJ___________u_PrUaFpKlDgA_hKhOqRmBnObNzK__________PrUaFpKlDgAhKhOqRmBnObNzK______WoNaRhFwTtEhZfXqBy_____fXqByTcUhYmZcQvWpLbXqCc_______________WoNaRhFwTt______wTtEhZfXq__ByTcUhYmZcQ_vWpLbXqCcVaCjHjWyHeR_________qByTcUhYmZcQvWpLbXqCcVaCUzSgXvLuBtUmByFrQzPaMbPqUiQgIwYsReKo_______________FrQzPaMbP_LuBtU__mByFrQzPaMbPqUiQgIwYsReKoBjGcUzNvI___XvLuBtUmByFrQz______zSgXvLuBtUmByFrQzPaMbPq_QoMtJtZmXzOtHxDfBrOwRyFcAtMsMnVoUwJlVb__wRyFcAtMsMnVoUwJl__VbTdArC____wJlVbTdA_____RyFcAtMsMnVoUwJ______RyFcAtMsMnVoUwJlVbT______DrH_____vMaDxFoIyOvCuKoQtTsKcWqXfZmGtU_________sKcWqXfZ_________OvCuKoQtTsK______cWqXfZmGtUlTkZiX________CuKoQtTsKcWqXfZmGtUlTkZ_______HdWeApAdXqHlNnNyBmZySyKtMnUcZlQlKdUvJiCtQrBaYjO__________ZlQ___lK________tMnUcZlQlKdUvJiCtQrBaYj______________ApAdXqHlNnNyBmZySyKtMnUcZlQlKdUvJiCtQrBa______________OKiYcNrZnFeNsRhEbLaRz____CdEuBwOaEdQnSiEdQnSi_____________ZnFeNsRhE_________sRhEbLaRzCdEuBwOaEdQnSi_______F___sBbHmPvPjLvDbLeYhNiTgJiCzFvXxNcTa_DbLeYhNiTgJiCzFvXxNcTaWtNiMtAk________jLvDbLeYh______eYhNiTgJiCzFvXxNcTaWtN________CmKlEqHhWxUrQyCvMiKpQvOhLdLyMiDqMhLoTpGsXmKgSiLtG________OhLd____xUrQy_______qHhWxUrQyCvMiKp______QvOhLdLyMiDqMhLoTpGsXmKgSiLt_____OhLdLyMiDqMhLoTpGs___________PlQiKbNoVyEnLrVrLtInWuQ_________yEnLrVrLtInWuQtPbZuJuQkAiObNrPgGwZsUuUaR__uQkAiObNrPgGw________PlQiKbNoVyEnLrVrLtInWuQtPbZuJuQkAiObNrP______gGwZsU_____NsBeNxOfXrCcU____vWqAbQiEiDrBlVgEcOi_________cUv_____eNxOfXrCcUvWqAbQiEiDrBlVgEcOi__________iEiDrBlVgEcOiGrAlXiXlYsH____________Bl______IxZnZhFnTeGxBkSuRuZcItHfJ___GxBkSuRuZcItHfJkUtPuZlQiXtDdHeQ________hFnTeGxBkSuRuZcItHfJkU__________BkSuRu_______________________YyTfHzOeJaBjKaLiKpQyBaBeAsXlU________YyTfHzOeJaBjKaLiK________YyTfHzOeJaBjKaLiKpQyBaBeAsXlUkUbXvHsNbWcB_______KpQyBaBeAsXlUkUbX_vHsNbWcBsMsVtOmQ_________BeA__BIuQuPxTvQyLvLaKfKdUlDjKjGlFjNwJlQo__________KdUlDjKjGlFjN_____KjGlFjNwJlQoIgZyY_______________LvLaKfKdUl_xTvQyLvLaKfKdUlDjKjGlFjNwJlQoIgZyYqOoRh____NtYrNcWwCgSoHtUq__FaEyVjNeSdQyQbMkXlHzCuDnUpJmAsOvQ____MkXlHzCuDnUpJm______HtUqFaEyVjNeSdQyQ___________t___YrNcWwCgSoHtUqFaEyVj___NeSdQyQbMkXlHz___CuDnUpJmA____________WlJtSpXuVvNhXkWeBk____FzOwGfDvLtZySpUnQvY____tSpXuVvNhXk_WeBkFzOwGfDv_____JtSpXuVvNhXkWeBkFzOwGfDvLtZyS_________pXuVvNhXkWeBkFzOwG____WeBkFzOwGfDvLtZySpUnQvYw______LUqBbIsDnSvGtNk____BnYiIkMvJfWnBeUjR_____xM_____fOuLkG________tNkBnYiIkMvJfWnBeUjRxMfOuLkGvCpAsNgU_____________WnBeUjRxMfO_________I______xRbZdZySxWqCxMuZwWuRiCzZaJsOuPq_CzZaJsOuPqWvHfFoZrIaToIiSz_________IxRbZdZySxWqCxMuZwWuRiCzZaJsOuPqW__vHfFoZrIaToI______________RbZdZySxWqCxM_______ZuBnCiFhRtSjDsMoTpJmMe_____CiFhRtSjDsMoTpJmMeDlEpTpCnAhHkHpXbIlBuFz______________hRtSjDsMo____nCiFhRtSjDsMoTpJm_______ZuBnCiFhRtSjDsMoTpJ__mMeDlEpTpCnAhH__WlKoFzPsCgLiMoUzPnEiJmUyYsXwHzPg___EiJmUyYs________CgLiMoU______zPnEiJmUyYsXwHzPgUt_____WlKoFzPsCgLiMoUzPnEiJmUyYsX_________zPsCgLiMoUzPnEiJmUyYsXwHzPgUtSyOxGpGeMpMwU_____ShXnNtMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZoG_______tMtOkSvF____eNeNnInElMsDvJaOzRfQzDmWqKuWhZoGw____________tMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZ________nNtMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZoG________zRfQzDmWqKuWhZo_____NwDhNqYjLtMwGoZyKhMzRfKvQfOpUvVlOoZeLoOoDw_________KvQfOpUvVlOo___Z______eLoOoDwF__________NqYjLtMwGoZyKhMzRfKvQfOp____tMwGoZyKhMzRfKvQfOpUvVlOoZeL_________jLt_____E from "./NUB1K0133KT.js";
import GuitarString from "./GuitarString.js";


class Fretboard extends ______WcDiPpEbS_tNbO___mLfCxQeHwQlGjUaUuXqTyGiRiQnSsBqZnV___________bOmLfCxQeH__wQlGjUaUuXqTyGiRiQn___mLfCxQeHwQlGjUaUuXqTyGi___RiQnSsBqZ_VdLxUhKuPrUaFpKlDgAhKhOqRmBnObNzKlOiJoS___________________UaFpKlDgAhKhOqRmBnObNzKlOiJoSeJ___________u_PrUaFpKlDgA_hKhOqRmBnObNzK__________PrUaFpKlDgAhKhOqRmBnObNzK______WoNaRhFwTtEhZfXqBy_____fXqByTcUhYmZcQvWpLbXqCc_______________WoNaRhFwTt______wTtEhZfXq__ByTcUhYmZcQ_vWpLbXqCcVaCjHjWyHeR_________qByTcUhYmZcQvWpLbXqCcVaCUzSgXvLuBtUmByFrQzPaMbPqUiQgIwYsReKo_______________FrQzPaMbP_LuBtU__mByFrQzPaMbPqUiQgIwYsReKoBjGcUzNvI___XvLuBtUmByFrQz______zSgXvLuBtUmByFrQzPaMbPq_QoMtJtZmXzOtHxDfBrOwRyFcAtMsMnVoUwJlVb__wRyFcAtMsMnVoUwJl__VbTdArC____wJlVbTdA_____RyFcAtMsMnVoUwJ______RyFcAtMsMnVoUwJlVbT______DrH_____vMaDxFoIyOvCuKoQtTsKcWqXfZmGtU_________sKcWqXfZ_________OvCuKoQtTsK______cWqXfZmGtUlTkZiX________CuKoQtTsKcWqXfZmGtUlTkZ_______HdWeApAdXqHlNnNyBmZySyKtMnUcZlQlKdUvJiCtQrBaYjO__________ZlQ___lK________tMnUcZlQlKdUvJiCtQrBaYj______________ApAdXqHlNnNyBmZySyKtMnUcZlQlKdUvJiCtQrBa______________OKiYcNrZnFeNsRhEbLaRz____CdEuBwOaEdQnSiEdQnSi_____________ZnFeNsRhE_________sRhEbLaRzCdEuBwOaEdQnSi_______F___sBbHmPvPjLvDbLeYhNiTgJiCzFvXxNcTa_DbLeYhNiTgJiCzFvXxNcTaWtNiMtAk________jLvDbLeYh______eYhNiTgJiCzFvXxNcTaWtN________CmKlEqHhWxUrQyCvMiKpQvOhLdLyMiDqMhLoTpGsXmKgSiLtG________OhLd____xUrQy_______qHhWxUrQyCvMiKp______QvOhLdLyMiDqMhLoTpGsXmKgSiLt_____OhLdLyMiDqMhLoTpGs___________PlQiKbNoVyEnLrVrLtInWuQ_________yEnLrVrLtInWuQtPbZuJuQkAiObNrPgGwZsUuUaR__uQkAiObNrPgGw________PlQiKbNoVyEnLrVrLtInWuQtPbZuJuQkAiObNrP______gGwZsU_____NsBeNxOfXrCcU____vWqAbQiEiDrBlVgEcOi_________cUv_____eNxOfXrCcUvWqAbQiEiDrBlVgEcOi__________iEiDrBlVgEcOiGrAlXiXlYsH____________Bl______IxZnZhFnTeGxBkSuRuZcItHfJ___GxBkSuRuZcItHfJkUtPuZlQiXtDdHeQ________hFnTeGxBkSuRuZcItHfJkU__________BkSuRu_______________________YyTfHzOeJaBjKaLiKpQyBaBeAsXlU________YyTfHzOeJaBjKaLiK________YyTfHzOeJaBjKaLiKpQyBaBeAsXlUkUbXvHsNbWcB_______KpQyBaBeAsXlUkUbX_vHsNbWcBsMsVtOmQ_________BeA__BIuQuPxTvQyLvLaKfKdUlDjKjGlFjNwJlQo__________KdUlDjKjGlFjN_____KjGlFjNwJlQoIgZyY_______________LvLaKfKdUl_xTvQyLvLaKfKdUlDjKjGlFjNwJlQoIgZyYqOoRh____NtYrNcWwCgSoHtUq__FaEyVjNeSdQyQbMkXlHzCuDnUpJmAsOvQ____MkXlHzCuDnUpJm______HtUqFaEyVjNeSdQyQ___________t___YrNcWwCgSoHtUqFaEyVj___NeSdQyQbMkXlHz___CuDnUpJmA____________WlJtSpXuVvNhXkWeBk____FzOwGfDvLtZySpUnQvY____tSpXuVvNhXk_WeBkFzOwGfDv_____JtSpXuVvNhXkWeBkFzOwGfDvLtZyS_________pXuVvNhXkWeBkFzOwG____WeBkFzOwGfDvLtZySpUnQvYw______LUqBbIsDnSvGtNk____BnYiIkMvJfWnBeUjR_____xM_____fOuLkG________tNkBnYiIkMvJfWnBeUjRxMfOuLkGvCpAsNgU_____________WnBeUjRxMfO_________I______xRbZdZySxWqCxMuZwWuRiCzZaJsOuPq_CzZaJsOuPqWvHfFoZrIaToIiSz_________IxRbZdZySxWqCxMuZwWuRiCzZaJsOuPqW__vHfFoZrIaToI______________RbZdZySxWqCxM_______ZuBnCiFhRtSjDsMoTpJmMe_____CiFhRtSjDsMoTpJmMeDlEpTpCnAhHkHpXbIlBuFz______________hRtSjDsMo____nCiFhRtSjDsMoTpJm_______ZuBnCiFhRtSjDsMoTpJ__mMeDlEpTpCnAhH__WlKoFzPsCgLiMoUzPnEiJmUyYsXwHzPg___EiJmUyYs________CgLiMoU______zPnEiJmUyYsXwHzPgUt_____WlKoFzPsCgLiMoUzPnEiJmUyYsX_________zPsCgLiMoUzPnEiJmUyYsXwHzPgUtSyOxGpGeMpMwU_____ShXnNtMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZoG_______tMtOkSvF____eNeNnInElMsDvJaOzRfQzDmWqKuWhZoGw____________tMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZ________nNtMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZoG________zRfQzDmWqKuWhZo_____NwDhNqYjLtMwGoZyKhMzRfKvQfOpUvVlOoZeLoOoDw_________KvQfOpUvVlOo___Z______eLoOoDwF__________NqYjLtMwGoZyKhMzRfKvQfOp____tMwGoZyKhMzRfKvQfOpUvVlOoZeL_________jLt_____E
{

    #guitarStrings = {}; /*{int:guitarStrings}*/
    #frets = 22;
    #numberOrNote = "number";
    #fretboardDisplaylength = 0;
    #tuning = "EADGBE";
    #cursor = 1;
    #extendCount = 0;

    constructor(frets=22, tuning="EADGBE", numberOrNote="number")
    {
        super();
        this.#tuning = tuning;
        this.#frets = frets;
        this.#numberOrNote = numberOrNote;
        this.initializeFretboard();
    }
    
    [util.inspect.custom]()
    {
        return this.toString();
    }

    toString()
    {
        var s = [];
        for (const [guitarStringIndex, guitarString] of Object.entries(this.#guitarStrings))
        {
            s.push(`${guitarString} \n`);
        }
        s.reverse();
        var s2 = "";

        for (var c in s)
        {
            s2+= s[c].toString();
        }
        return s2;
    }

    initializeFretboard()
    {
        for (const [guitarStringIndex, guitarStringTuning] of Object.entries(this.#tuning))
        {
            var octaveRange = [];
            var gsidx = parseInt(guitarStringIndex);
            if (guitarStringIndex < 2)
            {
                octaveRange = [2,3,4];
            }
            else if (gsidx < 5 && gsidx >= 2)
            {
                octaveRange = [3,4,5];
            }
            else if (gsidx == 5)
            {
                octaveRange = [4,5,6];
            }
            this.#guitarStrings[gsidx] = new GuitarString([guitarStringTuning], this.#frets, octaveRange, gsidx, this.#numberOrNote );
        }
        this.#fretboardDisplaylength = this.#guitarStrings[0].getLengthOfFretboardText();
    }

    getGuitarStringMap()
    {
        return this.#guitarStrings;
    }

    getGuitarStringFromIndex(stringIndex)
    {
        return this.#guitarStrings[stringIndex];
    }

    getNumberOfStrings()
    {
        return Object.keys(this.#guitarStrings).length;
    }

    getNumberOfFrets()
    {
        return this.#frets;
    }

    getFretboardDisplayLength()
    {
        return this.#fretboardDisplaylength;
    }

    getCursor()
    {
        return this.#cursor
    }

    resetCursor()
    {
        this.#cursor=1;
    }

    incrementCursor(i=1)
    {
        this.#cursor+=i;
    }

    decrementCursor(i=1)
    {
        this.#cursor-=i;
    }

    isEmpty()
    {
        for (const [guitarStringIndex, guitarString] of Object.entries(this.#guitarStrings))
        {
            if (!guitarString.isEmpty())
            {
                return false;
            }
        }
        return true;
    }

    extendFretboard()
    {
        for (const [guitarStringIndex, guitarString] of Object.entries(this.#guitarStrings))
        {
            guitarString.extend();
        }
        this.#fretboardDisplaylength+=this.#frets;
    }
}

export default Fretboard;