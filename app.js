'use strict';

const STORAGE_KEY = 'strength-journal-local-v1';
const STORAGE_VERSION = 2;
const MUSCLE_GROUPS = {
  chest: { label: '胸部', color: '#a9e45c' },
  shoulders: { label: '肩部', color: '#9bd653' },
  back: { label: '背部', color: '#77bf86' },
  squat: { label: '股四头肌 / 臀部', color: '#b9ef68' },
  quadriceps: { label: '股四头肌', color: '#a8e35e' },
  glutes: { label: '臀部', color: '#ade269' },
  adductors: { label: '髋内收肌', color: '#90cb8f' },
  hamstrings: { label: '腘绳肌', color: '#8ecf85' },
  calves: { label: '小腿', color: '#8dce9c' },
  arms: { label: '手臂', color: '#9edc64' },
  core: { label: '核心', color: '#93ca96' },
  uncertain: { label: '待确认', color: '#748176' },
};

const EXERCISE_GUIDE = {
  蝴蝶机夹: ['chest', '胸大肌', '三角肌前束辅助'],
  蝴蝶机夹胸: ['chest', '胸大肌', '三角肌前束辅助'],
  史密斯平板卧推: ['chest', '胸大肌', '肱三头肌、三角肌前束辅助'],
  坐姿哑铃推肩: ['shoulders', '三角肌前束及中束', '肱三头肌辅助'],
  飞鸟: ['uncertain', '待确认', '胸部飞鸟主要练胸大肌，反向飞鸟主要练三角肌后束与上背'],
  坐姿滑船: ['back', '背阔肌、菱形肌和斜方肌中束', '肱二头肌、三角肌后束辅助'],
  坐姿划船: ['back', '背阔肌、菱形肌和斜方肌中束', '肱二头肌、三角肌后束辅助'],
  高脚杯深蹲: ['squat', '股四头肌、臀大肌', '核心提供稳定'],
  自由深蹲: ['squat', '股四头肌、臀大肌', '内收肌与核心辅助'],
  内收: ['adductors', '髋内收肌群', '常见为坐姿器械内收'],
  靠墙静蹲: ['quadriceps', '股四头肌', '臀部辅助稳定'],
  胸部飞鸟: ['chest', '胸大肌', '三角肌前束辅助'],
  反向飞鸟: ['shoulders', '三角肌后束', '菱形肌与斜方肌中束辅助'],
  坐姿髋外展: ['glutes', '臀中肌、臀小肌', ''],
  高位下拉: ['back', '背阔肌', '肱二头肌辅助'],
  引体向上: ['back', '背阔肌', '肱二头肌辅助'],
  硬拉: ['hamstrings', '臀大肌、腘绳肌', '竖脊肌与核心稳定，股四头肌参与起拉'],
  坐姿二头弯举: ['arms', '肱二头肌', '肱肌与肱桡肌辅助'],
  罗马尼亚硬拉: ['hamstrings', '腘绳肌、臀大肌', '躯干肌群保持稳定'],
  臀桥: ['glutes', '臀大肌', '腘绳肌辅助'],
  腿弯举: ['hamstrings', '腘绳肌', ''],
  侧平举: ['shoulders', '三角肌中束', ''],
  平板支撑: ['core', '腹部和躯干稳定肌群', ''],
  俯卧撑: ['chest', '胸大肌', '肱三头肌、三角肌前束辅助，前锯肌稳定肩胛'],
  杠铃平板卧推: ['chest', '胸大肌', '肱三头肌、三角肌前束辅助'],
  上斜哑铃卧推: ['chest', '胸大肌锁骨部', '三角肌前束、肱三头肌辅助'],
  哑铃侧平举: ['shoulders', '三角肌中束', '肩胛周围肌群辅助'],
  绳索面拉: ['shoulders', '三角肌后束、斜方肌中束', '菱形肌与肩外旋肌群辅助'],
  杠铃俯身划船: ['back', '背阔肌、菱形肌和斜方肌中束', '肱二头肌辅助，躯干与髋部肌群提供稳定'],
  单臂哑铃划船: ['back', '背阔肌、菱形肌和斜方肌中束', '三角肌后束、肱二头肌辅助'],
  辅助引体向上: ['back', '背阔肌', '肱二头肌、肱肌辅助'],
  绳索下压: ['arms', '肱三头肌', ''],
  锤式弯举: ['arms', '肱肌、肱桡肌和肱二头肌', ''],
  杠铃臀推: ['glutes', '臀大肌', '腘绳肌、内收肌辅助'],
  保加利亚分腿蹲: ['squat', '前侧支撑腿的股四头肌、臀大肌', '臀中肌辅助稳定骨盆'],
  反向弓步: ['squat', '前侧支撑腿的股四头肌、臀大肌', '核心与髋部肌群提供稳定'],
  坐姿腿举: ['squat', '股四头肌、臀大肌', '髋内收肌辅助'],
  坐姿腿屈伸: ['quadriceps', '股四头肌', ''],
  坐姿腿弯举: ['hamstrings', '腘绳肌', '腓肠肌辅助屈膝'],
  站姿提踵: ['calves', '腓肠肌、比目鱼肌', ''],
  侧平板支撑: ['core', '腹斜肌、腰方肌', '臀中肌辅助稳定骨盆'],
  死虫式: ['core', '腹直肌、腹斜肌和深层腹肌', '躯干保持稳定'],
  鸟狗式: ['core', '竖脊肌、多裂肌和腹部稳定肌群', '臀部与肩部肌群辅助'],
  绳索抗旋推举: ['core', '腹斜肌和深层腹肌', '躯干抵抗绳索的旋转牵拉'],
};

const UNITS = { original: '原记', kg: 'kg', lb: 'lb' };
const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
const $ = (id) => document.getElementById(id);
const formatNumber = new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 2 }).format;

function guideForExercise(name) {
  const trimmed = name.trim();
  if (Object.hasOwn(EXERCISE_GUIDE, trimmed)) return EXERCISE_GUIDE[trimmed];
  const canonical = window.exerciseDemos?.canonicalNameFor?.(trimmed);
  return Object.hasOwn(EXERCISE_GUIDE, canonical) ? EXERCISE_GUIDE[canonical] : undefined;
}

function exercise(name, load, reps, sets) {
  return { name, type: 'reps', group: guideForExercise(name)?.[0] ?? 'uncertain', load, unit: load === null ? 'original' : 'kg', reps, sets };
}

function safe(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function valueIsNumber(value, maximum, whole = false) {
  return Number.isFinite(value) && value > 0 && value <= maximum && (!whole || Number.isInteger(value));
}

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(value + 'T00:00:00Z');
  return Number.isFinite(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value;
}

function textField(value, limit) {
  return typeof value === 'string' && value.length <= limit;
}

function validExercise(item) {
  if (!item || !textField(item.name, 60) || !item.name.trim() || !Object.hasOwn(MUSCLE_GROUPS, item.group)) return false;
  if (item.type === 'timed') {
    return Array.isArray(item.seconds) && item.seconds.length > 0 && item.seconds.length <= 50
      && item.seconds.every((seconds) => valueIsNumber(seconds, 86400));
  }
  return item.type === 'reps' && Object.hasOwn(UNITS, item.unit)
    && (item.load === null || item.load === 0 || valueIsNumber(item.load, 100000))
    && (item.reps === null || valueIsNumber(item.reps, 10000, true)) && valueIsNumber(item.sets, 1000, true);
}

function validSession(session) {
  return !!session && typeof session.id === 'string' && /^[a-zA-Z0-9_-]{1,100}$/.test(session.id)
    && validDate(session.date) && textField(session.title, 80) && session.title.trim().length > 0
    && textField(session.notes, 1000) && textField(session.source, 20)
    && Array.isArray(session.exercises) && session.exercises.length > 0 && session.exercises.length <= 100
    && session.exercises.every(validExercise);
}

function newStorage() {
  return { version: STORAGE_VERSION, sessions: [], deleted: [] };
}

function validStorage(data) {
  return !!data && (data.version === 1 || data.version === STORAGE_VERSION)
    && Array.isArray(data.sessions) && Array.isArray(data.deleted);
}

function normalizeStorage(data) {
  return {
    version: STORAGE_VERSION,
    sessions: data.sessions.filter(validSession),
    deleted: data.deleted.filter((id) => typeof id === 'string'),
  };
}

function readStorage() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (validStorage(data)) return normalizeStorage(data);
  } catch {
    // The empty dashboard remains available when storage is unavailable.
  }
  return newStorage();
}

let storage = readStorage();
let editingId = null;
let toastTimeout;
let selectedHistoryDate = null;
const expanded = { recent: new Set(), history: new Set() };

function records() {
  const byId = new Map(storage.sessions.map((session) => [session.id, session]));
  storage.deleted.forEach((id) => byId.delete(id));
  return [...byId.values()].sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title, 'zh-CN'));
}

function commitStorage(next) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    storage = next;
    return true;
  } catch {
    return false;
  }
}

function summarize(sessions) {
  const totals = { sessions: sessions.length, exercises: 0, dynamic: 0, static: 0, reps: 0, unknownRepSets: 0, seconds: 0, groups: new Map() };
  for (const session of sessions) {
    totals.exercises += session.exercises.length;
    for (const item of session.exercises) {
      const sets = item.type === 'timed' ? item.seconds.length : item.sets;
      if (item.type === 'timed') {
        totals.static += sets;
        totals.seconds += item.seconds.reduce((sum, seconds) => sum + seconds, 0);
      } else {
        totals.dynamic += sets;
        if (item.reps === null) totals.unknownRepSets += sets;
        else totals.reps += sets * item.reps;
      }
      totals.groups.set(item.group, (totals.groups.get(item.group) ?? 0) + sets);
    }
  }
  return totals;
}

function dateParts(date) {
  const [year, month, day] = date.split('-').map(Number);
  const weekday = WEEKDAYS[new Date(date + 'T00:00:00Z').getUTCDay()];
  return { year, month, day, weekday };
}

function today() {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(new Date());
}

function sessionRange(sessions, range) {
  if (range === 'all' || !sessions.length) return sessions;
  const todayDate = today();
  const earliest = new Date(todayDate + 'T00:00:00Z');
  earliest.setUTCDate(earliest.getUTCDate() - Number(range) + 1);
  const startDate = earliest.toISOString().slice(0, 10);
  return sessions.filter((session) => session.date >= startDate && session.date <= todayDate);
}

function emptyState(copy) {
  return '<p class="empty-state">' + copy + '</p>';
}

function exerciseMuscles(item) {
  const guide = guideForExercise(item.name);
  if (guide && guide[0] === item.group) return { main: guide[1], detail: guide[2] };
  return { main: MUSCLE_GROUPS[item.group].label, detail: '' };
}

function weightLabel(item) {
  if (item.type === 'timed' || item.load === null) return '—';
  const title = item.unit === 'original' ? ' title="这条记录的重量单位待确认"' : '';
  return formatNumber(item.load) + ' <small class="load-unit"' + title + '>' + UNITS[item.unit] + '</small>';
}

function repetitionsLabel(item) {
  if (item.type === 'timed') return item.seconds.map((seconds) => formatNumber(seconds) + ' 秒').join('、');
  return item.reps === null ? '未记录' : formatNumber(item.reps) + ' 次';
}

function sessionTable(session) {
  const rows = session.exercises.map((item) => {
    const muscles = exerciseMuscles(item);
    const sets = item.type === 'timed' ? item.seconds.length : item.sets;
    const demoKey = window.exerciseDemos.keyFor(item.name);
    const demo = demoKey ? '<button class="exercise-demo-button" type="button" data-demo-key="' + demoKey
      + '" aria-label="查看' + safe(item.name) + '示范"><svg class="icon" aria-hidden="true"><use href="#i-play"></use></svg>看示范</button>' : '';
    return '<tr><td><strong>' + safe(item.name) + '</strong>' + demo + '</td><td>' + weightLabel(item)
      + '</td><td>' + repetitionsLabel(item) + '</td><td>' + formatNumber(sets) + ' 组</td>'
      + '<td><span class="muscle-label' + (item.group === 'uncertain' ? ' is-uncertain' : '') + '">' + safe(muscles.main) + '</span>'
      + (muscles.detail ? '<small class="muscle-detail">' + safe(muscles.detail) + '</small>' : '') + '</td></tr>';
  }).join('');
  return '<div class="session-table-wrap"><table class="session-table"><thead><tr><th scope="col">动作</th>'
    + '<th scope="col">重量</th><th scope="col">每组次数 / 时长</th><th scope="col">组数</th><th scope="col">肌群</th>'
    + '</tr></thead><tbody>' + rows + '</tbody></table></div>';
}

function sessionCard(session, list) {
  const { year, month, day, weekday } = dateParts(session.date);
  const totals = summarize([session]);
  const isExpanded = expanded[list].has(session.id);
  const contentId = list + '-' + session.id;
  return '<article class="session-card"><button type="button" class="session-header" data-toggle-session="' + safe(session.id)
    + '" data-list="' + list + '" aria-expanded="' + isExpanded + '" aria-controls="' + contentId + '">'
    + '<span class="session-date"><span class="session-day">' + String(day).padStart(2, '0') + '</span><span class="session-month">'
    + month + '月</span></span><span class="session-heading"><strong>' + safe(session.title) + '</strong><small>'
    + year + '年' + month + '月' + day + '日 · ' + weekday + '</small></span>'
    + '<span class="session-meta">' + totals.exercises + ' 个动作 · ' + (totals.dynamic + totals.static) + ' 组</span>'
    + '<span class="session-chevron" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span></button>'
    + '<div class="session-body" id="' + contentId + '"' + (isExpanded ? '' : ' hidden') + '>'
    + sessionTable(session) + (session.notes ? '<p class="session-notes">' + safe(session.notes) + '</p>' : '')
    + '<div class="session-actions"><span>' + safe(session.source) + '</span>'
    + '<button type="button" class="button button-secondary" data-edit-session="' + safe(session.id) + '">编辑记录</button></div></div></article>';
}

function muscleChart(groups) {
  if (!groups.size) return emptyState('添加训练后即可查看肌群分布。');
  const items = [...groups].filter(([id]) => id !== 'uncertain').sort((a, b) => b[1] - a[1]);
  if (groups.has('uncertain')) items.push(['uncertain', groups.get('uncertain')]);
  const max = Math.max(...groups.values());
  return items.map(([id, sets]) => {
    const { label, color } = MUSCLE_GROUPS[id];
    return '<div class="muscle-row' + (id === 'uncertain' ? ' is-uncertain' : '') + '" style="--bar-color:' + color + '">'
      + '<span class="muscle-name">' + label + '</span><span class="muscle-track" aria-hidden="true">'
      + '<span class="muscle-fill" style="width:' + (sets / max * 100) + '%"></span></span>'
      + '<span class="muscle-count">' + formatNumber(sets) + ' 组</span></div>';
  }).join('');
}

function renderDashboard(sessions) {
  const selected = sessionRange(sessions, $('dashboard-range').value);
  const totals = summarize(selected);
  $('metric-sessions').textContent = formatNumber(totals.sessions);
  $('metric-exercises').textContent = formatNumber(totals.exercises);
  $('metric-sets').textContent = formatNumber(totals.dynamic + totals.static);
  $('metric-reps').textContent = formatNumber(totals.reps);
  $('metric-set-detail').textContent = formatNumber(totals.dynamic) + ' 动态组 · ' + formatNumber(totals.static) + ' 静力组';
  const repNotes = [];
  if (totals.unknownRepSets) repNotes.push(formatNumber(totals.unknownRepSets) + ' 组未记次数');
  if (totals.static) repNotes.push('另有 ' + formatNumber(totals.seconds) + ' 秒静力');
  $('metric-rep-detail').textContent = repNotes.join(' · ') || '累计动态重复';
  $('muscle-chart').innerHTML = muscleChart(totals.groups);
  $('recent-sessions').innerHTML = selected.length
    ? selected.slice(0, 2).map((session) => sessionCard(session, 'recent')).join('')
    : emptyState('添加训练后，最近的记录会显示在这里。');
}

function renderHistory(sessions) {
  if (selectedHistoryDate && !sessions.some((session) => session.date === selectedHistoryDate)) selectedHistoryDate = null;
  const query = $('history-search').value.trim().toLowerCase();
  const matching = sessions.filter((session) => selectedHistoryDate ? session.date === selectedHistoryDate : !query
    || [session.date, session.title, session.notes, ...session.exercises.map((item) => item.name)]
      .some((part) => part.toLowerCase().includes(query)));
  const date = selectedHistoryDate && dateParts(selectedHistoryDate);
  $('history-list-heading').textContent = date ? date.month + ' 月 ' + date.day + ' 日 · ' + date.weekday : query ? '搜索结果' : '全部训练';
  $('history-count').textContent = matching.length + ' 次训练';
  $('clear-history-date').hidden = !selectedHistoryDate;
  $('history-sessions').innerHTML = matching.length
    ? matching.map((session) => sessionCard(session, 'history')).join('')
    : emptyState(query ? '没有找到匹配的训练。' : '目前还没有训练记录。');
  window.renderTrainingCalendar(sessions, { onSelect: selectHistoryDate, selectedDate: selectedHistoryDate });
}

function selectHistoryDate(date) {
  const sessions = records();
  selectedHistoryDate = date;
  $('history-search').value = '';
  for (const session of sessions) {
    if (session.date === date) expanded.history.add(session.id);
  }
  renderHistory(sessions);
  const heading = $('history-list-heading');
  heading.focus({ preventScroll: true });
  if (date) heading.scrollIntoView({ block: 'nearest' });
}

const PROGRESS_METRICS = [
  { key: 'kg', label: '负重 · kg', title: '单日最高负重', unit: 'kg' },
  { key: 'lb', label: '负重 · lb', title: '单日最高负重', unit: 'lb' },
  { key: 'original', label: '负重 · 原记', title: '单日最高负重', unit: '原记' },
  { key: 'reps', label: '每组次数', title: '单组最高次数', unit: '次' },
  { key: 'duration', label: '单组时长', title: '最长单组时长', unit: '秒' },
  { key: 'sets', label: '训练组数', title: '当日训练组数', unit: '组' },
];
let activeProgress = { exercise: '', metric: '' };

function progressExerciseName(name) {
  const trimmed = name.trim();
  return trimmed === '坐姿滑船' ? '坐姿划船' : trimmed;
}

function renderProgressOptions(sessions) {
  const select = $('progress-exercise');
  const previousValue = select.value;
  const names = [...new Set(sessions.flatMap((session) => session.exercises.map((item) => progressExerciseName(item.name))))];
  select.innerHTML = names.length
    ? names.map((name) => '<option value="' + safe(name) + '">' + safe(name) + '</option>').join('')
    : '<option value="">暂无动作</option>';
  select.disabled = !names.length;
  select.value = names.includes(previousValue) ? previousValue : (names[0] ?? '');
  renderProgress(sessions);
}

function progressDays(history) {
  const days = new Map();
  for (const { session, item } of history) {
    if (!days.has(session.date)) days.set(session.date, new Map());
    const values = days.get(session.date);
    const sets = item.type === 'timed' ? item.seconds.length : item.sets;
    values.set('sets', { value: (values.get('sets')?.value ?? 0) + sets });
    if (item.type === 'timed') {
      keepProgressMaximum(values, 'duration', Math.max(...item.seconds), item);
    } else {
      keepProgressMaximum(values, 'reps', item.reps, item);
      keepProgressMaximum(values, item.unit, item.load, item);
    }
  }
  return [...days].sort(([a], [b]) => a.localeCompare(b)).map(([date, values]) => ({ date, values }));
}

function keepProgressMaximum(values, key, value, item) {
  if (!Number.isFinite(value)) return;
  const existing = values.get(key);
  if (!existing || value > existing.value || (value === existing.value && item.reps > (existing.item.reps ?? 0))) {
    values.set(key, { value, item });
  }
}

const progressNumberFormatter = new Intl.NumberFormat('zh-CN', { maximumSignificantDigits: 6 });

function formatProgressNumber(value) {
  return value > 0 && value < 0.001 ? value.toExponential(1) : progressNumberFormatter.format(value);
}

function progressCeiling(points) {
  const max = points.reduce((value, point) => Math.max(value, point?.value ?? 0), 0);
  if (!max) return 3;
  const step = Math.max(1, max / 3);
  const magnitude = 10 ** Math.floor(Math.log10(step));
  return 3 * magnitude * [1, 2, 2.5, 5, 10].find((factor) => factor * magnitude >= step);
}

function progressDate(date) {
  const { month, day } = dateParts(date);
  return month + ' 月 ' + day + ' 日';
}

function progressValue(value, metric) {
  return formatProgressNumber(value) + ' ' + metric.unit;
}

function progressSummary(points, metric) {
  if (points.length === 1) return '目前有一条记录作为起点。再次训练后即可在这里比较。';
  const older = points.at(-2);
  const newer = points.at(-1);
  const compare = progressDate(older.date) + '为 ' + progressValue(older.value, metric) + '，'
    + progressDate(newer.date) + '为 ' + progressValue(newer.value, metric) + '。';
  if (!Object.hasOwn(UNITS, metric.key)) return compare;

  const previousReps = older.item.reps;
  const latestReps = newer.item.reps;
  const repsContext = previousReps && latestReps && previousReps !== latestReps
    ? '两次每组分别为 ' + previousReps + ' 次和 ' + latestReps + ' 次。' : '';
  const unitContext = metric.key === 'original'
    ? '负重单位和计重方式待确认。先用它回看训练记录。' : '比较时也要看器械、动作版本和计重方式是否一致。';
  return compare + repsContext + unitContext;
}

function progressPointDetail(point, metric) {
  let context = '';
  if (Object.hasOwn(UNITS, metric.key) && point.item.reps) context = ' · 每组 ' + point.item.reps + ' 次';
  if (metric.key === 'reps' && Number.isFinite(point.item.load)) {
    context = ' · 负重 ' + formatProgressNumber(point.item.load) + ' ' + UNITS[point.item.unit];
  }
  return '<time datetime="' + point.date + '">' + progressDate(point.date) + '</time><strong>'
    + progressValue(point.value, metric) + '</strong><span>' + context + '</span>';
}

function renderProgressChart(container, days, metric) {
  const points = days.map(({ date, values }) => values.has(metric.key) ? { date, ...values.get(metric.key) } : null);
  const recorded = points.filter(Boolean);
  const latest = recorded.at(-1);
  const ceiling = progressCeiling(points);
  const ticks = [ceiling, ceiling * 2 / 3, ceiling / 3, 0].map((value) => '<span>' + formatProgressNumber(value) + '</span>').join('');
  const bars = days.map(({ date }, index) => {
    const point = points[index];
    const shortDate = date.slice(5).replace('-', '/');
    if (!point) return '<div class="progress-missing" aria-label="' + date + ' 未记录"><span>—</span><time datetime="' + date + '">' + shortDate + '</time></div>';
    const selected = date === latest.date;
    return '<button class="progress-point" type="button" data-progress-point="' + index + '" aria-pressed="' + selected
      + '" aria-label="' + date + '，' + progressValue(point.value, metric) + '"><span class="progress-bar-space">'
      + '<span class="progress-bar-shape" style="--point-height:' + point.value / ceiling * 100 + '%"><span>' + formatProgressNumber(point.value)
      + '</span></span></span><time datetime="' + date + '">' + shortDate + '</time></button>';
  }).join('');

  const plot = container.querySelector('[data-progress-plot]');
  plot.innerHTML = '<div class="progress-chart-title"><h3>' + metric.title + '</h3><span>' + metric.unit + '</span></div>'
    + '<div class="progress-plot-grid"><div class="progress-scale" aria-hidden="true">' + ticks + '</div>'
    + '<div class="progress-chart-scroll" role="region" aria-label="' + metric.title + '，按训练日期排列" tabindex="0">'
    + '<div class="progress-bars" style="--point-count:' + days.length + '">' + bars + '</div></div></div>'
    + '<div class="progress-point-detail" data-progress-detail aria-live="polite">' + progressPointDetail(latest, metric) + '</div>'
    + '<p class="progress-summary">' + progressSummary(recorded, metric) + '</p>';
  const scroller = plot.querySelector('.progress-chart-scroll');
  scroller.scrollLeft = scroller.scrollWidth;
  plot.onclick = (event) => {
    const pointButton = event.target.closest('[data-progress-point]');
    if (!pointButton) return;
    plot.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
    pointButton.setAttribute('aria-pressed', 'true');
    plot.querySelector('[data-progress-detail]').innerHTML = progressPointDetail(points[pointButton.dataset.progressPoint], metric);
  };
}

function renderProgress(sessions) {
  const name = $('progress-exercise').value;
  const container = $('progress-content');
  const history = sessions.flatMap((session) => session.exercises
    .filter((item) => progressExerciseName(item.name) === name).map((item) => ({ session, item })));
  if (!history.length) {
    container.innerHTML = emptyState('添加动作后即可按动作查看进步。');
    return;
  }

  const days = progressDays(history);
  const metrics = PROGRESS_METRICS.filter(({ key }) => days.some(({ values }) => values.has(key)));
  const preferred = activeProgress.exercise === name && metrics.find(({ key }) => key === activeProgress.metric);
  const chosen = preferred || metrics[0];
  activeProgress = { exercise: name, metric: chosen.key };
  const toggles = metrics.map(({ key, label }) => '<button type="button" class="progress-metric" data-progress-metric="'
    + key + '" aria-pressed="' + (key === chosen.key) + '">' + label + '</button>').join('');
  const rows = history.map(({ session, item }) => '<tr><td>' + session.date + '</td><td>' + safe(session.title)
    + '<small class="progress-record-name">' + safe(item.name) + '</small></td><td>' + weightLabel(item) + '</td><td>'
    + repetitionsLabel(item) + '</td><td>'
    + formatNumber(item.type === 'timed' ? item.seconds.length : item.sets) + ' 组</td></tr>').join('');
  container.innerHTML = '<section class="progress-chart" aria-label="按日期查看训练表现">'
    + '<div class="progress-metrics" role="group" aria-label="图表指标">' + toggles + '</div><div data-progress-plot></div></section>'
    + '<h2 class="progress-records-title">历次训练</h2>'
    + '<div class="session-table-wrap"><table class="session-table progress-table"><thead><tr><th scope="col">日期</th>'
    + '<th scope="col">训练</th><th scope="col">重量</th><th scope="col">每组次数 / 时长</th><th scope="col">组数</th>'
    + '</tr></thead><tbody>' + rows + '</tbody></table></div>';
  renderProgressChart(container, days, chosen);
  container.querySelector('.progress-metrics').onclick = (event) => {
    const button = event.target.closest('[data-progress-metric]');
    if (!button || button.getAttribute('aria-pressed') === 'true') return;
    container.querySelector('.progress-metric[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    activeProgress.metric = button.dataset.progressMetric;
    renderProgressChart(container, days, metrics.find(({ key }) => key === activeProgress.metric));
  };
}

function render() {
  const sessions = records();
  const latest = sessions[0] && dateParts(sessions[0].date);
  $('latest-status').textContent = latest ? '最近训练 · ' + latest.month + '月' + latest.day + '日' : '等待第一条训练记录';
  renderDashboard(sessions);
  renderHistory(sessions);
  renderProgressOptions(sessions);
}

function field(label, control, modifier = '') {
  return '<label class="field ' + modifier + '"><span>' + label + '</span>' + control + '</label>';
}

function selectOptions(items, selected) {
  return items.map(([value, label]) => '<option value="' + safe(value) + '"' + (value === selected ? ' selected' : '')
    + '>' + safe(label) + '</option>').join('');
}

function addExerciseRow(item = {}) {
  const row = document.createElement('div');
  const type = item.type ?? 'reps';
  const groups = Object.entries(MUSCLE_GROUPS).map(([id, group]) => [id, group.label]);
  row.className = 'exercise-edit-row';
  row.innerHTML = '<div class="exercise-row-head"><strong class="exercise-row-title">动作</strong>'
    + '<button type="button" class="remove-exercise" aria-label="移除此动作">移除</button></div>'
    + '<div class="exercise-inputs">'
    + field('动作名称', '<input data-field="name" list="exercise-names" maxlength="60" required value="' + safe(item.name) + '" placeholder="例如：高脚杯深蹲">', 'exercise-name-field')
    + field('记录方式', '<select data-field="type">' + selectOptions([['reps', '重量和次数'], ['timed', '每组时长']], type) + '</select>')
    + field('主要肌群', '<select data-field="group">' + selectOptions(groups, item.group ?? 'uncertain') + '</select>')
    + field('重量', '<input data-field="load" type="number" min="0" max="100000" step="any" placeholder="可选" value="' + safe(item.load) + '">', 'reps-field')
    + field('单位', '<select data-field="unit">' + selectOptions(Object.entries(UNITS), item.unit ?? 'kg') + '</select>', 'reps-field')
    + field('每组次数', '<input data-field="reps" type="number" min="1" max="10000" step="1" placeholder="未记录时留空" value="' + safe(item.reps) + '">', 'reps-field')
    + field('组数', '<input data-field="sets" type="number" min="1" max="1000" step="1" required value="' + safe(item.sets ?? 3) + '">', 'reps-field')
    + field('每组时长（秒）', '<input data-field="seconds" placeholder="例如：45，35" maxlength="300" required value="'
      + safe(item.seconds?.join('，')) + '">', 'timed-field') + '</div>';
  $('exercise-rows').append(row);
  updateRowType(row, type);
  updateRowLabels();
  return row;
}

function rowControl(row, name) {
  return row.querySelector('[data-field="' + name + '"]');
}

function updateRowType(row, type) {
  for (const wrapper of row.querySelectorAll('.reps-field, .timed-field')) {
    const hide = type === 'timed' ? wrapper.classList.contains('reps-field') : wrapper.classList.contains('timed-field');
    wrapper.hidden = hide;
    wrapper.firstElementChild.nextElementSibling.disabled = hide;
  }
}

function updateRowLabels() {
  const rows = $('exercise-rows').children;
  Array.from(rows).forEach((row, index) => {
    row.querySelector('.exercise-row-title').textContent = '动作 ' + (index + 1);
    row.querySelector('.remove-exercise').setAttribute('aria-label', '移除动作 ' + (index + 1));
  });
  $('add-exercise').disabled = rows.length >= 100;
}

function parseSeconds(raw) {
  const normalized = raw.normalize('NFKC').trim();
  if (!/^\d+(?:\.\d+)?\s*(?:秒)?(?:\s*[,、\s]\s*\d+(?:\.\d+)?\s*(?:秒)?)*$/.test(normalized)) return [];
  return (normalized.match(/\d+(?:\.\d+)?/g) ?? []).map(Number);
}

function itemFromRow(row) {
  const value = (name) => rowControl(row, name).value.trim();
  const common = { name: value('name'), type: value('type'), group: value('group') };
  if (common.type === 'timed') return { ...common, seconds: parseSeconds(value('seconds')) };
  return {
    ...common, load: value('load') === '' ? null : Number(value('load')),
    unit: value('unit'), reps: value('reps') === '' ? null : Number(value('reps')), sets: Number(value('sets')),
  };
}

function showFormMessage(message, isError = true) {
  const field = $('form-message');
  field.textContent = message;
  field.hidden = !message;
  field.classList.toggle('is-error', isError && !!message);
}

function openSession(session = null) {
  editingId = session?.id ?? null;
  $('dialog-title').textContent = session ? '编辑训练' : '记录训练';
  $('session-date').value = session?.date ?? today();
  $('session-title').value = session?.title ?? '';
  $('session-notes').value = session?.notes ?? '';
  $('exercise-rows').replaceChildren();
  $('paste-text').value = '';
  const pasteDetails = $('paste-text').closest('details');
  if (pasteDetails) pasteDetails.open = false;
  $('delete-session').hidden = !session;
  showFormMessage('');
  (session?.exercises ?? [{}]).forEach(addExerciseRow);
  $('session-dialog').showModal();
}

function closeSession() {
  $('session-dialog').close();
  editingId = null;
}

function showToast(message) {
  const toast = $('toast');
  toast.hidden = false;
  toast.textContent = message;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.hidden = true;
    toast.textContent = '';
  }, 4200);
}

function saveSession(event) {
  event.preventDefault();
  try {
    const previous = records().find((session) => session.id === editingId);
    const items = Array.from($('exercise-rows').children).map(itemFromRow);
    if (!items.length) throw new Error('请至少添加一个动作。');
    const invalid = items.findIndex((item) => !validExercise(item));
    if (invalid >= 0) throw new Error('请核对动作 ' + (invalid + 1) + ' 的名称、组数、次数或时长。');
    const session = {
      id: previous?.id ?? (globalThis.crypto?.randomUUID?.() ?? 'log-' + Date.now() + '-' + Math.random().toString(16).slice(2)),
      date: $('session-date').value,
      title: $('session-title').value.trim(),
      source: previous?.source ?? '手动记录',
      notes: $('session-notes').value.trim(),
      exercises: items,
    };
    if (!validSession(session)) throw new Error('请填写有效的训练日期和名称。');
    const current = readStorage();
    const next = {
      ...current,
      sessions: [...current.sessions.filter((item) => item.id !== session.id), session],
      deleted: current.deleted.filter((id) => id !== session.id),
    };
    if (!commitStorage(next)) throw new Error('浏览器无法保存本次更改。请检查存储空间后重试。');
    closeSession();
    expanded.history.add(session.id);
    render();
    showToast(previous ? '训练记录已更新。' : '训练记录已保存。');
  } catch (error) {
    showFormMessage(error.message);
  }
}

function deleteSession() {
  if (!editingId || !window.confirm('删除这次训练记录？')) return;
  const current = readStorage();
  const next = {
    ...current,
    sessions: current.sessions.filter((item) => item.id !== editingId),
    deleted: [...new Set([...current.deleted, editingId])],
  };
  if (!commitStorage(next)) {
    showFormMessage('浏览器无法保存本次更改。请检查存储空间后重试。');
    return;
  }
  closeSession();
  render();
  showToast('训练记录已删除。');
}

function parseCoachLine(raw) {
  const line = raw.normalize('NFKC').trim();
  const repMatch = line.match(/^(.+?)[:\s]*([-+]?\d+(?:\.\d+)?)(?:\s*(kg|lb|公斤|千克|磅|原记))?\s*\/\s*(\d+)\s*\/\s*(\d+)$/i);
  if (repMatch) {
    const [, name, load, rawUnit, reps, sets] = repMatch;
    const item = exercise(name.trim(), Number(load), Number(reps), Number(sets));
    if (/^(lb|磅)$/i.test(rawUnit)) item.unit = 'lb';
    if (rawUnit === '原记') item.unit = 'original';
    return item;
  }
  const setsMatch = line.match(/^(.+?)[:\s]*(\d+)\s*组$/);
  if (setsMatch) return exercise(setsMatch[1].trim(), null, null, Number(setsMatch[2]));
  const timedMatch = line.match(/^(.+?)[:\s]*(\d.*秒.*)$/);
  if (!timedMatch) return null;
  const name = timedMatch[1].trim();
  return {
    name, type: 'timed', group: guideForExercise(name)?.[0] ?? 'uncertain',
    seconds: parseSeconds(timedMatch[2]),
  };
}

function pasteExercises() {
  const lines = $('paste-text').value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  if (!lines.length) {
    showFormMessage('请先粘贴教练发来的动作文字。');
    return;
  }
  const items = lines.map(parseCoachLine);
  const invalid = items.findIndex((item) => !validExercise(item));
  if (invalid >= 0) {
    showFormMessage('无法识别第 ' + (invalid + 1) + ' 行。请检查重量 / 次数 / 组数、仅组数或时长格式。');
    return;
  }
  const rows = $('exercise-rows');
  const unusedRows = Array.from(rows.children).filter((row) => !rowControl(row, 'name').value.trim());
  if (rows.children.length - unusedRows.length + items.length > 100) {
    showFormMessage('一次训练最多可记录 100 个动作条目。');
    return;
  }
  unusedRows.forEach((row) => row.remove());
  items.forEach(addExerciseRow);
  $('paste-text').value = '';
  const pasteDetails = $('paste-text').closest('details');
  if (pasteDetails) pasteDetails.open = false;
  showFormMessage('已填入 ' + items.length + ' 个动作，请核对后保存。', false);
}

function exportData() {
  const backup = { version: STORAGE_VERSION, sessions: records(), deleted: storage.deleted };
  const blob = new Blob([JSON.stringify(backup, null, 2) + '\n'], { type: 'application/json' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.href = url;
  link.download = '力量日记-' + today() + '.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  showToast('已导出训练备份。');
}

async function importData(event) {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  try {
    if (file.size > 2000000) throw new Error('备份文件超过 2 MB。');
    const backup = JSON.parse(await file.text());
    if (!validStorage(backup) || !backup.sessions.every(validSession)) throw new Error('无法识别此训练备份。');
    const data = normalizeStorage(backup);
    const current = readStorage();
    const existing = new Map(current.sessions.map((session) => [session.id, session]));
    const hidden = new Set(current.deleted);
    let count = 0;
    for (const session of data.sessions) {
      if (existing.has(session.id) || hidden.has(session.id)) continue;
      existing.set(session.id, session);
      count++;
    }
    for (const id of data.deleted) {
      if (!existing.has(id)) hidden.add(id);
    }
    const restoredDeletions = hidden.size - current.deleted.length;
    if (!count && !restoredDeletions) {
      showToast('没有可合并的训练更改。');
      return;
    }
    if (!commitStorage({ ...current, sessions: [...existing.values()], deleted: [...hidden] })) {
      throw new Error('浏览器无法保存导入的训练。');
    }
    render();
    showToast(count ? '已导入 ' + count + ' 条训练记录。' : '已合并备份中的删除状态。');
  } catch (error) {
    showToast(error instanceof SyntaxError ? '此文件不是有效的 JSON 备份。' : error.message);
  }
}

function switchView(name) {
  const views = ['overview', 'history', 'exercises', 'progress'];
  const view = views.includes(name) ? name : 'overview';
  for (const id of views) $('view-' + id).hidden = id !== view;
  for (const button of document.querySelectorAll('[data-view]')) {
    const active = button.dataset.view === view;
    button.classList.toggle('is-active', active);
    if (active) {
      button.setAttribute('aria-current', 'page');
      $('page-label').textContent = button.textContent.trim();
    } else button.removeAttribute('aria-current');
  }
}

function toggleSession(button) {
  const id = button.dataset.toggleSession;
  const selections = expanded[button.dataset.list];
  if (selections.has(id)) selections.delete(id);
  else selections.add(id);
  const isExpanded = selections.has(id);
  button.setAttribute('aria-expanded', String(isExpanded));
  $(button.getAttribute('aria-controls')).hidden = !isExpanded;
}

function initialize() {
  const exerciseNames = document.createElement('datalist');
  exerciseNames.id = 'exercise-names';
  exerciseNames.innerHTML = selectOptions(Object.keys(EXERCISE_GUIDE).map((name) => [name, name]));
  document.body.append(exerciseNames);

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-view], [data-add-session], [data-edit-session], [data-toggle-session]');
    if (!button) return;
    event.preventDefault();
    if (button.dataset.view) {
      const hash = '#' + button.dataset.view;
      if (location.hash !== hash) history.pushState(null, '', hash);
      switchView(button.dataset.view);
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else if (button.hasAttribute('data-add-session')) {
      openSession();
    } else if (button.dataset.editSession) {
      const session = records().find((item) => item.id === button.dataset.editSession);
      if (session) openSession(session);
    } else {
      toggleSession(button);
    }
  });
  $('dashboard-range').addEventListener('change', () => renderDashboard(records()));
  $('history-search').addEventListener('input', () => {
    selectedHistoryDate = null;
    renderHistory(records());
  });
  $('clear-history-date').addEventListener('click', () => selectHistoryDate(null));
  $('progress-exercise').addEventListener('change', () => renderProgress(records()));
  $('session-form').addEventListener('submit', saveSession);
  $('add-exercise').addEventListener('click', () => rowControl(addExerciseRow(), 'name').focus());
  $('delete-session').addEventListener('click', deleteSession);
  $('close-dialog').addEventListener('click', closeSession);
  $('cancel-session').addEventListener('click', closeSession);
  $('paste-button').addEventListener('click', pasteExercises);
  $('exercise-rows').addEventListener('click', (event) => {
    const remove = event.target.closest('.remove-exercise');
    if (!remove) return;
    remove.closest('.exercise-edit-row').remove();
    updateRowLabels();
  });
  $('exercise-rows').addEventListener('change', (event) => {
    const control = event.target;
    const row = control.closest('.exercise-edit-row');
    if (control.dataset.field === 'type') updateRowType(row, control.value);
    if (control.dataset.field === 'group') row.dataset.explicitGroup = 'true';
    if (control.dataset.field === 'name' && !row.dataset.explicitGroup) {
      rowControl(row, 'group').value = guideForExercise(control.value)?.[0] ?? 'uncertain';
    }
  });
  $('export-data').addEventListener('click', exportData);
  $('import-data').addEventListener('click', () => $('import-file').click());
  $('import-file').addEventListener('change', importData);
  window.addEventListener('hashchange', () => {
    switchView(location.hash.slice(1));
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      storage = readStorage();
      render();
    }
  });
  switchView(location.hash.slice(1));
  render();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initialize, { once: true });
else initialize();
