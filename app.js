(function(){
  'use strict';
  var TAGS = ['准备','配合','结束','须知','问询','引导','问诊'];

  function P(t, s, slow){ return { t:t, s:s, slow:!!slow } }

  var PRESETS = [
    { id:'ask', name:'常规问诊', note:'问诊不只是播——听老人回答完，再点下一句。', cards:[
      P('问诊','您哪里不舒服？先慢慢说', true),
      P('问诊','这个情况有多长时间了？', true),
      P('问诊','是一直疼，还是一阵一阵地疼？'),
      P('问询','有没有发烧、咳嗽、拉肚子？'),
      P('问询','以前有没有过这个毛病？'),
      P('问询','有没有高血压、糖尿病、心脏病？', true),
      P('问询','以前做过什么手术吗？'),
      P('问询','对什么药物过敏吗？'),
      P('问询','现在都在吃哪些药？'),
      P('问询','抽烟、喝酒吗？'),
      P('问诊','大小便正常吗？'),
      P('问诊','胃口怎么样？晚上睡得好吗？'),
      P('引导','慢慢说，不着急，想到哪儿说到哪儿', true),
      P('须知','我先给您开检查，做完拿回来给我看')
    ]},
    { id:'all', name:'通用', note:'换哪个科室都用得上的兜底话。', cards:[
      P('引导','您慢点儿走，不着急，小心脚下', true),
      P('引导','家属进来一位陪着，其他人在门口等'),
      P('问询','您能听清我说话吗？听不清我再给您说一遍', true),
      P('须知','报告出来以后，拿给您的主管医生看'),
      P('须知','叫到名字请答应一声，再进来')
    ]},
    { id:'ecg', name:'心电图', note:'按检查流程从上往下排序，一位患者从头点到尾。', cards:[
      P('准备','手机、钥匙从口袋里拿出来，放在枕头旁边'),
      P('准备','把外套脱了，上衣撩起来，平躺在检查床上', true),
      P('准备','两条裤腿卷上去，把脚踝露出来'),
      P('配合','现在要贴电极片了，导电胶有点凉，忍一下就好', true),
      P('配合','躺好别动，全身放松，正常呼吸，不要说话', true),
      P('结束','好了，可以起来了，我把电极片取下来'),
      P('结束','身上剩下的胶用纸擦一下就干净了'),
      P('须知','报告领取方式请以本院告知为准', true)
    ]},
    { id:'holter', name:'动态心电图', note:'佩戴交代，一句没听清第二天就得返工。', cards:[
      P('须知','佩戴时长和注意事项请按本次检查单说明', true),
      P('须知','电极片松脱或设备异常，请及时联系检查科室', true),
      P('须知','日常活动都可以，先别做剧烈运动'),
      P('须知','归还设备的时间和地点，请看检查单')
    ]},
    { id:'blood', name:'静脉采血', note:'窗口高频，语速快、音量大是常态。', cards:[
      P('准备','袖子卷起来，胳膊放平，手握拳'),
      P('配合','扎针有点疼，胳膊别动'),
      P('配合','好了，松拳'),
      P('结束','请按现场医护人员指示按压针眼，先别揉', true),
      P('须知','抽血后饮食请按本次检查要求')
    ]},
    { id:'us', name:'B超彩超', note:'指令最多：吸气、憋住、侧身，节奏跟机器走。', cards:[
      P('须知','这项检查是否需要憋尿，请以本次检查单为准', true),
      P('准备','把肚子露出来，涂的耦合剂是凉的，别紧张'),
      P('配合','深吸一口气，肚子鼓起来，憋住别动'),
      P('配合','好，可以正常呼吸了'),
      P('配合','朝我这边侧躺，腿蜷起来'),
      P('结束','做完把肚子上的胶用纸擦干净，纸扔这边')
    ]},
    { id:'xray', name:'放射DR·CT', note:'摘金属加屏气口令，一句没听清就要重拍。', cards:[
      P('问询','有没有怀孕，或者可能怀孕？有的话提前告诉我', true),
      P('准备','项链、手机、钥匙、腰带，金属的都摘下来放篮子里'),
      P('准备','文胸带钢圈的要脱掉，更衣室在那边，有罩衫'),
      P('准备','站到检查板前面，胸口贴紧板子'),
      P('配合','吸一口气——憋住，不要动'),
      P('配合','好，呼吸吧'),
      P('须知','报告领取时间和方式，请以本院告知为准')
    ]},
    { id:'mri', name:'磁共振', note:'安全筛查的话最不能说漏，也最值得慢速重复。', cards:[
      P('问询','体内有植入物或做过手术，请主动告知检查人员并完成安全筛查', true),
      P('须知','进入检查室前，请按现场人员要求完成物品和安全检查', true),
      P('准备','机器声音很大，先给您戴上耳塞'),
      P('配合','检查中尽量保持不动，预计时间请问现场工作人员', true),
      P('须知','有不舒服就捏手里这个气囊，我们在外面看得见您')
    ]},
    { id:'endo', name:'胃镜', note:'麻药含服和体位交代，直接影响检查顺利程度。', cards:[
      P('准备','用药方式请听现场医护人员单独说明', true),
      P('准备','左侧躺好，咬住这个牙垫，用手扶住'),
      P('配合','口水让它自己流出来，不要往下咽'),
      P('须知','检查后何时喝水和进食，请按本次医嘱', true)
    ]},
    { id:'eye', name:'眼科', note:'仪器对位口令加散瞳后的安全交代。', cards:[
      P('准备','下巴放到托上，额头贴紧上面的横杆'),
      P('配合','眼睛睁大，跟着我的灯光看，别眨'),
      P('须知','散瞳药水滴完闭眼歇一会儿，看东西发花是正常的', true),
      P('须知','散瞳后视物可能模糊，请向医生确认何时可以驾驶', true)
    ]},
    { id:'dental', name:'口腔', note:'嘴里有器械说不了话，全靠短口令。', cards:[
      P('配合','嘴张大，头往后仰一点'),
      P('配合','头往左边转一点'),
      P('配合','头往右边转一点'),
      P('配合','漱口水含着漱一漱，吐到杯子里'),
      P('配合','要打麻药了，会有点胀，别躲')
    ]},
    { id:'iv', name:'输液注射', note:'人流快、噪声大，交代要短。', cards:[
      P('引导','叫到名字再过来，找空位坐'),
      P('须知','滴速已经调好，不要自己动那个调节轮', true),
      P('须知','扎针的地方要是胀、疼，随时叫我们'),
      P('结束','拔针后请按现场医护人员指示按压针眼')
    ]}
  ];

  /* ---------- 状态与持久化 ---------- */
  var LS_KEY = 'keshi-bobao-v1';
  var canPersist = true;
  var state = null;

  function defaults(){
    return { v:1, packs:JSON.parse(JSON.stringify(PRESETS)), settings:{ rate:0.85, elder:false, dept:'ecg' } };
  }
  function load(){
    try{
      var raw = localStorage.getItem(LS_KEY);
      if(!raw) return null;
      var s = JSON.parse(raw);
      if(!s || s.v !== 1 || !Array.isArray(s.packs) || !s.packs.length || !s.settings || typeof s.settings !== 'object') return null;
      if(!s.packs.every(function(p){ return p && typeof p.id === 'string' && typeof p.name === 'string' && Array.isArray(p.cards) && p.cards.every(function(c){ return c && typeof c.t === 'string' && typeof c.s === 'string' }) })) return null;
      return s;
    }catch(e){ canPersist = false; return null }
  }
  function save(){
    if(!canPersist) return;
    try{ localStorage.setItem(LS_KEY, JSON.stringify(state)) }catch(e){ canPersist = false; showPersistWarn() }
  }
  function showPersistWarn(){ var w = document.getElementById('persistWarn'); if(w) w.hidden = false }

  state = load();
  if(!state){ state = defaults(); try{ localStorage.setItem(LS_KEY, JSON.stringify(state)) }catch(e){ canPersist = false; showPersistWarn() } }
  else { try{ localStorage.setItem(LS_KEY, JSON.stringify(state)) }catch(e){ canPersist = false; showPersistWarn() } }

  delete state.settings.callName; delete state.settings.callTitle; save();
  function curPack(){ for(var i=0;i<state.packs.length;i++){ if(state.packs[i].id === state.settings.dept) return state.packs[i] } return state.packs[0] }

  /* ---------- 语音 ---------- */
  var synth = null;
  try{ synth = window.speechSynthesis || null }catch(e){}
  var rate = (Number.isFinite(state.settings.rate) && state.settings.rate >= 0.6 && state.settings.rate <= 1.2) ? state.settings.rate : 0.85;
  var lastSpoken = null, activeBtn = null, speechToken = 0;
  var statusEl = document.getElementById('ttsStatus');
  var stage = document.getElementById('stage');
  var stageText = document.getElementById('stageText');
  var stageTag = document.getElementById('stageTag');
  var stageDept = document.getElementById('stageDept');

  function setStatus(t){ if(statusEl) statusEl.textContent = t }
  function zhVoices(){ if(!synth) return []; try{ return synth.getVoices().filter(function(v){ return /^zh/i.test(v.lang) }) }catch(e){ return [] } }
  function refreshStatus(){
    if(!synth){ setStatus('当前浏览器不支持语音合成'); return }
    var n = zhVoices().length;
    setStatus(n ? '语音已就绪，检测到 ' + n + ' 个中文语音' : '暂未检测到中文语音，将使用系统默认语音朗读');
  }
  if(synth){ refreshStatus(); if(typeof synth.onvoiceschanged !== 'undefined') synth.onvoiceschanged = refreshStatus; setTimeout(refreshStatus, 600) }
  else refreshStatus();

  function clearActive(){ if(activeBtn){ activeBtn.classList.remove('playing'); activeBtn = null } }
  function speak(card, deptName, btn){
    lastSpoken = { card:card, deptName:deptName };
    var full = card.s;
    stageText.textContent = card.s;
    stageTag.hidden = false; stageTag.textContent = card.t;
    stageDept.textContent = deptName || '';
    stage.classList.remove('done'); stage.classList.add('playing');
    if(!synth){ stage.classList.remove('playing'); setStatus('当前浏览器不支持语音合成'); return }
    var token = ++speechToken;
    try{ synth.cancel() }catch(e){}
    clearActive();
    var u = new SpeechSynthesisUtterance(full);
    u.lang = 'zh-CN'; u.rate = rate; u.pitch = 1;
    var vs = zhVoices();
    if(vs.length){
      u.voice = vs[0];
      for(var i=0;i<vs.length;i++){ if(/[-_]CN/i.test(vs[i].lang)){ u.voice = vs[i]; break } }
    }
    if(btn){ activeBtn = btn; btn.classList.add('playing') }
    u.onend = function(){ if(token !== speechToken) return; clearActive(); stage.classList.remove('playing'); stage.classList.add('done') };
    u.onerror = u.onend;
    try{ synth.speak(u) }catch(e){ clearActive(); stage.classList.remove('playing'); setStatus('播放失败，再点一次试试') }
  }

  /* ---------- 渲染 ---------- */
  var chipsEl = document.getElementById('chips');
  var gridEl = document.getElementById('grid');
  var dnoteEl = document.getElementById('dnote');
  var manageBtn = document.getElementById('manageBtn');
  var resetRow = document.getElementById('resetRow');
  var resetBtn = document.getElementById('resetBtn');
  var form = document.getElementById('form');
  var fDept = document.getElementById('fDept');
  var fTag = document.getElementById('fTag');
  var fText = document.getElementById('fText');
  var fSlow = document.getElementById('fSlow');
  var editing = null; /* { packId, index } */

  function renderChips(){
    chipsEl.textContent = '';
    state.packs.forEach(function(p){
      var b = document.createElement('button');
      b.type = 'button';
      b.className = p.id === state.settings.dept ? 'on' : '';
      b.appendChild(document.createTextNode(p.name));
      var n = document.createElement('span'); n.className = 'n'; n.textContent = p.cards.length;
      b.appendChild(n);
      b.addEventListener('click', function(){
        state.settings.dept = p.id; save(); renderAll();
      });
      chipsEl.appendChild(b);
    });
  }

  function renderDeptNote(){
    var p = curPack();
    dnoteEl.textContent = p.note || '';
  }

  function mkCard(card, pack, idx){
    var b = document.createElement('div');
    b.className = 'phrase'; b.dataset.idx = idx; b.tabIndex = 0; b.setAttribute('role','button');
    var tags = document.createElement('span'); tags.className = 'ptags';
    var tg = document.createElement('span'); tg.className = 'tag'; tg.textContent = card.t;
    tags.appendChild(tg);
    if(card.slow){ var sl = document.createElement('span'); sl.className = 'slow'; sl.textContent = '慢'; tags.appendChild(sl) }
    b.appendChild(tags);
    var tx = document.createElement('span'); tx.className = 'ptext'; tx.textContent = card.s;
    b.appendChild(tx);
    var eq = document.createElement('span'); eq.className = 'eq'; eq.setAttribute('aria-hidden','true');
    for(var j=0;j<3;j++) eq.appendChild(document.createElement('i'));
    b.appendChild(eq);

    b.addEventListener('click', function(ev){
      if(ev.target.closest('.tools')) return;
      if(document.body.classList.contains('manage')){ openEdit(pack.id, idx); return }
      speak(card, pack.name, b);
    });
    b.addEventListener('keydown', function(ev){
      if(ev.target !== b || (ev.key !== 'Enter' && ev.key !== ' ')) return;
      ev.preventDefault(); b.click();
    });

    var tools = document.createElement('span'); tools.className = 'tools';
    [['✎','编辑',function(){ openEdit(pack.id, idx) }],
     ['↑','上移',function(){ if(idx>0){ var c=pack.cards; var t=c[idx-1]; c[idx-1]=c[idx]; c[idx]=t; save(); renderGrid() } }],
     ['↓','下移',function(){ if(idx<pack.cards.length-1){ var c=pack.cards; var t=c[idx+1]; c[idx+1]=c[idx]; c[idx]=t; save(); renderGrid() } }],
     ['✕','删除',function(){
        if(this.dataset.arm){ pack.cards.splice(idx,1); save(); renderAll(); return }
        this.dataset.arm = '1'; this.textContent = '确认删'; this.classList.add('arm');
        var self = this; setTimeout(function(){ delete self.dataset.arm; self.textContent = '✕'; self.classList.remove('arm') }, 2600);
      }]].forEach(function(t){
      var tb = document.createElement('button');
      tb.type = 'button'; tb.textContent = t[0]; tb.title = t[1];
      if(t[1] === '删除') tb.className = 'del';
      tb.addEventListener('click', function(ev){ ev.stopPropagation(); t[2].call(tb) });
      tools.appendChild(tb);
    });
    b.appendChild(tools);
    return b;
  }

  function renderGrid(){
    gridEl.textContent = '';
    var p = curPack();
    p.cards.forEach(function(card, i){ gridEl.appendChild(mkCard(card, p, i)) });

    var add = document.createElement('button');
    add.type = 'button'; add.className = 'addcard'; add.textContent = '＋ 添加一句话';
    add.addEventListener('click', function(){ openAdd() });
    gridEl.appendChild(add);
  }

  function renderAll(){
    renderChips(); renderDeptNote(); renderGrid();
    resetRow.hidden = !document.body.classList.contains('manage');
  }

  /* ---------- 表单 ---------- */
  function fillFormSelects(){
    fDept.textContent = '';
    state.packs.forEach(function(p){ var o = document.createElement('option'); o.value = p.id; o.textContent = p.name; fDept.appendChild(o) });
    fTag.textContent = '';
    TAGS.forEach(function(t){ var o = document.createElement('option'); o.value = t; o.textContent = t; fTag.appendChild(o) });
  }
  function openAdd(){
    editing = null;
    fDept.value = state.settings.dept;
    fTag.value = '准备'; fText.value = ''; fSlow.checked = false;
    form.hidden = false; fText.focus();
  }
  function openEdit(packId, idx){
    var pack = null;
    state.packs.forEach(function(p){ if(p.id === packId) pack = p });
    if(!pack || !pack.cards[idx]) return;
    editing = { packId:packId, index:idx };
    fDept.value = packId;
    fTag.value = TAGS.indexOf(pack.cards[idx].t) >= 0 ? pack.cards[idx].t : '准备';
    fText.value = pack.cards[idx].s;
    fSlow.checked = !!pack.cards[idx].slow;
    form.hidden = false; fText.focus();
  }
  document.getElementById('fSave').addEventListener('click', function(){
    var txt = fText.value.trim();
    if(!txt){ fText.focus(); return }
    var packId = fDept.value;
    var card = { t:fTag.value, s:txt, slow:fSlow.checked };
    if(editing){
      state.packs.forEach(function(p){
        if(p.id === editing.packId) p.cards[editing.index] = card;
      });
    } else {
      state.packs.forEach(function(p){ if(p.id === packId) p.cards.push(card) });
    }
    save();
    form.hidden = true; editing = null;
    state.settings.dept = packId;
    renderAll();
  });
  document.getElementById('fCancel').addEventListener('click', function(){ form.hidden = true; editing = null });

  /* ---------- 顶栏控制 ---------- */


  var elderToggle = document.getElementById('elderToggle');
  elderToggle.checked = !!state.settings.elder;
  if(state.settings.elder) document.body.classList.add('elder');
  elderToggle.addEventListener('change', function(){
    state.settings.elder = elderToggle.checked;
    document.body.classList.toggle('elder', elderToggle.checked);
    if(elderToggle.checked){ rate = 0.7 } else if(Math.abs(rate-0.7) < 0.01){ rate = 0.85 }
    state.settings.rate = rate;
    rateEl.value = rate; showRate();
    save();
  });

  manageBtn.addEventListener('click', function(){
    var on = document.body.classList.toggle('manage');
    manageBtn.classList.toggle('on', on);
    manageBtn.textContent = on ? '完成' : '管理';
    if(!on) form.hidden = true;
    resetRow.hidden = !on;
  });

  var resetArmed = false;
  resetBtn.addEventListener('click', function(){
    if(!resetArmed){
      resetArmed = true; resetBtn.textContent = '确认恢复预设？';
      setTimeout(function(){ resetArmed = false; resetBtn.textContent = '恢复全部预设' }, 3000);
      return;
    }
    state = defaults(); save();
    rate = 0.85; rateEl.value = rate; showRate();
    elderToggle.checked = false; document.body.classList.remove('elder');
    renderAll();
  });

  /* ---------- 底部控制条 ---------- */
  var rateEl = document.getElementById('rate');
  var rateVal = document.getElementById('rateVal');
  function showRate(){ rateVal.textContent = rate.toFixed(2).replace(/0$/, '') + '×' }
  rateEl.value = rate; showRate();
  rateEl.addEventListener('input', function(){
    rate = parseFloat(rateEl.value);
    state.settings.rate = rate; save(); showRate();
  });
  document.getElementById('replay').addEventListener('click', function(){
    if(lastSpoken) speak(lastSpoken.card, lastSpoken.deptName, null);
  });
  document.getElementById('stopBtn').addEventListener('click', function(){
    speechToken++;
    if(synth){ try{ synth.cancel() }catch(e){} }
    clearActive(); stage.classList.remove('playing'); stage.classList.add('done');
  });

  /* ---------- 屏幕常亮（可用则开启，失败静默） ---------- */
  var wl = null;
  function wake(){
    try{
      if(navigator.wakeLock && document.visibilityState === 'visible' && !wl){
        navigator.wakeLock.request('screen').then(function(l){
          wl = l; l.addEventListener('release', function(){ wl = null });
        }).catch(function(){});
      }
    }catch(e){}
  }
  document.addEventListener('click', wake);
  document.addEventListener('visibilitychange', wake);

  fillFormSelects();
  renderAll();
})();
