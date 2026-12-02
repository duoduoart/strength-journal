'use strict';

(() => {
  const source = 'https://github.com/hitmanrepo/open-exercise-illustrations/tree/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/';
  const demos = [
    { key: 'deadlift', title: '硬拉', group: 'lower', label: '臀部与大腿后侧', variants: [['deadlift', '传统杠铃硬拉示例']] },
    { key: 'seated-cable-row', title: '坐姿划船', aliases: ['坐姿滑船'], group: 'upper', label: '背部', variants: [['seated-cable-row', '绳索坐姿划船示例']] },
    { key: 'lat-pulldown', title: '高位下拉', group: 'upper', label: '背部', variants: [['lat-pulldown', '高位下拉']] },
    { key: 'pull-up', title: '引体向上', group: 'upper', label: '背部', variants: [['pull-up', '正握引体向上示例']] },
    { key: 'pec-deck', title: '蝴蝶机夹胸', aliases: ['蝴蝶机夹'], group: 'upper', label: '胸部', variants: [['pec-deck', '蝴蝶机夹胸']] },
    { key: 'smith-machine-bench-press', title: '史密斯平板卧推', group: 'upper', label: '胸部', variants: [['smith-machine-bench-press', '史密斯平板卧推']] },
    { key: 'dumbbell-shoulder-press', title: '坐姿哑铃推肩', group: 'upper', label: '肩部', variants: [['dumbbell-shoulder-press', '坐姿哑铃推肩']] },
    { key: 'seated-dumbbell-curl', title: '坐姿二头弯举', group: 'upper', label: '手臂', variants: [['seated-dumbbell-curl', '坐姿哑铃弯举示例']] },
    { key: 'goblet-squat', title: '高脚杯深蹲', group: 'lower', label: '臀腿', variants: [['goblet-squat', '哑铃高脚杯深蹲示例']] },
    { key: 'squat', title: '自由深蹲', group: 'lower', label: '臀腿', variants: [['squat', '杠铃后蹲示例']] },
    { key: 'hip-adduction-machine', title: '内收', group: 'lower', label: '大腿内侧', variants: [['hip-adduction-machine', '坐姿器械髋内收示例']] },
    { key: 'wall-sit', title: '靠墙静蹲', group: 'lower', label: '股四头肌', still: true, variants: [['wall-sit', '靠墙保持静蹲姿势']] },
    {
      key: 'fly', title: '飞鸟', group: 'variants', label: '胸部或肩部',
      variants: [['dumbbell-fly', '哑铃胸部飞鸟'], ['rear-delt-fly', '反向飞鸟']],
      note: '胸部飞鸟与反向飞鸟训练部位不同，可以切换查看两种示例。',
    },
    {
      key: 'hip-abduction-machine', title: '坐姿髋外展', group: 'lower', label: '臀部',
      variants: [['hip-abduction-machine', '坐姿器械髋外展示例']],
    },
  ];
  const motionSources = new Map([
    ['deadlift', 169], ['seated-cable-row', 105], ['lat-pulldown', 104],
    ['pull-up', 244], ['hip-adduction-machine', 247], ['hip-abduction-machine', 158],
  ]);

  const byKey = new Map(demos.map((demo) => [demo.key, demo]));
  const nameToKey = new Map();
  for (const { key, title, aliases = [] } of demos) {
    for (const name of [title, ...aliases]) nameToKey.set(name, key);
  }
  const poster = (asset) => './exercise-media/' + asset + '-still.webp';
  const animation = (asset) => './exercise-media/' + asset + '.webp';
  const playIcon = '<svg class="icon" aria-hidden="true"><use href="#i-play"></use></svg>';
  const get = (id) => document.getElementById(id);

  function demoCard(demo) {
    return '<button class="demo-card" type="button" data-demo-key="' + demo.key + '">'
      + '<span class="demo-thumbnail"><img src="' + poster(demo.variants[0][0]) + '" alt="" loading="lazy" decoding="async">'
      + (demo.still ? '<span class="demo-still-label">静力姿势</span>' : '<span class="demo-play-icon">' + playIcon + '</span>') + '</span>'
      + '<span class="demo-card-copy"><strong>' + demo.title + '</strong><small>' + demo.label + '</small></span></button>';
  }

  function initializeDemos() {
    const preview = get('demo-preview');
    const library = get('demo-library');
    const dialog = get('demo-dialog');
    const variantControl = get('demo-variant-control');
    const variantSelect = get('demo-variant');
    const previewImage = get('demo-dialog-image');
    const playback = get('demo-playback');
    const prefersStill = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let active = null;
    let playing = false;

    preview.innerHTML = demos.slice(0, 3).map(demoCard).join('');
    library.innerHTML = demos.map(demoCard).join('');

    function renderMedia() {
      const [asset, variantName] = active.variants[Number(variantSelect.value) || 0];
      const motionId = playing && motionSources.get(asset);
      const credit = get('demo-original');
      get('demo-dialog-meta').textContent = variantName;
      const note = active.still ? '静力动作以保持姿势为主。'
        : motionId ? '原视频已剪辑为循环片段。' : playing ? '动图交替展示动作的起止姿势。' : '';
      get('demo-caption').textContent = [active.note, note].filter(Boolean).join('');
      credit.href = motionId ? 'https://wger.de/api/v2/video/' + motionId + '/' : source + asset;
      credit.textContent = motionId ? 'Goulart · wger 原视频' : '开源示意图 · CC0';
      get('demo-motion-license').hidden = !motionId;
      previewImage.alt = variantName + '的姿势示意';
      previewImage.src = playing ? animation(motionId ? asset + '-motion' : asset) : poster(asset);
      playback.hidden = !!active.still;
      playback.textContent = playing ? '停止动图' : '播放动图';
    }

    document.addEventListener('click', (event) => {
      const filter = event.target.closest('[data-demo-filter]');
      if (filter) {
        const group = filter.dataset.demoFilter;
        for (const chip of document.querySelectorAll('[data-demo-filter]')) {
          chip.setAttribute('aria-pressed', String(chip === filter));
        }
        const matching = group === 'all' ? demos : demos.filter((demo) => demo.group === group);
        library.innerHTML = matching.map(demoCard).join('');
        return;
      }

      const trigger = event.target.closest('[data-demo-key]');
      const demo = trigger && byKey.get(trigger.dataset.demoKey);
      if (!demo) return;
      active = demo;
      playing = !demo.still && !prefersStill?.matches;
      get('demo-dialog-title').textContent = demo.title;
      variantSelect.replaceChildren(...demo.variants.map(([, label], index) => new Option(label, index)));
      variantControl.hidden = demo.variants.length < 2;
      renderMedia();
      dialog.showModal();
    });

    variantSelect.addEventListener('change', renderMedia);
    playback.addEventListener('click', () => {
      playing = !playing;
      renderMedia();
    });
    dialog.addEventListener('close', () => {
      previewImage.removeAttribute('src');
      active = null;
      playing = false;
    });
  }

  window.exerciseDemos = { keyFor: (name) => nameToKey.get(name.trim()) };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeDemos, { once: true });
  } else {
    initializeDemos();
  }
})();
