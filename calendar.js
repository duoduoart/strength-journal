'use strict';

(() => {
  const weekdayNames = ['星期一', '星期二', '星期三', '星期四', '星期五', '星期六', '星期日'];
  const dateFormatter = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'Asia/Shanghai',
  });
  let calendar;

  function currentDate() {
    const parts = Object.fromEntries(dateFormatter.formatToParts(new Date()).map(({ type, value }) => [type, value]));
    return parts.year + '-' + parts.month + '-' + parts.day;
  }

  function dateKey(date) {
    return date.toISOString().slice(0, 10);
  }

  function dateAtMidnight(date) {
    return new Date(date + 'T00:00:00Z');
  }

  function monthLabel(month) {
    const [year, number] = month.split('-');
    return Number(year) + ' 年 ' + Number(number) + ' 月';
  }

  function trainingCounts(sessions) {
    const counts = new Map();
    for (const { date } of sessions) {
      counts.set(date, (counts.get(date) || 0) + 1);
    }
    return counts;
  }

  function monthDays(month, counts, today, selectedDate) {
    const first = dateAtMidnight(month + '-01');
    const cursor = new Date(first);
    // ISO weeks start on Monday. Keep at least five rows to limit layout shifts.
    cursor.setUTCDate(1 - (first.getUTCDay() + 6) % 7);
    const rows = [];
    do {
      const cells = [];
      for (const weekday of weekdayNames) {
        const date = dateKey(cursor);
        const day = cursor.getUTCDate();
        const count = counts.get(date) || 0;
        const label = cursor.getUTCFullYear() + '年' + (cursor.getUTCMonth() + 1) + '月' + day + '日，' + weekday;
        const current = date === today ? ' aria-current="date"' : '';
        const outside = date.slice(0, 7) !== month;
        const css = 'training-calendar__day' + (outside ? ' is-outside' : '') + (count ? ' has-training' : '');
        const contents = '<span class="training-calendar__number">' + day + '</span>';
        const entry = count
          ? '<button type="button" class="' + css + '" data-training-date="' + date + '" aria-label="' + label + '，' + count
            + ' 次训练，查看记录" aria-pressed="' + (date === selectedDate) + '"' + current + '>' + contents
            + '<span class="training-calendar__dot" aria-hidden="true"></span></button>'
          : '<span class="' + css + '"' + current + '><span class="sr-only">' + label + '</span>'
            + '<span class="training-calendar__number" aria-hidden="true">' + day + '</span></span>';
        cells.push('<td>' + entry + '</td>');
        cursor.setUTCDate(cursor.getUTCDate() + 1);
      }
      rows.push('<tr>' + cells.join('') + '</tr>');
    } while (rows.length < 5 || dateKey(cursor).slice(0, 7) === month);
    return rows.join('');
  }

  function renderCalendar(state) {
    const today = currentDate();
    const todayMonth = today.slice(0, 7);
    const focusedDate = state.root.contains(document.activeElement) ? document.activeElement?.dataset.trainingDate : null;
    const monthTrainingDays = [...state.counts.keys()].filter((date) => date.startsWith(state.month + '-')).length;
    const label = monthLabel(state.month);
    if (state.monthHeading.textContent !== label) state.monthHeading.textContent = label;
    state.summary.textContent = monthTrainingDays ? monthTrainingDays + ' 天有训练' : '本月暂无训练';
    state.currentButton.setAttribute('aria-disabled', String(state.month === todayMonth));
    state.body.innerHTML = monthDays(state.month, state.counts, today, state.selectedDate);
    if (focusedDate) state.body.querySelector('[data-training-date="' + focusedDate + '"]')?.focus({ preventScroll: true });
  }

  function moveMonth(state, action) {
    if (action === 'current') {
      state.month = currentDate().slice(0, 7);
    } else {
      const destination = dateAtMidnight(state.month + '-01');
      destination.setUTCMonth(destination.getUTCMonth() + (action === 'previous' ? -1 : 1));
      if (destination.getUTCFullYear() < 1 || destination.getUTCFullYear() > 9999) return;
      state.month = dateKey(destination).slice(0, 7);
    }
    renderCalendar(state);
  }

  function initializeCalendar(root, sessions) {
    const todayMonth = currentDate().slice(0, 7);
    const hasCurrentTraining = sessions.some(({ date }) => date.startsWith(todayMonth + '-'));
    const initialMonth = hasCurrentTraining ? todayMonth : sessions[0]?.date.slice(0, 7) || todayMonth;
    root.innerHTML = '<div class="training-calendar__heading">'
      + '<h2 id="training-calendar-heading">训练日历</h2><span class="training-calendar__summary"></span></div>'
      + '<div class="training-calendar__toolbar">'
      + '<h3 id="training-calendar-month" aria-live="polite"></h3>'
      + '<div class="training-calendar__navigation" role="group" aria-label="切换月份">'
      + '<button class="training-calendar__control" type="button" data-calendar-action="previous" aria-label="查看上个月">上月</button>'
      + '<button class="training-calendar__control" type="button" data-calendar-action="current" aria-label="查看本月">本月</button>'
      + '<button class="training-calendar__control" type="button" data-calendar-action="next" aria-label="查看下个月">下月</button>'
      + '</div></div><table class="training-calendar__table" aria-labelledby="training-calendar-month">'
      + '<thead><tr>' + weekdayNames.map((day) => '<th scope="col" aria-label="' + day + '">' + day.slice(-1) + '</th>').join('')
      + '</tr></thead><tbody></tbody></table>'
      + '<p class="training-calendar__legend"><span class="training-calendar__dot" aria-hidden="true"></span>有训练 · 点击日期查看</p>';
    const state = {
      root,
      month: initialMonth,
      monthHeading: root.querySelector('#training-calendar-month'),
      summary: root.querySelector('.training-calendar__summary'),
      currentButton: root.querySelector('[data-calendar-action="current"]'),
      body: root.querySelector('tbody'),
    };
    root.addEventListener('click', (event) => {
      const control = event.target.closest('[data-calendar-action]');
      if (control && control.getAttribute('aria-disabled') !== 'true') moveMonth(state, control.dataset.calendarAction);
      const day = event.target.closest('[data-training-date]');
      if (day) state.onSelect(day.dataset.trainingDate);
    });
    return state;
  }

  window.renderTrainingCalendar = (sessions, { onSelect, selectedDate = null }) => {
    const root = document.getElementById('training-calendar');
    if (!root) return;
    if (!calendar || calendar.root !== root) calendar = initializeCalendar(root, sessions);
    calendar.counts = trainingCounts(sessions);
    calendar.onSelect = onSelect;
    calendar.selectedDate = selectedDate;
    renderCalendar(calendar);
  };
})();
