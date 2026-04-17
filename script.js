const quizData = [
  {
    id: 1, title: "【共振】哪种声音最能让你的脑海安静下来？",
    options: [
      { text: "深夜里均匀、厚重且永不平息的海浪声", type: "A" },
      { text: "森林里被风吹动时，千万片树叶起伏的沙沙声", type: "B" },
      { text: "暴雨天，雨水有节奏地敲击窗户的滴答声", type: "C" },
      { text: "篝火里，干枯木材燃烧时噼啪跳跃的炸裂声", type: "D" }
    ]
  },
  {
    id: 2, title: "【独处】你最想把自己丢进哪种极端静谧的环境？",
    options: [
      { text: "万米深海下潜水舱的微光", type: "A" },
      { text: "对着漫天极光的悬崖小屋", type: "B" },
      { text: "生长着荧光真菌的迷雾森林", type: "C" },
      { text: "烈日下埋着巨大时钟的沙漠", type: "D" }
    ]
  },
  {
    id: 3, title: "【底色】如果把你的情绪“采样”成颜色，它是？",
    options: [
      { text: "【极地蓝】封冻万年的深海冰川", type: "A" },
      { text: "【森林绿】暴雨后极度浓郁的森林", type: "B" },
      { text: "【落日金】燃尽地平线的滚烫岩浆", type: "C" },
      { text: "【极夜黑】宇宙深处吞噬一切的黑洞", type: "D" }
    ]
  },
  {
    id: 4, title: "【出口】压力最大的时候，你最想把自己“折叠”进？",
    options: [
      { text: "疾驰的深夜出租车后座", type: "A" },
      { text: "漫无目的的海上小船", type: "B" },
      { text: "挤满陌生人、谁也不说话的地铁", type: "C" },
      { text: "只有一盏落地灯的深夜书房", type: "D" }
    ]
  },
  {
    id: 5, title: "【遗失】你最遗憾自己弄丢了哪样东西？",
    options: [
      { text: "某个再也没亮起过的头像", type: "A" },
      { text: "那种“初生牛犊”的勇气", type: "B" },
      { text: "某段已经被记忆洗掉的旋律", type: "C" },
      { text: "一封写了一半、从未寄出的信", type: "D" }
    ]
  },
  {
    id: 6, title: "【气象】描述你现在的社交状态，那里正下着什么？",
    options: [
      { text: "淅淅沥沥、洗不净灰尘的微雨", type: "A" },
      { text: "漫天大雪，掩埋了所有的脚印", type: "B" },
      { text: "燥热的烈日，空气在微微变形", type: "C" },
      { text: "巨大的冰雹，砸在坚硬的屋顶", type: "D" }
    ]
  },
  {
    id: 7, title: "【本质】剥离社会身份，你觉得你更接近哪种生命？",
    options: [
      { text: "【深海拟态者】随环境变幻的章鱼", type: "A" },
      { text: "【极地独行者】隐入暴风雪的北极狐", type: "B" },
      { text: "【永生植物】月光下生长的永生古树", type: "C" },
      { text: "【赛博生命】精密逻辑驱动的智能体", type: "D" }
    ]
  },
  {
    id: 8, title: "【时间】如果时间可以停滞，你希望永远停在：",
    options: [
      { text: "出发前的那个清晨，满怀期待", type: "A" },
      { text: "离别前的那个傍晚，夕阳最美", type: "B" },
      { text: "狂欢后的那个凌晨，筋疲力尽", type: "C" },
      { text: "梦醒前的那个瞬间，万事皆可能", type: "D" }
    ]
  },
  {
    id: 9, title: "【重量】你觉得现在的压力主要来自？",
    options: [
      { text: "对未来还没发生的失败的恐惧", type: "A" },
      { text: "每天必须扮演“正常人”的损耗", type: "B" },
      { text: "还没来得及告别就断掉的关系", type: "C" },
      { text: "堆积如山、处理不完的琐事", type: "D" }
    ]
  },
  {
    id: 10, title: "【投递】如果要投递漂流瓶，你希望捡到它的是？",
    options: [
      { text: "十年后的自己", type: "A" },
      { text: "一个远在异国、语言不通的陌生人", type: "B" },
      { text: "那个你很想念却再也不会联系的人", type: "C" },
      { text: "另一个平行时空里活得自在的你", type: "D" }
    ]
  }
];

const songPool = {
  A: {
    name: "Creep",
    artist: "Radiohead",
    album: "Pablo Honey",
    lyric: "I'm a creep, I'm a weirdo. What the hell am I doing here?",
    swirl: "linear-gradient(135deg, #001F3F, #7F00FF, #000)"
  },
  B: {
    name: "清白之年",
    artist: "朴树",
    album: "猎户星座",
    lyric: "此生多勉强，多像我。大风越狠，我心越荡。",
    swirl: "linear-gradient(135deg, #E0E0E0, #90CAF9, #FFF)"
  },
  C: {
    name: "揪心的玩笑与漫长的白日梦",
    artist: "万能青年旅店",
    album: "万能青年旅店",
    lyric: "来到自我意识的边疆，看到一个虚构的远方。",
    swirl: "linear-gradient(135deg, #013220, #FFD700, #2E7D32)"
  },
  D: {
    name: "Blue Monday",
    artist: "New Order",
    album: "Power, Corruption & Lies",
    lyric: "How does it feel to treat me like you do?",
    swirl: "linear-gradient(135deg, #000, #FF0000, #4A4A4A)"
  }
};

let currentStep = 0;
let scores = { A: 0, B: 0, C: 0, D: 0 };

function nextPage(targetId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  if (targetId === 'q1') {
    document.getElementById('quiz-container').classList.add('active');
    renderQuiz();
  } else {
    document.getElementById(targetId).classList.add('active');
  }
}

function renderQuiz() {
  const data = quizData[currentStep];
  document.getElementById('quiz-num').innerText = `Part ${String(currentStep + 1).padStart(2, '0')}`;
  document.getElementById('quiz-title').innerText = data.title;
  const optionsDiv = document.getElementById('quiz-options');
  optionsDiv.innerHTML = '';

  data.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = "option-btn w-full p-5 rounded-xl text-left text-sm leading-relaxed";
    btn.innerText = opt.text;
    btn.onclick = () => handleSelect(opt.type);
    optionsDiv.appendChild(btn);
  });
}

function handleSelect(type) {
  scores[type]++;
  if (currentStep < quizData.length - 1) {
    currentStep++;
    renderQuiz();
  } else {
    showLoading();
  }
}

function showLoading() {
  nextPage('loading');
  const tips = [
    "正在搜索和你波长重合的音轨...",
    "正在从3,000,000首歌中打捞...",
    "匹配完成：采样成功。"
  ];
  let i = 0;
  const loadingText = document.getElementById('loading-text');
  const interval = setInterval(() => {
    i++;
    if (i < tips.length) {
      loadingText.innerText = tips[i];
    } else {
      clearInterval(interval);
      showResult();
    }
  }, 1200);
}

function showResult() {
  const winner = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
  const song = songPool[winner];

  document.getElementById('song-name').innerText = `《${song.name}》`;
  document.getElementById('song-meta').innerText = `${song.artist} - 《${song.album}》`;
  document.getElementById('song-lyric').innerText = song.lyric;
  document.getElementById('report-id').innerText = `NO. ${Math.floor(1000 + Math.random() * 9000)} 号情绪采样报告`;
  document.getElementById('oil-swirl-bg').style.background = song.swirl;

  nextPage('result');
}