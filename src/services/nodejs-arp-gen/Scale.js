import util from "util";
import ______WcDiPpEbS_tNbO___mLfCxQeHwQlGjUaUuXqTyGiRiQnSsBqZnV___________bOmLfCxQeH__wQlGjUaUuXqTyGiRiQn___mLfCxQeHwQlGjUaUuXqTyGi___RiQnSsBqZ_VdLxUhKuPrUaFpKlDgAhKhOqRmBnObNzKlOiJoS___________________UaFpKlDgAhKhOqRmBnObNzKlOiJoSeJ___________u_PrUaFpKlDgA_hKhOqRmBnObNzK__________PrUaFpKlDgAhKhOqRmBnObNzK______WoNaRhFwTtEhZfXqBy_____fXqByTcUhYmZcQvWpLbXqCc_______________WoNaRhFwTt______wTtEhZfXq__ByTcUhYmZcQ_vWpLbXqCcVaCjHjWyHeR_________qByTcUhYmZcQvWpLbXqCcVaCUzSgXvLuBtUmByFrQzPaMbPqUiQgIwYsReKo_______________FrQzPaMbP_LuBtU__mByFrQzPaMbPqUiQgIwYsReKoBjGcUzNvI___XvLuBtUmByFrQz______zSgXvLuBtUmByFrQzPaMbPq_QoMtJtZmXzOtHxDfBrOwRyFcAtMsMnVoUwJlVb__wRyFcAtMsMnVoUwJl__VbTdArC____wJlVbTdA_____RyFcAtMsMnVoUwJ______RyFcAtMsMnVoUwJlVbT______DrH_____vMaDxFoIyOvCuKoQtTsKcWqXfZmGtU_________sKcWqXfZ_________OvCuKoQtTsK______cWqXfZmGtUlTkZiX________CuKoQtTsKcWqXfZmGtUlTkZ_______HdWeApAdXqHlNnNyBmZySyKtMnUcZlQlKdUvJiCtQrBaYjO__________ZlQ___lK________tMnUcZlQlKdUvJiCtQrBaYj______________ApAdXqHlNnNyBmZySyKtMnUcZlQlKdUvJiCtQrBa______________OKiYcNrZnFeNsRhEbLaRz____CdEuBwOaEdQnSiEdQnSi_____________ZnFeNsRhE_________sRhEbLaRzCdEuBwOaEdQnSi_______F___sBbHmPvPjLvDbLeYhNiTgJiCzFvXxNcTa_DbLeYhNiTgJiCzFvXxNcTaWtNiMtAk________jLvDbLeYh______eYhNiTgJiCzFvXxNcTaWtN________CmKlEqHhWxUrQyCvMiKpQvOhLdLyMiDqMhLoTpGsXmKgSiLtG________OhLd____xUrQy_______qHhWxUrQyCvMiKp______QvOhLdLyMiDqMhLoTpGsXmKgSiLt_____OhLdLyMiDqMhLoTpGs___________PlQiKbNoVyEnLrVrLtInWuQ_________yEnLrVrLtInWuQtPbZuJuQkAiObNrPgGwZsUuUaR__uQkAiObNrPgGw________PlQiKbNoVyEnLrVrLtInWuQtPbZuJuQkAiObNrP______gGwZsU_____NsBeNxOfXrCcU____vWqAbQiEiDrBlVgEcOi_________cUv_____eNxOfXrCcUvWqAbQiEiDrBlVgEcOi__________iEiDrBlVgEcOiGrAlXiXlYsH____________Bl______IxZnZhFnTeGxBkSuRuZcItHfJ___GxBkSuRuZcItHfJkUtPuZlQiXtDdHeQ________hFnTeGxBkSuRuZcItHfJkU__________BkSuRu_______________________YyTfHzOeJaBjKaLiKpQyBaBeAsXlU________YyTfHzOeJaBjKaLiK________YyTfHzOeJaBjKaLiKpQyBaBeAsXlUkUbXvHsNbWcB_______KpQyBaBeAsXlUkUbX_vHsNbWcBsMsVtOmQ_________BeA__BIuQuPxTvQyLvLaKfKdUlDjKjGlFjNwJlQo__________KdUlDjKjGlFjN_____KjGlFjNwJlQoIgZyY_______________LvLaKfKdUl_xTvQyLvLaKfKdUlDjKjGlFjNwJlQoIgZyYqOoRh____NtYrNcWwCgSoHtUq__FaEyVjNeSdQyQbMkXlHzCuDnUpJmAsOvQ____MkXlHzCuDnUpJm______HtUqFaEyVjNeSdQyQ___________t___YrNcWwCgSoHtUqFaEyVj___NeSdQyQbMkXlHz___CuDnUpJmA____________WlJtSpXuVvNhXkWeBk____FzOwGfDvLtZySpUnQvY____tSpXuVvNhXk_WeBkFzOwGfDv_____JtSpXuVvNhXkWeBkFzOwGfDvLtZyS_________pXuVvNhXkWeBkFzOwG____WeBkFzOwGfDvLtZySpUnQvYw______LUqBbIsDnSvGtNk____BnYiIkMvJfWnBeUjR_____xM_____fOuLkG________tNkBnYiIkMvJfWnBeUjRxMfOuLkGvCpAsNgU_____________WnBeUjRxMfO_________I______xRbZdZySxWqCxMuZwWuRiCzZaJsOuPq_CzZaJsOuPqWvHfFoZrIaToIiSz_________IxRbZdZySxWqCxMuZwWuRiCzZaJsOuPqW__vHfFoZrIaToI______________RbZdZySxWqCxM_______ZuBnCiFhRtSjDsMoTpJmMe_____CiFhRtSjDsMoTpJmMeDlEpTpCnAhHkHpXbIlBuFz______________hRtSjDsMo____nCiFhRtSjDsMoTpJm_______ZuBnCiFhRtSjDsMoTpJ__mMeDlEpTpCnAhH__WlKoFzPsCgLiMoUzPnEiJmUyYsXwHzPg___EiJmUyYs________CgLiMoU______zPnEiJmUyYsXwHzPgUt_____WlKoFzPsCgLiMoUzPnEiJmUyYsX_________zPsCgLiMoUzPnEiJmUyYsXwHzPgUtSyOxGpGeMpMwU_____ShXnNtMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZoG_______tMtOkSvF____eNeNnInElMsDvJaOzRfQzDmWqKuWhZoGw____________tMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZ________nNtMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZoG________zRfQzDmWqKuWhZo_____NwDhNqYjLtMwGoZyKhMzRfKvQfOpUvVlOoZeLoOoDw_________KvQfOpUvVlOo___Z______eLoOoDwF__________NqYjLtMwGoZyKhMzRfKvQfOp____tMwGoZyKhMzRfKvQfOpUvVlOoZeL_________jLt_____E from "./NUB1K0133KT.js";

class Scale extends ______WcDiPpEbS_tNbO___mLfCxQeHwQlGjUaUuXqTyGiRiQnSsBqZnV___________bOmLfCxQeH__wQlGjUaUuXqTyGiRiQn___mLfCxQeHwQlGjUaUuXqTyGi___RiQnSsBqZ_VdLxUhKuPrUaFpKlDgAhKhOqRmBnObNzKlOiJoS___________________UaFpKlDgAhKhOqRmBnObNzKlOiJoSeJ___________u_PrUaFpKlDgA_hKhOqRmBnObNzK__________PrUaFpKlDgAhKhOqRmBnObNzK______WoNaRhFwTtEhZfXqBy_____fXqByTcUhYmZcQvWpLbXqCc_______________WoNaRhFwTt______wTtEhZfXq__ByTcUhYmZcQ_vWpLbXqCcVaCjHjWyHeR_________qByTcUhYmZcQvWpLbXqCcVaCUzSgXvLuBtUmByFrQzPaMbPqUiQgIwYsReKo_______________FrQzPaMbP_LuBtU__mByFrQzPaMbPqUiQgIwYsReKoBjGcUzNvI___XvLuBtUmByFrQz______zSgXvLuBtUmByFrQzPaMbPq_QoMtJtZmXzOtHxDfBrOwRyFcAtMsMnVoUwJlVb__wRyFcAtMsMnVoUwJl__VbTdArC____wJlVbTdA_____RyFcAtMsMnVoUwJ______RyFcAtMsMnVoUwJlVbT______DrH_____vMaDxFoIyOvCuKoQtTsKcWqXfZmGtU_________sKcWqXfZ_________OvCuKoQtTsK______cWqXfZmGtUlTkZiX________CuKoQtTsKcWqXfZmGtUlTkZ_______HdWeApAdXqHlNnNyBmZySyKtMnUcZlQlKdUvJiCtQrBaYjO__________ZlQ___lK________tMnUcZlQlKdUvJiCtQrBaYj______________ApAdXqHlNnNyBmZySyKtMnUcZlQlKdUvJiCtQrBa______________OKiYcNrZnFeNsRhEbLaRz____CdEuBwOaEdQnSiEdQnSi_____________ZnFeNsRhE_________sRhEbLaRzCdEuBwOaEdQnSi_______F___sBbHmPvPjLvDbLeYhNiTgJiCzFvXxNcTa_DbLeYhNiTgJiCzFvXxNcTaWtNiMtAk________jLvDbLeYh______eYhNiTgJiCzFvXxNcTaWtN________CmKlEqHhWxUrQyCvMiKpQvOhLdLyMiDqMhLoTpGsXmKgSiLtG________OhLd____xUrQy_______qHhWxUrQyCvMiKp______QvOhLdLyMiDqMhLoTpGsXmKgSiLt_____OhLdLyMiDqMhLoTpGs___________PlQiKbNoVyEnLrVrLtInWuQ_________yEnLrVrLtInWuQtPbZuJuQkAiObNrPgGwZsUuUaR__uQkAiObNrPgGw________PlQiKbNoVyEnLrVrLtInWuQtPbZuJuQkAiObNrP______gGwZsU_____NsBeNxOfXrCcU____vWqAbQiEiDrBlVgEcOi_________cUv_____eNxOfXrCcUvWqAbQiEiDrBlVgEcOi__________iEiDrBlVgEcOiGrAlXiXlYsH____________Bl______IxZnZhFnTeGxBkSuRuZcItHfJ___GxBkSuRuZcItHfJkUtPuZlQiXtDdHeQ________hFnTeGxBkSuRuZcItHfJkU__________BkSuRu_______________________YyTfHzOeJaBjKaLiKpQyBaBeAsXlU________YyTfHzOeJaBjKaLiK________YyTfHzOeJaBjKaLiKpQyBaBeAsXlUkUbXvHsNbWcB_______KpQyBaBeAsXlUkUbX_vHsNbWcBsMsVtOmQ_________BeA__BIuQuPxTvQyLvLaKfKdUlDjKjGlFjNwJlQo__________KdUlDjKjGlFjN_____KjGlFjNwJlQoIgZyY_______________LvLaKfKdUl_xTvQyLvLaKfKdUlDjKjGlFjNwJlQoIgZyYqOoRh____NtYrNcWwCgSoHtUq__FaEyVjNeSdQyQbMkXlHzCuDnUpJmAsOvQ____MkXlHzCuDnUpJm______HtUqFaEyVjNeSdQyQ___________t___YrNcWwCgSoHtUqFaEyVj___NeSdQyQbMkXlHz___CuDnUpJmA____________WlJtSpXuVvNhXkWeBk____FzOwGfDvLtZySpUnQvY____tSpXuVvNhXk_WeBkFzOwGfDv_____JtSpXuVvNhXkWeBkFzOwGfDvLtZyS_________pXuVvNhXkWeBkFzOwG____WeBkFzOwGfDvLtZySpUnQvYw______LUqBbIsDnSvGtNk____BnYiIkMvJfWnBeUjR_____xM_____fOuLkG________tNkBnYiIkMvJfWnBeUjRxMfOuLkGvCpAsNgU_____________WnBeUjRxMfO_________I______xRbZdZySxWqCxMuZwWuRiCzZaJsOuPq_CzZaJsOuPqWvHfFoZrIaToIiSz_________IxRbZdZySxWqCxMuZwWuRiCzZaJsOuPqW__vHfFoZrIaToI______________RbZdZySxWqCxM_______ZuBnCiFhRtSjDsMoTpJmMe_____CiFhRtSjDsMoTpJmMeDlEpTpCnAhHkHpXbIlBuFz______________hRtSjDsMo____nCiFhRtSjDsMoTpJm_______ZuBnCiFhRtSjDsMoTpJ__mMeDlEpTpCnAhH__WlKoFzPsCgLiMoUzPnEiJmUyYsXwHzPg___EiJmUyYs________CgLiMoU______zPnEiJmUyYsXwHzPgUt_____WlKoFzPsCgLiMoUzPnEiJmUyYsX_________zPsCgLiMoUzPnEiJmUyYsXwHzPgUtSyOxGpGeMpMwU_____ShXnNtMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZoG_______tMtOkSvF____eNeNnInElMsDvJaOzRfQzDmWqKuWhZoGw____________tMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZ________nNtMtOkSvFeNeNnInElMsDvJaOzRfQzDmWqKuWhZoG________zRfQzDmWqKuWhZo_____NwDhNqYjLtMwGoZyKhMzRfKvQfOpUvVlOoZeLoOoDw_________KvQfOpUvVlOo___Z______eLoOoDwF__________NqYjLtMwGoZyKhMzRfKvQfOp____tMwGoZyKhMzRfKvQfOpUvVlOoZeL_________jLt_____E
{

    scaleFormulas = {"ion": "wwhwwwh","dor": "whwwwhw","phr": "hwwwhww","lyd": "wwwhwwh","myx": "wwhwwhw","aeo": "whwwhww","loc": "hwwhwww","mel": "whwwwwh","har": "whwwh(wh)h","aug": "(wh)h(wh)h(wh)h","alt": "hwhwwww","wht": "wwwwww","dim": "hwhwhwhw"};

    constructor(root=["C"], scale="ion")
    {
        super();
        this.setRoot(root);
        this.setNotes([]);
        this.generateScale(scale);
    }

    [util.inspect.custom]()
    {
        return this.getNotes();
    }

    findScaleDegree(note)
    {
        try
        {
            for (var i = 0; i<this.getNotes().length;i++)
            {
                if (this.getNotes()[i][0] == note[0])
                {
                    return i;
                }
            }
            return -1;
        }
        catch (error)
        {
            console.log(error);
            return -1;
        }
    }

    getNoteAtScaleDegree(scaleDegree)
    {
        try
        {
            return this.getNotes()[scaleDegree % this.getNotes().length];
        }
        catch (error)
        {
            console.log(error);
            return undefined;
        }
    }

    generateScale(scale)
    {
        try
        {
            var pattern = this.scaleFormulas[scale];
            var xSteps = 0;
            var grouped = false;
            var currentNote = this.getRoot();
            for (var e of pattern)
            {
                switch (e) {
                    case "w":
                        xSteps += 2;
                        break;
                    case "h":
                        xSteps += 1;
                        break;
                    case "(":
                        grouped = true;
                        break;
                    case ")":
                        grouped = false;
                        break;
                    default:
                        break;
                }

                if (!grouped)
                {
                    var noteXStepsAway = this.xStepsFromNote(currentNote, xSteps);
                    this.addNote(noteXStepsAway);
                    currentNote = noteXStepsAway;
                    xSteps=0;
                }
            }

            this.adjustScale();
        }
        catch (error)
        {
            console.log(error);
        }
    }

    generateArpeggioForNote(note) 
    {
        if (!this.getRoot().length)
            return "Scale::Error: root is not set.";
        if (!this.getNotes().length)
            return "Scale::Error: Scale is not generated.";

        try 
        {
            var arp = [];
            var scaleDegreeRoot = this.findScaleDegree(note);
            var incrementer = 0;
            while (arp.length < 4) 
            {
                var nt = this.getNoteAtScaleDegree(scaleDegreeRoot + incrementer);
                arp.push(nt);
                incrementer += 2;
            }
            return arp;
        }
        catch (error) 
        {
            console.log(error);
            return -1;
        }
    }
}



export default Scale;