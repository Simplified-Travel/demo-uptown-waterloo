/*
 * The default layout for demos: the questions on the left, the plan on the right (it stacks on a phone).
 *
 * The widget draws one thing at a time into the same box. The form is its own (we keep it as it is, so validation,
 * locked questions and interests all keep working). While a plan is made, and after it, the left column shows a short
 * summary of the trip and the right column shows the progress and then the plan. The two-column grid itself is in
 * css/plan.css ("Split layout").
 *
 * To go back to the widget's own stacked layout, delete this file's contents (leave the file) and the "Split layout"
 * block in css/plan.css. For a more different layout see docs/skinning.md section 4 and reference/visitthunderbay/templates.js.
 * Keep every data-st-* attribute: the widget finds buttons by them.
 */
(function () {
    var html = SimplifiedTravel.html;

    // "Cartagena, Colombia" and "Jan 16 to Jan 17": what the left column says about the trip
    function summary(ctx, destination, country, arrive, depart) {
        var place = [destination, country].filter(Boolean).join(', ');
        var dates = arrive ? (depart && depart !== arrive ? ctx.formatDate(arrive) + ' to ' + ctx.formatDate(depart) : ctx.formatDate(arrive)) : '';
        return html`<p class="split-trip">${place ? html`<strong>${place}</strong>` : ''}${place && dates ? html`<br>` : ''}${dates}</p>`;
    }

    function aside(ctx, trip, buttons) {
        return html`<aside class="split-aside" aria-label="${ctx.t('survey title')}">
            <h2 class="split-aside-title">${ctx.t('survey title')}</h2>
            ${trip}
            ${buttons || ''}
        </aside>`;
    }

    SimplifiedTravel.configure({
        templates: {
            // While the plan is being made: the trip on the left, the progress on the right
            progress: function (view, ctx) {
                var v = view.values || {};
                var known = typeof view.percent === 'number' && isFinite(view.percent);
                var percent = known ? Math.max(0, Math.min(100, Math.round(view.percent))) : 0;
                var thoughts = view.thoughts && view.thoughts.length ? view.thoughts : view.thought ? [view.thought] : [];
                var label = ctx.t(view.label || 'generating');
                return html`<div class="split split-progress">
                    ${aside(ctx, summary(ctx, v.destination, v.country, v.arrive, v.depart))}
                    <div class="split-main">
                        <div class="st-progress" data-st="progress" role="status">
                            <p class="st-progress-label">${label}</p>
                            ${known && view.indeterminate
                                ? html`<progress class="st-progress-bar" max="100" aria-label="${label}"></progress>`
                                : known
                                  ? html`<progress class="st-progress-bar" max="100" value="${percent}">${percent}%</progress>`
                                  : ''}
                            ${thoughts.length
                                ? html`<ul class="st-progress-thoughts">
                                      ${thoughts.map(function (text, age) { return html`<li class="st-progress-thought" data-st-age="${age}">${text}</li>`; })}
                                  </ul>`
                                : ''}
                            ${view.note ? html`<p class="st-progress-note">${view.note}</p>` : ''}
                            ${view.cancelable
                                ? html`<p class="st-progress-actions"><button class="st-button st-cancel" data-st-cancel="" type="button">${ctx.t('cancel')}</button></p>`
                                : ''}
                        </div>
                    </div>
                </div>`;
            },

            // The plan on the right; on the left the trip, Share and Print, and Start again. (The widget's own plan
            // template is the one in the SDK: days, then lists, then the AI note; this keeps all of that.)
            plan: function (view, ctx) {
                if (view.days.length === 0 && view.lists.length === 0) return ctx.render('empty', undefined);
                var a = view.request && view.request.attributes || {};
                var dest = a.destination || {};
                var dates = a.travel_dates || {};
                var buttons = html`${view.actions ? ctx.render('actions', view.actions) : ''}
                    <p class="st-restart-row"><button class="st-button st-restart" data-st="restart" type="button"${ctx.regeneration.pending ? ' disabled' : ''}>${ctx.t('start again')}</button></p>`;
                return html`<div class="split split-plan">
                    ${aside(ctx, summary(ctx, dest.description, dest.country, dates.arrive, dates.depart), buttons)}
                    <div class="split-main">
                        <div class="st-plan" data-st="plan">
                            ${view.days.map(function (day) {
                                return ctx.render('day', Object.assign({}, day, {
                                    regenerable: ctx.regeneration.regenerable,
                                    asking: ctx.regeneration.asking,
                                    photos: ctx.media.photos,
                                    photoUrl: ctx.media.photoUrl,
                                    mapUrl: ctx.media.mapUrl,
                                }));
                            })}
                            ${view.lists.map(function (list) { return ctx.render('list', list); })}
                            <p class="st-disclaimer">* ${ctx.t('ai disclaimer')}</p>
                        </div>
                    </div>
                </div>`;
            },

            // The Start again button is in the left column of a plan, so only a failed run needs this one
            restart: function (view, ctx) {
                if (!view.failed) return '';
                return html`<p class="st-restart-row"><button class="st-button st-restart" data-st="restart" type="button">${ctx.t('try again')}</button></p>`;
            },
        },
    });
})();
