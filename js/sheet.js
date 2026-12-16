/* Builds the one-page printable emergency sheet from content.js, showing the banks this person chose (or all of them). */
(function () {
  'use strict';
  var S = window.SITE, D = S.sheet;
  var answers = {}, name = '';
  try { var st = JSON.parse(localStorage.getItem(S.storageKey)); if (st && st.current && st.people[st.current]) { name = st.current; answers = st.people[st.current].answers || {}; } } catch (e) {}
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function bold(t) { return esc(t).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'); }
  function fits(show) {
    if (!show) return true;
    return Object.keys(show).every(function (k) {
      var v = answers[k]; if (v == null) return true;   // no answers saved: show everything
      var have = Array.isArray(v) ? v : [v];
      return have.some(function (x) { return show[k].indexOf(x) !== -1; });
    });
  }
  var h = '<h1>' + esc(D.title) + (name ? ' <span class="for">– ' + esc(name) + '</span>' : '') + '</h1>';
  h += '<p class="lead">' + bold(D.lead) + '</p><ol class="big-steps">' + D.steps.map(function (s) { return '<li>' + bold(s) + '</li>'; }).join('') + '</ol>';
  h += '<h2>' + esc(D.numbersTitle) + '</h2><table class="nums"><tbody>';
  S.emergency.numbers.filter(function (n) { return fits(n.show) && !n.screenOnly; }).forEach(function (n) {
    h += '<tr><th scope="row">' + esc(n.who) + '<span>' + esc(n.note) + '</span></th><td>' + (n.tel ? '<a href="tel:' + n.tel.replace(/[^+0-9]/g, '') + '">' + esc(n.tel) + '</a>' : '') + '</td></tr>';
  });
  h += '</tbody></table><div class="never"><h2>' + esc(D.neverTitle) + '</h2><ul>' + D.never.map(function (s) { return '<li>' + bold(s) + '</li>'; }).join('') + '</ul></div>';
  h += '<p class="foot">' + esc(D.foot.replace('{date}', S.checked)) + '</p>';
  document.getElementById('sheet').innerHTML = h;
})();
