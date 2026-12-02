'use strict';

(() => {
  const source = 'https://github.com/hitmanrepo/open-exercise-illustrations/tree/2786aefa4b36a08faeca8114e0d1eb0af3ef6732/images/';
  const demos = [
    { key: 'deadlift', title: '硬拉', group: 'lower', label: '臀部与大腿后侧', equipment: '杠铃', variants: [['deadlift', '传统杠铃硬拉示例']] },
    { key: 'seated-cable-row', title: '坐姿划船', aliases: ['坐姿滑船'], group: 'upper', label: '背部', equipment: '绳索器械', variants: [['seated-cable-row', '绳索坐姿划船示例']] },
    { key: 'lat-pulldown', title: '高位下拉', group: 'upper', label: '背部', equipment: '绳索器械' },
    { key: 'pull-up', title: '引体向上', group: 'upper', label: '背部', equipment: '单杠', variants: [['pull-up', '正握引体向上示例']] },
    { key: 'pec-deck', title: '蝴蝶机夹胸', aliases: ['蝴蝶机夹'], group: 'upper', label: '胸部', equipment: '蝴蝶机' },
    { key: 'smith-machine-bench-press', title: '史密斯平板卧推', group: 'upper', label: '胸部', equipment: '史密斯机' },
    { key: 'dumbbell-shoulder-press', title: '坐姿哑铃推肩', group: 'upper', label: '肩部', equipment: '哑铃' },
    { key: 'seated-dumbbell-curl', title: '坐姿二头弯举', group: 'upper', label: '手臂', equipment: '哑铃', variants: [['seated-dumbbell-curl', '坐姿哑铃弯举示例']] },
    { key: 'goblet-squat', title: '高脚杯深蹲', group: 'lower', label: '臀腿', equipment: '哑铃', variants: [['goblet-squat', '哑铃高脚杯深蹲示例']] },
    { key: 'squat', title: '自由深蹲', group: 'lower', label: '臀腿', equipment: '杠铃', variants: [['squat', '杠铃后蹲示例']] },
    { key: 'hip-adduction-machine', title: '内收', group: 'lower', label: '大腿内侧', equipment: '髋内收机', variants: [['hip-adduction-machine', '坐姿器械髋内收示例']] },
    { key: 'wall-sit', title: '靠墙静蹲', group: 'lower', label: '股四头肌', equipment: '自重', still: true, variants: [['wall-sit', '靠墙保持静蹲姿势']] },
    {
      key: 'fly', title: '飞鸟', group: 'upper', label: '胸部或肩部', equipment: '哑铃',
      variants: [['dumbbell-fly', '哑铃胸部飞鸟'], ['rear-delt-fly', '反向飞鸟']],
      note: '胸部飞鸟与反向飞鸟训练部位不同，可以切换查看两种示例。',
    },
    {
      key: 'hip-abduction-machine', title: '坐姿髋外展', group: 'lower', label: '臀部', equipment: '髋外展机',
      variants: [['hip-abduction-machine', '坐姿器械髋外展示例']],
    },
    { key: 'push-up', title: '俯卧撑', group: 'upper', label: '胸部', equipment: '自重', aliases: ['标准俯卧撑'] },
    { key: 'bench-press', title: '杠铃平板卧推', group: 'upper', label: '胸部', equipment: '杠铃', aliases: ['平板杠铃卧推'] },
    { key: 'incline-dumbbell-press', title: '上斜哑铃卧推', group: 'upper', label: '胸部', equipment: '哑铃', aliases: ['哑铃上斜卧推'] },
    { key: 'lateral-raises', title: '哑铃侧平举', group: 'upper', label: '肩部', equipment: '哑铃', aliases: ['侧平举'] },
    { key: 'face-pulls', title: '绳索面拉', group: 'upper', label: '肩后侧与上背', equipment: '绳索器械', aliases: ['面拉'] },
    { key: 'bent-over-row', title: '杠铃俯身划船', group: 'upper', label: '背部', equipment: '杠铃', aliases: ['俯身杠铃划船'] },
    { key: 'dumbbell-row', title: '单臂哑铃划船', group: 'upper', label: '背部', equipment: '哑铃', aliases: ['哑铃单臂划船', '单手哑铃划船'] },
    { key: 'tricep-pushdowns', title: '绳索下压', group: 'upper', label: '手臂', equipment: '绳索器械', aliases: ['三头下压', '绳索肱三头下压'] },
    { key: 'hammer-curls', title: '锤式弯举', group: 'upper', label: '手臂', equipment: '哑铃', aliases: ['哑铃锤式弯举'] },
    { key: 'assisted-pull-up', title: '辅助引体向上', group: 'upper', label: '背部', equipment: '辅助引体机', aliases: ['助力引体向上', '器械辅助引体向上'] },
    { key: 'romanian-deadlift', title: '罗马尼亚硬拉', group: 'lower', label: '大腿后侧与臀部', equipment: '杠铃', aliases: ['罗马尼亚式硬拉', 'RDL'] },
    { key: 'hip-thrusts', title: '杠铃臀推', group: 'lower', label: '臀部', equipment: '杠铃', aliases: ['杠铃髋推'] },
    { key: 'glute-bridge', title: '臀桥', group: 'lower', label: '臀部', equipment: '自重', aliases: ['仰卧臀桥'] },
    { key: 'bulgarian-split-squat', title: '保加利亚分腿蹲', group: 'lower', label: '臀腿', equipment: '哑铃', aliases: ['保加利亚分腿深蹲', '后脚抬高分腿蹲'] },
    { key: 'reverse-lunge', title: '反向弓步', group: 'lower', label: '臀腿', equipment: '自重', aliases: ['后撤弓步', '后撤弓箭步'] },
    { key: 'leg-press-moving-plate', title: '坐姿腿举', group: 'lower', label: '臀腿', equipment: '腿举机', aliases: ['坐姿腿推'] },
    { key: 'leg-extension', title: '坐姿腿屈伸', group: 'lower', label: '股四头肌', equipment: '腿屈伸机', aliases: ['腿屈伸', '坐姿腿伸展'] },
    { key: 'seated-leg-curl', title: '坐姿腿弯举', group: 'lower', label: '大腿后侧', equipment: '腿弯举机', aliases: ['坐式腿弯举'] },
    { key: 'calf-raises', title: '站姿提踵', group: 'lower', label: '小腿', equipment: '台阶', aliases: ['立姿提踵', '站立提踵'] },
    { key: 'plank', title: '平板支撑', group: 'core', label: '核心', equipment: '自重', aliases: ['前臂平板支撑'], still: true },
    { key: 'side-plank', title: '侧平板支撑', group: 'core', label: '核心', equipment: '自重', aliases: ['侧平板', '侧桥'], still: true },
    { key: 'dead-bug', title: '死虫式', group: 'core', label: '核心', equipment: '自重', aliases: ['死虫'] },
    { key: 'bird-dog', title: '鸟狗式', group: 'core', label: '核心', equipment: '自重', aliases: ['鸟狗'] },
    { key: 'pallof-press', title: '绳索抗旋推举', group: 'core', label: '核心', equipment: '绳索器械', aliases: ['帕洛夫推举', '绳索帕洛夫推'] },
  ].map((demo) => ({ ...demo, variants: demo.variants ?? [[demo.key, demo.title]] }));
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
    'push-up': {
      tips: ['双手撑地，间距略宽于肩，脚尖支撑，收紧腹部和臀部。', '屈肘让胸口向地面靠近，再把地面推开，肩、髋同时升起。'],
      caution: '保持头到脚大致成一直线，避免塌腰或把肘向两侧打开过多。',
    },
    'bench-press': {
      tips: ['仰卧在平凳上，双脚踩实，上背靠稳，双手握杠。', '缓慢把杠铃降向胸部中下段，再平稳推回肩关节上方。'],
      caution: '先设好安全杆或请同伴保护，避免用胸口反弹借力。',
    },
    'incline-dumbbell-press': {
      tips: ['靠稳上斜凳，双脚踩实，把哑铃放在上胸两侧，前臂接近竖直。', '把哑铃推到肩部上方，再缓慢降回上胸两侧。'],
      caution: '臀部贴住凳面，避免过度挺腰或在顶端撞击哑铃。',
    },
    'lateral-raises': {
      tips: ['双手持哑铃自然垂在体侧，站稳，肘部微弯。', '让上臂沿身体两侧略偏前的方向抬起，接近肩高后慢慢放下。'],
      caution: '避免耸肩或摇动身体把哑铃甩起来。',
    },
    'face-pulls': {
      tips: ['把绳索滑轮调到脸部附近的高度，握住绳索两端，站稳。', '屈肘向后拉，让双手分开到脸两侧，再慢慢送回。'],
      caution: '避免后仰借力，选能稳住躯干的重量。',
    },
    'bent-over-row': {
      tips: ['微屈膝，从髋部折叠前倾，收紧躯干，让杠铃自然垂在身前。', '肘部向后，把杠铃拉向上腹，再缓慢伸臂下放。'],
      caution: '保持前倾角度，避免每次拉起时挺身借力。',
    },
    'dumbbell-row': {
      tips: ['一手及同侧膝盖撑凳，另一脚踩地，持哑铃的手自然下垂。', '肘部向后上方拉，把哑铃带向腰侧，再慢慢放下。'],
      caution: '保持肩和骨盆朝向地面，避免转身抬高哑铃。',
    },
    'tricep-pushdowns': {
      tips: ['面对高位滑轮，握住把手，上臂贴近身体，肘部弯曲。', '伸肘把把手推向大腿，再控制屈肘回到起始位置。'],
      caution: '肘部留在身体两侧，避免用肩膀或体重压下重量。',
    },
    'hammer-curls': {
      tips: ['双手各握一只哑铃，掌心相对，肘部靠近身体。', '保持掌心相对并屈肘上举，然后缓慢下放。'],
      caution: '避免摇晃躯干借力，手腕尽量保持平直。',
    },
    'assisted-pull-up': {
      tips: ['选好辅助配重，扶稳把手后双膝放上托垫。常见配重式器械的配重越大，辅助越多。', '肘部向下拉，让身体升向把手，再控制下放至手臂伸展。'],
      caution: '上下器械时抓牢把手，留意托垫会随配重移动。',
    },
    'romanian-deadlift': {
      tips: ['从站姿持杠开始，膝盖微弯，臀部向后移，杠铃贴近大腿下放。', '下放到大腿后侧有牵拉且背部仍能保持稳定的位置，再伸髋站直。'],
      caution: '保持膝盖轻微弯曲，避免为了让杠铃触地而弓背。',
    },
    'hip-thrusts': {
      tips: ['上背靠稳固定的凳边，双脚踩实，把带护垫的杠铃放在髋部折痕处。', '脚掌蹬地，把髋抬到躯干与大腿大致成线，再控制下放。'],
      caution: '顶端用臀部完成伸髋，避免向后挺腰追求高度。',
    },
    'glute-bridge': {
      tips: ['仰卧屈膝，双脚与髋大致同宽，脚掌踩稳地面。', '脚掌蹬地、收紧臀部，把髋抬起，再慢慢回到地面。'],
      caution: '髋抬到肩、髋和膝大致成线即可，避免用腰部顶高。',
    },
    'bulgarian-split-squat': {
      tips: ['双手持哑铃，后脚搭凳，前脚踩实，调整站距至身体站稳。', '弯曲双膝，让后膝自然向地面下落，再以前脚发力站起。'],
      caution: '让前膝沿脚尖方向活动，避免前脚脚跟离地。',
    },
    'reverse-lunge': {
      tips: ['徒手站稳，一只脚向后跨，前脚全掌保持踩地。', '屈双膝降低身体，用前脚蹬地站起，把后脚收回。'],
      caution: '控制后膝下降，避免撞到地面或依靠后脚蹬起。',
    },
    'leg-press-moving-plate': {
      tips: ['坐在固定座椅上，背和臀靠稳，双脚全掌踩住活动踏板。', '沿脚尖方向伸膝伸髋，把踏板推远，再慢慢屈膝让踏板回移。'],
      caution: '踏板回程以骨盆仍能贴稳靠背为限，顶端避免猛锁膝。',
    },
    'leg-extension': {
      tips: ['调整靠背和座椅，让膝关节与器械转轴大致对齐，腿垫贴在踝上方。', '伸膝抬起小腿，接近伸直后控制垫子下降。'],
      caution: '臀部留在座椅上，避免甩腿加速或硬顶关节。',
    },
    'seated-leg-curl': {
      tips: ['坐稳靠背，让膝关节与器械转轴大致对齐，腿垫贴在小腿下端后侧，压腿垫固定大腿。', '屈膝，把小腿拉向座椅下方，再缓慢回伸。'],
      caution: '让腿垫受控回程，避免抬臀借力或让配重回弹。',
    },
    'calf-raises': {
      tips: ['前脚掌踩稳台阶，脚跟悬空，可扶固定支撑保持平衡。', '抬高脚跟，再缓慢下放到脚踝和小腿舒适的范围。'],
      caution: '避免在台阶边缘弹跳，脚跟下放时保持控制。',
    },
    'plank': {
      tips: ['前臂和脚尖撑地，肘部放在肩正下方。', '收紧腹部和臀部，让头、背、髋大致成一直线，保持自然呼吸。'],
      caution: '一旦稳不住腰背就结束这一组，避免塌腰硬撑。',
    },
    'side-plank': {
      tips: ['侧躺用一侧前臂撑地，肘部放在肩正下方，双腿伸直。', '从脚侧和前臂发力抬髋，让肩、髋和脚踝大致成线，保持呼吸。'],
      caution: '避免髋部下沉或躯干朝地面转动。',
    },
    'dead-bug': {
      tips: ['仰卧，双手伸向上方，把髋和膝弯至约直角，稳住骨盆与腰背。', '慢慢伸出一侧手臂和对侧腿，再收回换边。'],
      caution: '伸到腰背仍能稳住的位置即可，避免腰部拱起。',
    },
    'bird-dog': {
      tips: ['四点跪撑，双手在肩下，膝盖在髋下，稳住腰背。', '同时伸出一侧手臂和对侧腿，停稳后慢慢收回，再换边。'],
      caution: '避免为了抬高腿而挺腰或翻转骨盆。',
    },
    'pallof-press': {
      tips: ['身体侧对胸高的绳索滑轮，双手握住把手，收在胸前。', '把手向正前方推出，短暂停留，再缓慢收回。两侧都做。'],
      caution: '让胸口和骨盆保持朝前，避免被绳索拉着转身。',
    },
  };

  const normalizeSearch = (value) => value.normalize('NFKC').toLowerCase().replaceAll('-', ' ').trim();
  const byKey = new Map(demos.map((demo) => [demo.key, demo]));
  const byName = new Map();
  for (const demo of demos) {
    for (const name of [demo.title, ...(demo.aliases ?? [])]) byName.set(normalizeSearch(name), demo);
  }
  const poster = (asset) => './exercise-media/' + asset + '-still.webp';
  const animation = (asset) => './exercise-media/' + asset + '.webp';
  const playIcon = '<svg class="icon" aria-hidden="true"><use href="#i-play"></use></svg>';
  const get = (id) => document.getElementById(id);
  const muscleGuides = window.strengthExerciseMuscles ?? {};

  function demoCard(demo) {
    return '<button class="demo-card" type="button" data-demo-key="' + demo.key + '">'
      + '<span class="demo-thumbnail"><img src="' + poster(demo.variants[0][0]) + '" alt="" loading="lazy" decoding="async">'
      + (demo.still ? '<span class="demo-still-label">静力姿势</span>' : '<span class="demo-play-icon">' + playIcon + '</span>') + '</span>'
      + '<span class="demo-card-copy"><strong>' + demo.title + '</strong><small>' + demo.label + ' · ' + demo.equipment + '</small></span></button>';
  }

  function initializeDemos() {
    const preview = get('demo-preview');
    const library = get('demo-library');
    const search = get('demo-search');
    const resultCount = get('demo-result-count');
    const emptyState = get('demo-empty');
    const dialog = get('demo-dialog');
    const variantControl = get('demo-variant-control');
    const variantSelect = get('demo-variant');
    const previewImage = get('demo-dialog-image');
    const playback = get('demo-playback');
    const techniquePanel = get('demo-technique');
    const tipList = get('demo-tip-list');
    const caution = get('demo-caution');
    const musclePanel = get('demo-muscles');
    const muscleAtlas = get('demo-muscle-atlas');
    const primaryMuscles = get('demo-primary-muscles');
    const secondaryMuscles = get('demo-secondary-muscles');
    const secondaryGroup = get('demo-secondary-muscle-group');
    const canvases = { front: get('demo-muscle-front'), back: get('demo-muscle-back') };
    const prefersStill = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    let active = null;
    let playing = false;
    let group = 'all';

    preview.innerHTML = demos.slice(0, 3).map(demoCard).join('');

    function renderLibrary() {
      const terms = normalizeSearch(search?.value ?? '').split(/\s+/).filter(Boolean);
      const matching = demos.filter((demo) => {
        if (group === 'variants' && demo.variants.length < 2) return false;
        if (group !== 'all' && group !== 'variants' && demo.group !== group) return false;
        const muscleNames = demo.variants.flatMap(([asset]) => {
          const muscles = muscleGuides[asset];
          return muscles ? [...muscles.primary, ...muscles.secondary] : [];
        });
        const keywords = [demo.title, demo.label, demo.equipment, ...(demo.aliases ?? []), ...demo.variants.flat(), ...muscleNames];
        const text = normalizeSearch(keywords.join(' '));
        return terms.every((term) => text.includes(term));
      });
      library.innerHTML = matching.map(demoCard).join('');
      if (resultCount) resultCount.textContent = matching.length + ' 个动作';
      if (emptyState) emptyState.hidden = matching.length !== 0;
    }

    search?.addEventListener('input', renderLibrary);
    renderLibrary();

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

    function renderMuscles(asset) {
      if (!musclePanel) return;
      const muscles = muscleGuides[asset];
      musclePanel.hidden = !muscles;
      if (!muscles) return;
      primaryMuscles.textContent = muscles.primary.join('、');
      secondaryGroup.hidden = muscles.secondary.length === 0;
      secondaryMuscles.textContent = muscles.secondary.join('、');

      const painted = window.strengthMuscleMap?.draw(canvases, muscles) === true;
      muscleAtlas.hidden = !painted;
      if (painted && !prefersStill?.matches) {
        for (const canvas of Object.values(canvases)) {
          canvas.animate?.([{ opacity: 0.3 }, { opacity: 1 }], { duration: 300, easing: 'ease-out' });
        }
      }
    }

    function renderVariant() {
      const asset = renderMedia();
      renderMuscles(asset);
      const guide = technique[asset];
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
        group = filter.dataset.demoFilter;
        for (const chip of document.querySelectorAll('[data-demo-filter]')) {
          chip.setAttribute('aria-pressed', String(chip === filter));
        }
        renderLibrary();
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
      if (!active || active.still) return;
      playing = !playing;
      renderMedia();
    });
    dialog.addEventListener('close', () => {
      previewImage.removeAttribute('src');
      active = null;
      playing = false;
    });
  }

  window.exerciseDemos = {
    keyFor: (name) => byName.get(normalizeSearch(name))?.key,
    canonicalNameFor: (name) => byName.get(normalizeSearch(name))?.title,
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeDemos, { once: true });
  } else {
    initializeDemos();
  }
})();
