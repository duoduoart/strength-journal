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

  const technique = {
    'deadlift': {
      tips: ['杠铃放在脚掌中部上方，屈髋屈膝握杠，起拉前收紧躯干。', '双脚蹬地，伸髋伸膝站直，让杠铃贴近腿上下移动。'],
      caution: '平稳起拉，站直时避免刻意向后仰。',
    },
    'seated-cable-row': {
      tips: ['双脚踩稳踏板，膝盖微弯，坐直后伸手握住把手。', '肘部沿身体两侧向后拉，把手靠近腰腹后慢慢送回。'],
      caution: '保持躯干稳定，避免前后摆动借力。',
    },
    'lat-pulldown': {
      tips: ['调好压腿垫，双脚踩稳，双手正握，握距略宽于肩。', '肘部朝下，把横杆拉向上胸，再慢慢伸直手臂。'],
      caution: '横杆走身体前方，避免向颈后拉或大幅后仰。',
    },
    'pull-up': {
      tips: ['双手正握横杆，握距略宽于肩，收紧躯干，让双腿保持稳定。', '肘部向下带动身体上升，下巴接近或超过横杆后缓慢下放。'],
      caution: '避免甩腿借力或为了过杆向前伸下巴。',
    },
    'pec-deck': {
      tips: ['调座椅，让手柄大致与胸部同高，背部靠稳，肘部微弯。', '沿弧线把手柄向胸前合拢，再控制速度打开。'],
      caution: '在肩部舒适的范围内打开，避免把上臂硬拉到身后。',
    },
    'smith-machine-bench-press': {
      tips: ['躺平、双脚踩稳，用空杆调整长凳，让杠铃下降到胸部附近。', '手腕保持在前臂上方，平稳下放，再顺着导轨推起。'],
      caution: '上重量前确认能顺利挂钩，并设好安全挡。',
    },
    'dumbbell-shoulder-press': {
      tips: ['双脚踩实，背部靠稳，哑铃放在肩两侧，手腕对齐前臂。', '向头顶上方推起，再慢慢回到肩高附近。'],
      caution: '让肋骨和骨盆保持稳定，避免挺腰借力。',
    },
    'seated-dumbbell-curl': {
      tips: ['坐稳，双臂自然垂在身体两侧，手腕保持平直。', '上臂贴近身体，通过屈肘把哑铃向上弯举，再慢慢放下。'],
      caution: '避免摇晃躯干或把肘推到前面借力。',
    },
    'goblet-squat': {
      tips: ['双手把哑铃竖抱在胸前，脚掌踩实，双脚略向外。', '屈髋屈膝下蹲，膝盖沿脚尖方向移动，接着蹬地站起。'],
      caution: '蹲到还能稳住脚掌和躯干的深度，避免硬追幅度。',
    },
    'squat': {
      tips: ['把杠铃稳放在上背，双脚踩实，下蹲前收紧躯干。', '髋和膝一起弯曲，让膝盖与脚尖方向一致，再稳稳站起。'],
      caution: '在深蹲架内先调好安全杆的高度，再上训练重量。',
    },
    'hip-adduction-machine': {
      tips: ['坐稳靠背，让阻力垫贴在大腿内侧，调好舒适的起始开度。', '用大腿向内夹拢，再慢慢回到起始位置。'],
      caution: '避免快速回弹或强行拉大开度。',
    },
    'wall-sit': {
      tips: ['背靠墙，脚掌踩稳并略向前移，沿墙下滑到能稳住的高度。', '保持背部贴墙、膝盖对准脚尖，维持姿势时自然呼吸。'],
      caution: '保持到姿势开始松动前，避免屏气硬撑。',
    },
    'dumbbell-fly': {
      tips: ['仰卧在平凳上，哑铃举到胸部上方，手掌相对，肘部微弯。', '保持肘部角度，沿弧线打开双臂，再把哑铃合回胸部上方。'],
      caution: '在肩部舒适的范围内打开，避免用重量硬拉幅度。',
    },
    'rear-delt-fly': {
      tips: ['站姿微屈膝，从髋部前倾，背部保持稳定，手臂自然下垂。', '肘部微弯，沿弧线向两侧展开上臂，然后慢慢放下。'],
      caution: '避免耸肩或抬起躯干借力。',
    },
    'hip-abduction-machine': {
      tips: ['坐稳靠背，让阻力垫贴在大腿外侧，双脚放稳。', '用大腿向外推开阻力垫，再慢慢合回起始位置。'],
      caution: '保持骨盆稳定，避免晃动身体来扩大幅度。',
    },
  };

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
    const techniquePanel = get('demo-technique');
    const tipList = get('demo-tip-list');
    const caution = get('demo-caution');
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
      credit.textContent = motionId ? 'Goulart · wger 素材来源' : '开源示意图 · CC0';
      get('demo-motion-license').hidden = !motionId;
      previewImage.alt = variantName + '的姿势示意';
      previewImage.src = playing ? animation(motionId ? asset + '-motion' : asset) : poster(asset);
      playback.hidden = !!active.still;
      playback.textContent = playing ? '停止动图' : '播放动图';
      return asset;
    }

    function renderVariant() {
      const guide = technique[renderMedia()];
      techniquePanel.hidden = !guide;
      if (!guide) return;
      tipList.replaceChildren(...guide.tips.map((text) => {
        const item = document.createElement('li');
        item.textContent = text;
        return item;
      }));
      caution.textContent = guide.caution;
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
      renderVariant();
      dialog.showModal();
      dialog.querySelector('.demo-dialog-body').scrollTop = 0;
    });

    variantSelect.addEventListener('change', renderVariant);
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
