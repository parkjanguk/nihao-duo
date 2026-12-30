/* ============================================================
   Chunjae High School Chinese — Units 5, 6, 7, 8 Complete Data
   (Dialogues, Grammar, Speaking, Games, Assessment, Culture,
    15-Word Writing Workbooks with Appendix 140~143 Stroke Guides)
   ============================================================ */

window.UNITS_EXT = window.UNITS_EXT || {};

/* ==================== UNIT 5: 我们都要保护环境嘛! ==================== */
window.UNITS_EXT[5] = {
  themeClass: 'unit-5',
  pages: '교과서 80~91쪽',
  heroAudioId: 'u5_s_baohu',
  corePhrase: { label: '제5과 핵심 표현 한마디 (교과서 80쪽)', prompt: '자신의 취미를 중국어로 써 보세요.', sampleCn: '我的爱好是运动。', samplePy: 'Wǒ de àihào shì yùndòng.' },
  campusCards: [
    { img: 'assets/images/u5_read1_a.png', title: '교과서 82쪽 · 플로깅과 환경 보호', sub: '我一边跑步，一边捡垃圾。', audioId: 'u5_s_paobu', btnLabel: '🔊 듣기' },
    { img: 'assets/images/u5_read2_a.png', title: '교과서 84쪽 · 취미와 장래 희망', sub: '我喜欢踢足球。我想当体育老师。', audioId: 'u5_s_zuqiu', btnLabel: '🔊 듣기' }
  ],
  words: [
    { id: 'u5_zuo', cn: '做', py: 'zuò', kr: '하다', tag: '읽어 보기 1' },
    { id: 'u5_yibian', cn: '一边', py: 'yìbiān', kr: '~하면서', tag: '읽어 보기 1' },
    { id: 'u5_paobu', cn: '跑步', py: 'pǎobù', kr: '달리다', tag: '읽어 보기 1' },
    { id: 'u5_jian', cn: '捡', py: 'jiǎn', kr: '줍다', tag: '읽어 보기 1' },
    { id: 'u5_laji', cn: '垃圾', py: 'lājī', kr: '쓰레기', tag: '읽어 보기 1' },
    { id: 'u5_bang', cn: '棒', py: 'bàng', kr: '훌륭하다, 좋다', tag: '읽어 보기 1' },
    { id: 'u5_dou', cn: '都', py: 'dōu', kr: '모두', tag: '읽어 보기 1' },
    { id: 'u5_yao', cn: '要', py: 'yào', kr: '~해야 한다', tag: '읽어 보기 1' },
    { id: 'u5_baohu', cn: '保护', py: 'bǎohù', kr: '보호하다', tag: '읽어 보기 1' },
    { id: 'u5_huanjing', cn: '环境', py: 'huánjìng', kr: '환경', tag: '읽어 보기 1' },
    { id: 'u5_changge', cn: '唱歌', py: 'chànggē', kr: '노래 부르다', tag: '이해하기 1' },
    { id: 'u5_tiaowu', cn: '跳舞', py: 'tiàowǔ', kr: '춤을 추다', tag: '이해하기 1' },
    { id: 'u5_aihao', cn: '爱好', py: 'àihào', kr: '취미', tag: '읽어 보기 2' },
    { id: 'u5_yundong', cn: '运动', py: 'yùndòng', kr: '운동', tag: '읽어 보기 2' },
    { id: 'u5_ti', cn: '踢', py: 'tī', kr: '(발로) 차다', tag: '읽어 보기 2' },
    { id: 'u5_zuqiu', cn: '足球', py: 'zúqiú', kr: '축구', tag: '읽어 보기 2' },
    { id: 'u5_hui', cn: '会', py: 'huì', kr: '(배워서) 할 줄 알다', tag: '읽어 보기 2' },
    { id: 'u5_da', cn: '打', py: 'dǎ', kr: '(손으로) 치다, 하다', tag: '읽어 보기 2' },
    { id: 'u5_pingpangqiu', cn: '乒乓球', py: 'pīngpāngqiú', kr: '탁구', tag: '읽어 보기 2' },
    { id: 'u5_xiang', cn: '想', py: 'xiǎng', kr: '~하고 싶다', tag: '읽어 보기 2' },
    { id: 'u5_xue', cn: '学', py: 'xué', kr: '배우다', tag: '읽어 보기 2' },
    { id: 'u5_dang', cn: '当', py: 'dāng', kr: '~이(가) 되다', tag: '읽어 보기 2' },
    { id: 'u5_tiyu', cn: '体育', py: 'tǐyù', kr: '체육', tag: '읽어 보기 2' },
    { id: 'u5_youyong', cn: '游泳', py: 'yóuyǒng', kr: '수영(하다)', tag: '이해하기 2' },
    { id: 'u5_yinyue', cn: '音乐', py: 'yīnyuè', kr: '음악', tag: '말해 보기' }
  ],
  dialogues: [
    {
      id: 'u5_d1',
      title: '읽어 보기 ➊ · 공원에서 플로깅(捡跑)',
      desc: '한여름이 공원에서 마주친 장하오에게 무엇을 하고 있는지 묻습니다.',
      img: 'assets/images/u5_read1_a.png',
      tip: '‘一边 A，一边 B’는 두 동작을 동시에 할 때(“A하면서 B하다”) 씁니다. 嘛(ma)는 “~잖아!” 당연함을 나타내요.',
      lines: [
        { speaker: '한여름', gender: 'f', side: 'left', cn: '你做什么呢?', py: 'Nǐ zuò shénme ne?', kr: '너 뭐 하고 있니?', audioId: 'u5_s_zuoshenme' },
        { speaker: '장하오', gender: 'm', side: 'right', cn: '我一边跑步，一边捡垃圾。', py: 'Wǒ yìbiān pǎobù, yìbiān jiǎn lājī.', kr: '나는 달리면서 쓰레기를 줍고 있어.', audioId: 'u5_s_paobu' },
        { speaker: '한여름', gender: 'f', side: 'left', cn: '哇! 你真棒!', py: 'Wā! Nǐ zhēn bàng!', kr: '와! 너 정말 멋지다!', audioId: 'u5_s_zhenbang' },
        { speaker: '장하오', gender: 'm', side: 'right', cn: '我们都要保护环境嘛!', py: 'Wǒmen dōu yào bǎohù huánjìng ma!', kr: '우리 모두 환경을 보호해야 하잖아!', audioId: 'u5_s_baohu' }
      ],
      quiz: {
        q: '교과서 확인 문제: 장하오는 무엇을 하면서 쓰레기를 줍고 있나요?',
        options: ['달리기 (跑步)', '노래 (唱歌)', '수영 (游泳)'],
        answer: 0,
        explain: '一边跑步，一边捡垃圾(달리면서 쓰레기를 줍다) = 플로깅입니다.'
      }
    },
    {
      id: 'u5_d2',
      title: '읽어 보기 ➋ · 김동해의 취미와 장래 희망',
      desc: '김동해가 자신의 운동 취미와 장래 희망을 소개합니다.',
      img: 'assets/images/u5_read2_b.png',
      tip: '구기 종목 중 발로 차는 축구는 踢(tī), 손이나 라켓을 쓰는 탁구·농구·배드민턴은 打(dǎ)를 씁니다!',
      lines: [
        { speaker: '김동해', gender: 'm', side: 'left', cn: '我的爱好是运动。我喜欢踢足球。', py: 'Wǒ de àihào shì yùndòng. Wǒ xǐhuan tī zúqiú.', kr: '내 취미는 운동이야. 나는 축구하는 걸 좋아해.', audioId: 'u5_s_zuqiu' },
        { speaker: '김동해', gender: 'm', side: 'left', cn: '我不会打乒乓球，我想学。', py: 'Wǒ bú huì dǎ pīngpāngqiú, wǒ xiǎng xué.', kr: '탁구는 칠 줄 모르는데 배우고 싶어.', audioId: 'u5_s_pingpang' },
        { speaker: '김동해', gender: 'm', side: 'right', cn: '我以后想当体育老师。', py: 'Wǒ yǐhòu xiǎng dāng tǐyù lǎoshī.', kr: '나는 나중에 체육 선생님이 되고 싶어.', audioId: 'u5_s_tiyulaoshi' }
      ],
      quiz: {
        q: '교과서 확인 문제: 김동해의 장래 희망은 무엇인가요?',
        options: ['디자이너 (设计师)', '체육 선생님 (体育老师)', '만화가 (漫画家)'],
        answer: 1,
        explain: '我以后想当体育老师。(나중에 체육 선생님이 되고 싶어.)'
      }
    }
  ],
  grammarCards: [
    {
      kicker: '이해하기 ➊ · 어법 1 & 2',
      title: '동시 동작 一边~一边… & 의무 要(yào)',
      img: 'assets/images/u5_read1_b.png',
      tip: '조동사 要 + 동사는 “~해야 한다”, 一边 + 동사1, 一边 + 동사2는 “~하면서 …하다”입니다.',
      examples: [
        { label: '一边~一边', cn: '她一边唱歌，一边跳舞。', py: 'Tā yìbiān chànggē, yìbiān tiàowǔ.', kr: '그녀는 노래 부르면서 춤추고 있어요.', audioId: 'u5_s_changge' },
        { label: '要 (~해야 한다)', cn: '我们要节约水电。', py: 'Wǒmen yào jiéyuē shuǐ-diàn.', kr: '우리는 물과 전기를 절약해야 한다.', audioId: 'u5_s_jieyue' }
      ]
    },
    {
      kicker: '이해하기 ➋ · 어법 1 & 2',
      title: '능력 会(huì) / 不会(bú huì) & 희망 想(xiǎng)',
      img: 'assets/images/u5_read2_a.png',
      tip: '会는 배워서 익힌 능력(“~할 줄 알다”), 想 + 동사는 희망(“~하고 싶다”)을 나타냅니다.',
      examples: [
        { label: '会 (할 줄 알다)', cn: '我会游泳。', py: 'Wǒ huì yóuyǒng.', kr: '나는 수영을 할 줄 안다.', audioId: 'u5_s_youyong' },
        { label: '不会 (못하다)', cn: '我不会弹钢琴。', py: 'Wǒ bú huì tán gāngqín.', kr: '나는 피아노를 칠 줄 모른다.', audioId: 'u5_s_gangqin' },
        { label: '想 (~하고 싶다)', cn: '我想吃火锅。', py: 'Wǒ xiǎng chī huǒguō.', kr: '나는 훠궈를 먹고 싶다.', audioId: 'u5_s_huoguo' }
      ]
    }
  ],
  grammarQuiz: [
    {
      kicker: '읽어 보기 ➋ · 동사 구별',
      title: '‘탁구를 치다’에 알맞은 동사는?  ( ___ ) 乒乓球',
      audioId: 'u5_s_pingpang',
      options: [{ cn: '打', py: 'dǎ (손/라켓)' }, { cn: '踢', py: 'tī (발로 차기)' }],
      answer: 0,
      explain: '탁구(乒乓球)는 라켓을 손에 쥐고 치므로 打(dǎ)를 씁니다!'
    },
    {
      kicker: '이해하기 ➋ · 조동사 체크',
      title: '“나는 중국어를 할 줄 안다.”에서 ‘배워서 할 줄 알다’는?',
      audioId: 'u5_hui',
      options: [{ cn: '会', py: 'huì' }, { cn: '想', py: 'xiǎng' }],
      answer: 0,
      explain: '배워서 익힌 능력은 조동사 会(huì)를 사용합니다.'
    }
  ],
  speakingItems: [
    { id: 'u5_sp1', cn: '我一边跑步，一边捡垃圾。', py: 'Wǒ yìbiān pǎobù, yìbiān jiǎn lājī.', kr: '달리면서 쓰레기를 주워.', audioId: 'u5_s_paobu', img: 'assets/images/u5_read1_a.png', hint: '말해 보기 1 · 동시 동작', accept: ['我一边跑步一边捡垃圾'] },
    { id: 'u5_sp2', cn: '哇! 你真棒!', py: 'Wā! Nǐ zhēn bàng!', kr: '와! 너 정말 대단해!', audioId: 'u5_s_zhenbang', img: 'assets/images/u5_read1_b.png', hint: '칭찬 표현', accept: ['你真棒', '哇你真棒'] },
    { id: 'u5_sp3', cn: '我们都要保护环境嘛!', py: 'Wǒmen dōu yào bǎohù huánjìng ma!', kr: '우리 모두 환경을 보호해야 하잖아!', audioId: 'u5_s_baohu', img: 'assets/images/u5_read1_b.png', hint: '환경 보호 핵심 표현', accept: ['我们都要保护环境嘛', '我们都要保护环境'] },
    { id: 'u5_sp4', cn: '我喜欢踢足球。', py: 'Wǒ xǐhuan tī zúqiú.', kr: '나는 축구하는 걸 좋아해.', audioId: 'u5_s_zuqiu', img: 'assets/images/u5_read2_a.png', hint: '말해 보기 2 · 취미 말하기', accept: ['我喜欢踢足球'] },
    { id: 'u5_sp5', cn: '我以后想当体育老师。', py: 'Wǒ yǐhòu xiǎng dāng tǐyù lǎoshī.', kr: '나중에 체육 선생님이 되고 싶어.', audioId: 'u5_s_tiyulaoshi', img: 'assets/images/u5_read2_b.png', hint: '장래 희망 말하기', accept: ['我以后想当体育老师'] },
    { id: 'u5_sp6', cn: '我会游泳。', py: 'Wǒ huì yóuyǒng.', kr: '나는 수영을 할 줄 안다.', audioId: 'u5_s_youyong', img: 'assets/images/u5_read2_a.png', hint: '능력 표현하기', accept: ['我会游泳'] }
  ],
  builders: [
    { kicker: '확인하기 2-❶ · 교과서 89쪽', title: '“우리 모두 환경을 보호해야 하잖아!”를 배열하세요.', audioId: 'u5_s_baohu', promptSuffix: ' !', tokens: ['Wǒmen', 'dōu', 'yào', 'bǎohù', 'huánjìng', 'ma'], answer: ['Wǒmen', 'dōu', 'yào', 'bǎohù', 'huánjìng', 'ma'], explain: 'Wǒmen dōu yào bǎohù huánjìng ma!' },
    { kicker: '확인하기 2-❷ · 교과서 89쪽', title: '“나는 피아노를 칠 줄 모른다.”를 배열하세요.', audioId: 'u5_s_gangqin', promptSuffix: ' .', tokens: ['Wǒ', 'bú', 'huì', 'tán', 'gāngqín'], answer: ['Wǒ', 'bú', 'huì', 'tán', 'gāngqín'], explain: 'Wǒ bú huì tán gāngqín.' }
  ],
  gameTitle: '돌려라 돌림판! 취미·환경 퀴즈',
  gameQuestions: [
    { num: 1, q: '‘축구하다’에 알맞은 동사는?', audioId: 'u5_ti', options: [{ label: '踢足球 (tī zúqiú)' }, { label: '打足球 (dǎ zúqiú)' }], answer: 0 },
    { num: 2, q: '‘쓰레기’를 뜻하는 중국어는?', audioId: 'u5_laji', options: [{ label: '垃圾 (lājī)' }, { label: '环境 (huánjìng)' }], answer: 0 },
    { num: 3, q: '‘취미’를 뜻하는 단어는?', audioId: 'u5_aihao', options: [{ label: '爱好 (àihào)' }, { label: '运动 (yùndòng)' }], answer: 0 },
    { num: 4, q: '“~이(가) 되다”를 뜻하는 동사는?', audioId: 'u5_dang', options: [{ label: '当 (dāng)' }, { label: '捡 (jiǎn)' }], answer: 0 },
    { num: 5, q: '‘노래 부르다’를 뜻하는 단어는?', audioId: 'u5_changge', options: [{ label: '唱歌 (chànggē)' }, { label: '跳舞 (tiàowǔ)' }], answer: 0 },
    { num: 6, q: '“와! 너 정말 훌륭해!”는?', audioId: 'u5_s_zhenbang', options: [{ label: '哇! 你真棒!' }, { label: '你会游泳吗?' }], answer: 0 }
  ],
  assessQuestions: [
    { type: 'mcq', kicker: '확인하기 1 · 교과서 89쪽', title: '잘 듣고, ‘탁구’의 올바른 성조를 고르세요.', audioId: 'u5_pingpangqiu', options: [{ py: 'pīngpāngqiú' }, { py: 'píngpángqiù' }], answer: 0, explain: '乒乓球(pīngpāngqiú): 1성·1성·2성입니다.' },
    { type: 'mcq', kicker: '확인하기 3 · 교과서 89쪽', title: 'A: 你 ( ___ ) 什么呢?  B: 我一边跑步，一边捡垃圾。', audioId: 'u5_s_zuoshenme', options: [{ cn: '做', py: 'zuò' }, { cn: '当', py: 'dāng' }], answer: 0, explain: '무엇을 하고 있는지 물을 때 你做什么呢?입니다.' },
    { type: 'mcq', kicker: '확인하기 종합', title: '“나의 취미는 운동이다.”에서 빈칸은?  Wǒ de ( ___ ) shì yùndòng.', audioId: 'u5_aihao', options: [{ py: 'àihào' }, { py: 'yīnyuè' }], answer: 0, explain: '爱好(àihào)가 ‘취미’입니다.' }
  ],
  culture: {
    title: '중국의 탄소 중립을 위한 노력은?',
    bannerImg: 'assets/images/u5_culture.png',
    cards: [
      { title: '2060 탄소 중립 (碳中和) 선언', img: 'assets/images/u5_culture.png', body: '중국은 2030년 이전 탄소 배출 정점, 2060년 이전 실질 배출량 ‘0’인 탄소 중립 달성을 선언했습니다.' },
      { title: '친환경 산업 & 신재생 에너지', img: 'assets/images/u5_culture.png', body: '칭하이성 초대형 태양광 발전소, 풍력 발전, 전기차(电动汽车) 등 친환경 녹색 산업을 확대하고 있습니다.' },
      { title: '자원의 새 활용 (업사이클링)', img: 'assets/images/u5_culture.png', body: '상하이 와이탄의 우유 팩 재활용 벤치, 옛 공장을 예술 공간으로 바꾼 베이징 798 예술구가 대표적입니다.' }
    ],
    quizzes: [
      { q: '문화 퀴즈 ➊ 중국은 2060년까지 탄소 중립을 달성하겠다고 선언했다.', answer: true, explain: '2030년 정점, 2060년 탄소 중립 달성을 대외적으로 선언했습니다! (정답: O)' },
      { q: '문화 퀴즈 ➋ 베이징 798 예술구는 공간을 새롭게 활용한 사례이다.', answer: true, explain: '옛 공장 지대를 예술구로 탈바꿈시킨 공간 새 활용의 대표 사례입니다! (정답: O)' }
    ]
  },
  workbook: {
    chars: [
      { id: 'u5_wb1', cn: '做', py: 'zuò', kr: '하다', audioId: 'u5_zuo', strokeImg: 'assets/images/stroke_u5_1.png', strokes: '11획', appendix: true, tip: '亻 + 古 + 攵 세 부분으로 나누어 써요.' },
      { id: 'u5_wb2', cn: '都', py: 'dōu', kr: '모두', audioId: 'u5_dou', strokeImg: 'assets/images/stroke_u5_2.png', strokes: '10획', appendix: true, tip: '왼쪽 者(8획)를 먼저 쓰고 오른쪽 阝(2획)을 써요.' },
      { id: 'u5_wb3', cn: '要', py: 'yào', kr: '~해야 한다', audioId: 'u5_yao', strokeImg: 'assets/images/stroke_u5_3.png', strokes: '9획', appendix: true, tip: '위 覀(6획) 아래 女(3획) 순서로 써요.' },
      { id: 'u5_wb4', cn: '保护', py: 'bǎohù', kr: '보호하다', audioId: 'u5_baohu', strokeImg: 'assets/images/stroke_u5_4.png', strokes: '9+7획', appendix: true, tip: '保(亻+呆) + 护(扌+户) 순서로 써요.' },
      { id: 'u5_wb5', cn: '爱好', py: 'àihào', kr: '취미', audioId: 'u5_aihao', strokeImg: 'assets/images/stroke_u5_5.png', strokes: '10+6획', appendix: true, tip: '취미를 뜻할 때 好는 4성(hào)으로 읽어요!' },
      { id: 'u5_wb6', cn: '想', py: 'xiǎng', kr: '~하고 싶다', audioId: 'u5_xiang', strokeImg: 'assets/images/stroke_u5_6.png', strokes: '13획', appendix: true, tip: '위 相(木+目) 아래 心(4획)을 받쳐 써요.' },
      { id: 'u5_wb7', cn: '当', py: 'dāng', kr: '~이(가) 되다', audioId: 'u5_dang', strokeImg: 'assets/images/stroke_u5_7.png', strokes: '6획', appendix: true, tip: '위 小 모양(세로→점→삐침) 아래 彐(3획)을 써요.' },
      { id: 'u5_wb8', cn: '跑步', py: 'pǎobù', kr: '달리다', audioId: 'u5_paobu', strokes: '12+7획', appendix: false, tip: '跑는 발 족(⻊) + 包 조합이에요.' },
      { id: 'u5_wb9', cn: '环境', py: 'huánjìng', kr: '환경', audioId: 'u5_huanjing', strokes: '8+14획', appendix: false, tip: '环(王+不) + 境(土+竟) 순서로 써요.' },
      { id: 'u5_wb10', cn: '运动', py: 'yùndòng', kr: '운동', audioId: 'u5_yundong', strokes: '7+6획', appendix: false, tip: '运(云+辶) + 动(云+力) 모두 간체자예요.' },
      { id: 'u5_wb11', cn: '足球', py: 'zúqiú', kr: '축구', audioId: 'u5_zuqiu', strokes: '7+11획', appendix: false, tip: '足(발) + 球(공) 조합이에요.' },
      { id: 'u5_wb12', cn: '会', py: 'huì', kr: '할 줄 알다', audioId: 'u5_hui', strokes: '6획', appendix: false, tip: '人 아래 云(4획)을 써서 6획이에요.' },
      { id: 'u5_wb13', cn: '打', py: 'dǎ', kr: '(손으로) 치다', audioId: 'u5_da', strokes: '5획', appendix: false, tip: '재방변(扌) + 丁(2획) 총 5획이에요.' },
      { id: 'u5_wb14', cn: '体育', py: 'tǐyù', kr: '체육', audioId: 'u5_tiyu', strokes: '7+8획', appendix: false, tip: '体는 간체자(亻+本) 7획으로 아주 간단해요.' },
      { id: 'u5_wb15', cn: '音乐', py: 'yīnyuè', kr: '음악', audioId: 'u5_yinyue', strokes: '9+5획', appendix: false, tip: '音(立+日) + 乐(간체자 5획) 순서로 써요.' }
    ],
    sentences: [
      { id: 'u5_ws1', cn: '你做什么呢?', py: 'Nǐ zuò shénme ne?', kr: '너 뭐 하고 있니?' },
      { id: 'u5_ws2', cn: '我一边跑步，一边捡垃圾。', py: 'Wǒ yìbiān pǎobù, yìbiān jiǎn lājī.', kr: '달리면서 쓰레기를 줍고 있어.' },
      { id: 'u5_ws3', cn: '我们都要保护环境嘛!', py: 'Wǒmen dōu yào bǎohù huánjìng ma!', kr: '우리 모두 환경을 보호해야 하잖아!' },
      { id: 'u5_ws4', cn: '我的爱好是运动。', py: 'Wǒ de àihào shì yùndòng.', kr: '내 취미는 운동이야.' },
      { id: 'u5_ws5', cn: '我喜欢踢足球。', py: 'Wǒ xǐhuan tī zúqiú.', kr: '나는 축구하는 걸 좋아해.' },
      { id: 'u5_ws6', cn: '我以后想当体育老师。', py: 'Wǒ yǐhòu xiǎng dāng tǐyù lǎoshī.', kr: '나중에 체육 선생님이 되고 싶어.' }
    ]
  }
};

/* ==================== UNIT 6: 我要去天安门。 ==================== */
window.UNITS_EXT[6] = {
  themeClass: 'unit-6',
  pages: '교과서 92~103쪽',
  heroAudioId: 'u6_s_tiananmen',
  corePhrase: { label: '제6과 핵심 표현 한마디 (교과서 92쪽)', prompt: '자신의 주말 계획을 중국어로 써 보세요.', sampleCn: '周末我打算看电影。', samplePy: 'Zhōumò wǒ dǎsuan kàn diànyǐng.' },
  campusCards: [
    { img: 'assets/images/u6_read1_b.png', title: '교과서 94쪽 · 주말 계획과 교통수단', sub: '我要去天安门。/ 坐地铁去吧。', audioId: 'u6_s_ditie', btnLabel: '🔊 듣기' },
    { img: 'assets/images/u6_read2_a.png', title: '교과서 96쪽 · 첸먼 길 묻고 안내하기', sub: '前门怎么走? / 到了十字路口往右拐。', audioId: 'u6_s_wangyouguai', btnLabel: '🔊 듣기' }
  ],
  words: [
    { id: 'u6_zhoumo', cn: '周末', py: 'zhōumò', kr: '주말', tag: '읽어 보기 1' },
    { id: 'u6_dasuan', cn: '打算', py: 'dǎsuan', kr: '~할 계획이다', tag: '읽어 보기 1' },
    { id: 'u6_qu', cn: '去', py: 'qù', kr: '가다', tag: '읽어 보기 1' },
    { id: 'u6_tiananmen', cn: '天安门', py: 'Tiān’ān Mén', kr: '톈안먼', tag: '읽어 보기 1' },
    { id: 'u6_zanmen', cn: '咱们', py: 'zánmen', kr: '우리 (듣는 사람 포함)', tag: '읽어 보기 1' },
    { id: 'u6_zenme', cn: '怎么', py: 'zěnme', kr: '어떻게', tag: '읽어 보기 1' },
    { id: 'u6_zuo', cn: '坐', py: 'zuò', kr: '타다, 앉다', tag: '읽어 보기 1' },
    { id: 'u6_ditie', cn: '地铁', py: 'dìtiě', kr: '지하철', tag: '읽어 보기 1' },
    { id: 'u6_qi', cn: '骑', py: 'qí', kr: '(걸터앉아) 타다', tag: '이해하기 1' },
    { id: 'u6_zixingche', cn: '自行车', py: 'zìxíngchē', kr: '자전거', tag: '이해하기 1' },
    { id: 'u6_feiji', cn: '飞机', py: 'fēijī', kr: '비행기', tag: '이해하기 1' },
    { id: 'u6_huoche', cn: '火车', py: 'huǒchē', kr: '기차', tag: '이해하기 1' },
    { id: 'u6_qianmen', cn: '前门', py: 'Qián Mén', kr: '첸먼', tag: '읽어 보기 2' },
    { id: 'u6_deng', cn: '等', py: 'děng', kr: '기다리다', tag: '읽어 보기 2' },
    { id: 'u6_shangwang', cn: '上网', py: 'shàngwǎng', kr: '인터넷에 접속하다', tag: '읽어 보기 2' },
    { id: 'u6_zou', cn: '走', py: 'zǒu', kr: '가다, 걷다', tag: '읽어 보기 2' },
    { id: 'u6_yizhi', cn: '一直', py: 'yìzhí', kr: '곧장', tag: '읽어 보기 2' },
    { id: 'u6_dao', cn: '到', py: 'dào', kr: '도착하다', tag: '읽어 보기 2' },
    { id: 'u6_shizilukou', cn: '十字路口', py: 'shízì lùkǒu', kr: '사거리', tag: '읽어 보기 2' },
    { id: 'u6_wang', cn: '往', py: 'wǎng', kr: '~쪽으로', tag: '읽어 보기 2' },
    { id: 'u6_you', cn: '右', py: 'yòu', kr: '오른쪽', tag: '읽어 보기 2' },
    { id: 'u6_zuo2', cn: '左', py: 'zuǒ', kr: '왼쪽', tag: '이해하기 2' },
    { id: 'u6_guai', cn: '拐', py: 'guǎi', kr: '방향을 바꾸다', tag: '읽어 보기 2' },
    { id: 'u6_tushuguan', cn: '图书馆', py: 'túshūguǎn', kr: '도서관', tag: '이해하기 2' }
  ],
  dialogues: [
    {
      id: 'u6_d1',
      title: '읽어 보기 ➊ · 주말에 톈안먼 가기',
      desc: '한여름이 장하오에게 주말에 무엇을 할 계획인지 묻습니다.',
      img: 'assets/images/u6_read1_b.png',
      tip: '좌석에 앉아 타는 지하철·버스·비행기는 坐(zuò), 두 다리를 걸쳐 타는 자전거·오토바이·말은 骑(qí)를 써요!',
      lines: [
        { speaker: '한여름', gender: 'f', side: 'left', cn: '周末你打算做什么?', py: 'Zhōumò nǐ dǎsuan zuò shénme?', kr: '주말에 뭐 할 계획이야?', audioId: 'u6_s_zhoumo' },
        { speaker: '장하오', gender: 'm', side: 'right', cn: '我要去天安门，一起去吧。', py: 'Wǒ yào qù Tiān’ān Mén, yìqǐ qù ba.', kr: '톈안먼에 가려고 해, 같이 가자.', audioId: 'u6_s_tiananmen' },
        { speaker: '한여름', gender: 'f', side: 'left', cn: '好啊，咱们怎么去?', py: 'Hǎo a, zánmen zěnme qù?', kr: '좋아, 우리 어떻게 갈까?', audioId: 'u6_s_zenmequ' },
        { speaker: '장하오', gender: 'm', side: 'right', cn: '坐地铁去吧。', py: 'Zuò dìtiě qù ba.', kr: '지하철 타고 가자.', audioId: 'u6_s_ditie' }
      ],
      quiz: {
        q: '교과서 확인 문제: 한여름과 장하오는 무엇을 타고 톈안먼에 가기로 했나요?',
        options: ['지하철 (地铁)', '자전거 (自行车)', '비행기 (飞机)'],
        answer: 0,
        explain: '坐地铁去吧。(지하철 타고 가자.)라고 결정했습니다.'
      }
    },
    {
      id: 'u6_d2',
      title: '읽어 보기 ➋ · 첸먼 가는 길 묻기',
      desc: '장하오가 인공지능 링링에게 첸먼 가는 길을 묻습니다.',
      img: 'assets/images/u6_read2_a.png',
      tip: '看看(kànkan), 查查(chácha)처럼 동사를 중첩하면 ‘한번 ~해 보다’라는 가벼운 시도를 나타냅니다.',
      lines: [
        { speaker: '한여름', gender: 'f', side: 'left', cn: '我想去前门看看。', py: 'Wǒ xiǎng qù Qián Mén kànkan.', kr: '첸먼에 한번 가 보고 싶어.', audioId: 'u6_s_qianmen' },
        { speaker: '장하오', gender: 'm', side: 'right', cn: '等一下，我上网查查。灵灵，前门怎么走?', py: 'Děng yíxià, wǒ shàngwǎng chácha. Línglíng, Qián Mén zěnme zǒu?', kr: '잠깐만, 인터넷에 찾아볼게. 링링, 첸먼 어떻게 가?', audioId: 'u6_s_zenmezou' },
        { speaker: '링링', gender: 'f', side: 'left', cn: '一直走，到了十字路口往右拐。走十分钟就到了。', py: 'Yìzhí zǒu, dàole shízì lùkǒu wǎng yòu guǎi. Zǒu shí fēnzhōng jiù dào le.', kr: '곧장 가다가 사거리에서 오른쪽으로 도세요. 10분 걸으면 바로 도착해요.', audioId: 'u6_s_wangyouguai' }
      ],
      quiz: {
        q: '사거리(十字路口)에 도착하면 어느 쪽으로 돌아야 하나요?',
        options: ['오른쪽 (往右拐)', '왼쪽 (往左拐)', '뒤쪽 (往后)'],
        answer: 0,
        explain: '到了十字路口往右拐(사거리에 도착해서 오른쪽으로 돌다)라고 안내했습니다.'
      }
    }
  ],
  grammarCards: [
    {
      kicker: '이해하기 ➊ · 어법 1 & 2',
      title: '계획 打算(dǎsuan) & 교통 동사 坐(zuò) vs 骑(qí)',
      img: 'assets/images/u6_read1_a.png',
      tip: '坐(앉아서 타기): 地铁(지하철), 飞机(비행기), 火车(기차), 公交车(버스).  骑(걸쳐 타기): 自行车(자전거), 摩托车(오토바이), 马(말).',
      examples: [
        { label: '打算 (~할 계획이다)', cn: '寒假我打算去中国。', py: 'Hánjià wǒ dǎsuan qù Zhōngguó.', kr: '겨울 방학에 중국에 갈 계획이다.', audioId: 'u6_s_hanjia' },
        { label: '坐 (타다)', cn: '坐地铁去吧。', py: 'Zuò dìtiě qù ba.', kr: '지하철 타고 가자.', audioId: 'u6_s_ditie' },
        { label: '骑 (타다)', cn: '我骑自行车去。', py: 'Wǒ qí zìxíngchē qù.', kr: '나는 자전거 타고 가.', audioId: 'u6_s_qizixingche' }
      ]
    },
    {
      kicker: '이해하기 ➋ · 어법 1 & 2',
      title: '이동 경로 怎么走 vs 이동 수단 怎么去 & 방향 표현',
      img: 'assets/images/u6_read2_b.png',
      tip: '上(위)↔下(아래), 前(앞)↔后(뒤), 左(왼쪽)↔右(오른쪽)! 往 + 방향 + 拐 = “~쪽으로 돌다”.',
      examples: [
        { label: '怎么走 (경로)', cn: '请问，图书馆怎么走?', py: 'Qǐngwèn, túshūguǎn zěnme zǒu?', kr: '말씀 좀 여쭐게요, 도서관은 어떻게 가나요?', audioId: 'u6_s_tushuguan' },
        { label: '방향 안내', cn: '一直走，然后往左拐。', py: 'Yìzhí zǒu, ránhòu wǎng zuǒ guǎi.', kr: '곧장 간 다음에 왼쪽으로 도세요.', audioId: 'u6_s_wangzuoguai' }
      ]
    }
  ],
  grammarQuiz: [
    {
      kicker: '이해하기 ➊ · 坐 vs 骑',
      title: '‘자전거를 타다’에 알맞은 동사는?  ( ___ ) 自行车',
      audioId: 'u6_s_qizixingche',
      options: [{ cn: '骑', py: 'qí' }, { cn: '坐', py: 'zuò' }],
      answer: 0,
      explain: '두 다리를 양쪽으로 걸쳐 타는 자전거·말·오토바이는 骑(qí)를 씁니다!'
    },
    {
      kicker: '이해하기 ➋ · 반의어 체크',
      title: '‘往右拐(오른쪽으로 돌다)’의 반대 표현 ‘왼쪽으로 돌다’는?',
      audioId: 'u6_s_wangzuoguai',
      options: [{ cn: '往左拐', py: 'wǎng zuǒ guǎi' }, { cn: '往前走', py: 'wǎng qián zǒu' }],
      answer: 0,
      explain: '右(오른쪽)의 반대는 左(zuǒ, 왼쪽)입니다.'
    }
  ],
  speakingItems: [
    { id: 'u6_sp1', cn: '周末你打算做什么?', py: 'Zhōumò nǐ dǎsuan zuò shénme?', kr: '주말에 뭐 할 계획이야?', audioId: 'u6_s_zhoumo', img: 'assets/images/u6_read1_a.png', hint: '말해 보기 1 · 주말 계획 묻기', accept: ['周末你打算做什么'] },
    { id: 'u6_sp2', cn: '我要去天安门。', py: 'Wǒ yào qù Tiān’ān Mén.', kr: '톈안먼에 가려고 해.', audioId: 'u6_s_tiananmen', img: 'assets/images/u6_read1_b.png', hint: '장소 말하기', accept: ['我要去天安门'] },
    { id: 'u6_sp3', cn: '坐地铁去吧。', py: 'Zuò dìtiě qù ba.', kr: '지하철 타고 가자.', audioId: 'u6_s_ditie', img: 'assets/images/u6_read1_b.png', hint: '교통수단 제안', accept: ['坐地铁去吧'] },
    { id: 'u6_sp4', cn: '前门怎么走?', py: 'Qián Mén zěnme zǒu?', kr: '첸먼 어떻게 가나요?', audioId: 'u6_s_zenmezou', img: 'assets/images/u6_read2_a.png', hint: '말해 보기 2 · 길 묻기', accept: ['前门怎么走'] },
    { id: 'u6_sp5', cn: '到了十字路口往右拐。', py: 'Dàole shízì lùkǒu wǎng yòu guǎi.', kr: '사거리에서 오른쪽으로 돌아.', audioId: 'u6_s_wangyouguai', img: 'assets/images/u6_read2_b.png', hint: '길 안내하기', accept: ['到了十字路口往右拐'] },
    { id: 'u6_sp6', cn: '请问，图书馆怎么走?', py: 'Qǐngwèn, túshūguǎn zěnme zǒu?', kr: '실례지만 도서관은 어떻게 가나요?', audioId: 'u6_s_tushuguan', img: 'assets/images/u6_read2_b.png', hint: '정중하게 길 묻기', accept: ['请问图书馆怎么走'] }
  ],
  builders: [
    { kicker: '확인하기 2-❶ · 교과서 101쪽', title: '“주말에 너는 뭐 할 계획이야?”를 배열하세요.', audioId: 'u6_s_zhoumo', promptSuffix: ' ?', tokens: ['Zhōumò', 'nǐ', 'dǎsuan', 'zuò', 'shénme'], answer: ['Zhōumò', 'nǐ', 'dǎsuan', 'zuò', 'shénme'], explain: 'Zhōumò nǐ dǎsuan zuò shénme?' },
    { kicker: '확인하기 2-❷ · 교과서 101쪽', title: '“사거리에 도착해서 오른쪽으로 돌아.”를 배열하세요.', audioId: 'u6_s_wangyouguai', promptSuffix: ' .', tokens: ['Dàole', 'shízì lùkǒu', 'wǎng', 'yòu', 'guǎi'], answer: ['Dàole', 'shízì lùkǒu', 'wǎng', 'yòu', 'guǎi'], explain: 'Dàole shízì lùkǒu wǎng yòu guǎi.' }
  ],
  gameTitle: '교통수단 빙고 & 길찾기 챌린지',
  gameQuestions: [
    { num: 1, q: '‘지하철’을 뜻하는 중국어는?', audioId: 'u6_ditie', options: [{ label: '地铁 (dìtiě)' }, { label: '火车 (huǒchē)' }], answer: 0 },
    { num: 2, q: '‘비행기’를 뜻하는 중국어는?', audioId: 'u6_feiji', options: [{ label: '飞机 (fēijī)' }, { label: '自行车 (zìxíngchē)' }], answer: 0 },
    { num: 3, q: '‘자전거를 타다’에 알맞은 동사는?', audioId: 'u6_qi', options: [{ label: '骑 (qí)' }, { label: '坐 (zuò)' }], answer: 0 },
    { num: 4, q: '‘곧장 가다’는?', audioId: 'u6_yizhi', options: [{ label: '一直走 (yìzhí zǒu)' }, { label: '等一下 (děng yíxià)' }], answer: 0 },
    { num: 5, q: '‘사거리’를 뜻하는 단어는?', audioId: 'u6_shizilukou', options: [{ label: '十字路口' }, { label: '图书馆' }], answer: 0 },
    { num: 6, q: '‘인터넷에 접속하다’는?', audioId: 'u6_shangwang', options: [{ label: '上网 (shàngwǎng)' }, { label: '打算 (dǎsuan)' }], answer: 0 }
  ],
  assessQuestions: [
    { type: 'mcq', kicker: '확인하기 3 · 교과서 101쪽', title: 'A: 你怎么去?  B: 我 ( ___ ) 自行车去。', audioId: 'u6_s_qizixingche', options: [{ cn: '骑', py: 'qí' }, { cn: '坐', py: 'zuò' }], answer: 0, explain: '자전거는 骑(qí)를 씁니다.' },
    { type: 'mcq', kicker: '써 보기 2 · 교과서 99쪽', title: '“10분 걸으면 바로 도착해.”  走十分钟就 ( ___ ) 了。', audioId: 'u6_dao', options: [{ cn: '到', py: 'dào' }, { cn: '拐', py: 'guǎi' }], answer: 0, explain: '‘도착하다’는 到(dào)입니다.' },
    { type: 'mcq', kicker: '확인하기 종합', title: '‘주말’을 뜻하는 중국어는?', audioId: 'u6_zhoumo', options: [{ cn: '周末', py: 'zhōumò' }, { cn: '前门', py: 'Qián Mén' }], answer: 0, explain: '周末(zhōumò)가 주말입니다.' }
  ],
  culture: {
    title: '중국 과학 기술의 발전 상황은?',
    bannerImg: 'assets/images/u6_culture.png',
    cards: [
      { title: '우주 정거장 톈궁(天宫) & 창어 5호', img: 'assets/images/u6_culture.png', body: '독자 기술로 건설한 우주 정거장 톈궁과 달 표면 샘플을 채취한 창어 5호, 지름 500m 세계 최대 전파 망원경 톈옌(天眼)을 보유했습니다.' },
      { title: '세계 최장 고속철(高铁) 4만 km', img: 'assets/images/u6_culture.png', body: '중국의 고속철 노선 총길이는 4만 km를 넘어 전 세계 고속철 노선의 약 60%를 차지합니다.' },
      { title: '드론 · 슈퍼컴퓨터 · 자율 주행', img: 'assets/images/u6_culture.png', body: '세계 상업 드론 시장을 선도하며, 충칭·우한 등에서는 안전 요원 없는 완전 자율 주행 택시도 운행합니다.' }
    ],
    quizzes: [
      { q: '문화 퀴즈 ➊ 중국이 독자 기술로 건설한 우주 정거장 이름은 ‘창어(嫦娥)’이다.', answer: false, explain: '우주 정거장은 ‘톈궁(天宫)’이고, ‘창어(嫦娥)’는 달 탐사선입니다! (정답: X)' },
      { q: '문화 퀴즈 ➋ 중국은 고속철 노선 총길이가 세계에서 가장 길다.', answer: true, explain: '총 4만 km 이상으로 전 세계 노선의 약 60%를 차지하는 세계 최장 길이입니다! (정답: O)' }
    ]
  },
  workbook: {
    chars: [
      { id: 'u6_wb1', cn: '打算', py: 'dǎsuan', kr: '~할 계획이다', audioId: 'u6_dasuan', strokeImg: 'assets/images/stroke_u6_1.png', strokes: '5+14획', appendix: true, tip: '算은 위 대나무 죽(竹) + 目 + 廾 순서로 써요.' },
      { id: 'u6_wb2', cn: '去', py: 'qù', kr: '가다', audioId: 'u6_qu', strokeImg: 'assets/images/stroke_u6_2.png', strokes: '5획', appendix: true, tip: '흙 토(土) 3획 아래 사사 사(厶) 2획이에요.' },
      { id: 'u6_wb3', cn: '坐', py: 'zuò', kr: '타다, 앉다', audioId: 'u6_zuo', strokeImg: 'assets/images/stroke_u6_3.png', strokes: '7획', appendix: true, tip: '흙(土) 위에 사람 둘(人+人)이 나란히 앉은 모양이에요!' },
      { id: 'u6_wb4', cn: '地铁', py: 'dìtiě', kr: '지하철', audioId: 'u6_ditie', strokeImg: 'assets/images/stroke_u6_4.png', strokes: '6+10획', appendix: true, tip: '地(土+也) + 铁(钅+失) 순서로 써요.' },
      { id: 'u6_wb5', cn: '上网', py: 'shàngwǎng', kr: '인터넷에 접속하다', audioId: 'u6_shangwang', strokeImg: 'assets/images/stroke_u6_5.png', strokes: '3+6획', appendix: true, tip: '网은 그물 모양(冂 안에 乂 두 개)이에요.' },
      { id: 'u6_wb6', cn: '走', py: 'zǒu', kr: '가다, 걷다', audioId: 'u6_zou', strokeImg: 'assets/images/stroke_u6_6.png', strokes: '7획', appendix: true, tip: '土(3획) 아래 세로·가로·삐침·긴 파임 4획으로 마무리해요.' },
      { id: 'u6_wb7', cn: '到', py: 'dào', kr: '도착하다', audioId: 'u6_dao', strokeImg: 'assets/images/stroke_u6_7.png', strokes: '8획', appendix: true, tip: '왼쪽 至(6획) + 오른쪽 선칼도방(刂, 2획)이에요.' },
      { id: 'u6_wb8', cn: '周末', py: 'zhōumò', kr: '주말', audioId: 'u6_zhoumo', strokes: '8+5획', appendix: false, tip: '末은 위 가로획이 아래 가로획보다 길어요.' },
      { id: 'u6_wb9', cn: '怎么', py: 'zěnme', kr: '어떻게', audioId: 'u6_zenme', strokes: '9+3획', appendix: false, tip: '怎은 乍 아래 心을 받쳐 써요.' },
      { id: 'u6_wb10', cn: '骑', py: 'qí', kr: '(걸쳐) 타다', audioId: 'u6_qi', strokes: '11획', appendix: false, tip: '말 마(马) + 奇 조합으로 ‘말·자전거를 타다’예요.' },
      { id: 'u6_wb11', cn: '飞机', py: 'fēijī', kr: '비행기', audioId: 'u6_feiji', strokes: '3+6획', appendix: false, tip: '飞는 날아가는 모양 3획 간체자예요.' },
      { id: 'u6_wb12', cn: '火车', py: 'huǒchē', kr: '기차', audioId: 'u6_huoche', strokes: '4+4획', appendix: false, tip: '火(4획) + 车(간체자 4획) 조합이에요.' },
      { id: 'u6_wb13', cn: '一直', py: 'yìzhí', kr: '곧장', audioId: 'u6_yizhi', strokes: '1+8획', appendix: false, tip: '直은 十 아래 目과 긴 바닥 가로획으로 마무리해요.' },
      { id: 'u6_wb14', cn: '往右', py: 'wǎng yòu', kr: '오른쪽으로', audioId: 'u6_you', strokes: '8+5획', appendix: false, tip: '往(彳+主) + 右(가로→삐침→口) 순서로 써요.' },
      { id: 'u6_wb15', cn: '左', py: 'zuǒ', kr: '왼쪽', audioId: 'u6_zuo2', strokes: '5획', appendix: false, tip: '가로 → 삐침 → 장인 공(工) 순서예요.' }
    ],
    sentences: [
      { id: 'u6_ws1', cn: '周末你打算做什么?', py: 'Zhōumò nǐ dǎsuan zuò shénme?', kr: '주말에 뭐 할 계획이야?' },
      { id: 'u6_ws2', cn: '我要去天安门。', py: 'Wǒ yào qù Tiān’ān Mén.', kr: '톈안먼에 가려고 해.' },
      { id: 'u6_ws3', cn: '坐地铁去吧。', py: 'Zuò dìtiě qù ba.', kr: '지하철 타고 가자.' },
      { id: 'u6_ws4', cn: '前门怎么走?', py: 'Qián Mén zěnme zǒu?', kr: '첸먼 어떻게 가?' },
      { id: 'u6_ws5', cn: '到了十字路口往右拐。', py: 'Dàole shízì lùkǒu wǎng yòu guǎi.', kr: '사거리에서 오른쪽으로 돌아.' },
      { id: 'u6_ws6', cn: '走十分钟就到了。', py: 'Zǒu shí fēnzhōng jiù dào le.', kr: '10분 걸으면 바로 도착해.' }
    ]
  }
};

/* ==================== UNIT 7: 旗袍多少钱? ==================== */
window.UNITS_EXT[7] = {
  themeClass: 'unit-7',
  pages: '교과서 106~117쪽',
  heroAudioId: 'u7_s_duoshaoqian',
  corePhrase: { label: '제7과 핵심 표현 한마디 (교과서 106쪽)', prompt: '자신이 사고 싶은 물건을 중국어로 써 보세요.', sampleCn: '我要买一件红色的旗袍。', samplePy: 'Wǒ yào mǎi yí jiàn hóngsè de qípáo.' },
  campusCards: [
    { img: 'assets/images/u7_read1_a.png', title: '교과서 108쪽 · 치파오 쇼핑과 할인', sub: '这件旗袍多少钱? / 今天打八折。', audioId: 'u7_s_duoshaoqian', btnLabel: '🔊 듣기' },
    { img: 'assets/images/u7_read2_a.png', title: '교과서 110쪽 · 과일 흥정과 QR 결제', sub: '能便宜一点儿吗? / 请扫一下二维码。', audioId: 'u7_s_erweima', btnLabel: '🔊 듣기' }
  ],
  words: [
    { id: 'u7_jian', cn: '件', py: 'jiàn', kr: '벌 [옷 단위]', tag: '읽어 보기 1' },
    { id: 'u7_qipao', cn: '旗袍', py: 'qípáo', kr: '치파오', tag: '읽어 보기 1' },
    { id: 'u7_duoshao', cn: '多少', py: 'duōshao', kr: '얼마', tag: '읽어 보기 1' },
    { id: 'u7_qian', cn: '钱', py: 'qián', kr: '돈', tag: '읽어 보기 1' },
    { id: 'u7_dazhe', cn: '打折', py: 'dǎzhé', kr: '할인하다', tag: '읽어 보기 1' },
    { id: 'u7_bai', cn: '百', py: 'bǎi', kr: '백 (100)', tag: '읽어 보기 1' },
    { id: 'u7_kuai', cn: '块', py: 'kuài', kr: '콰이 [화폐 단위]', tag: '읽어 보기 1' },
    { id: 'u7_pianyi', cn: '便宜', py: 'piányi', kr: '싸다', tag: '읽어 보기 1' },
    { id: 'u7_mai', cn: '买', py: 'mǎi', kr: '사다', tag: '읽어 보기 1' },
    { id: 'u7_hongse', cn: '红色', py: 'hóngsè', kr: '빨간색', tag: '읽어 보기 1' },
    { id: 'u7_xianzai', cn: '现在', py: 'xiànzài', kr: '지금', tag: '읽어 보기 1' },
    { id: 'u7_pingguo', cn: '苹果', py: 'píngguǒ', kr: '사과', tag: '읽어 보기 2' },
    { id: 'u7_mai4', cn: '卖', py: 'mài', kr: '팔다', tag: '읽어 보기 2' },
    { id: 'u7_jin', cn: '斤', py: 'jīn', kr: '근 (500g)', tag: '읽어 보기 2' },
    { id: 'u7_neng', cn: '能', py: 'néng', kr: '~할 수 있다', tag: '읽어 보기 2' },
    { id: 'u7_yidianr', cn: '一点儿', py: 'yìdiǎnr', kr: '조금', tag: '읽어 보기 2' },
    { id: 'u7_qing', cn: '请', py: 'qǐng', kr: '~해 주세요', tag: '읽어 보기 2' },
    { id: 'u7_sao', cn: '扫', py: 'sǎo', kr: '스캔하다', tag: '읽어 보기 2' },
    { id: 'u7_erweima', cn: '二维码', py: 'èrwéimǎ', kr: 'QR 코드', tag: '읽어 보기 2' },
    { id: 'u7_gui', cn: '贵', py: 'guì', kr: '비싸다', tag: '이해하기 2' },
    { id: 'u7_youdianr', cn: '有点儿', py: 'yǒudiǎnr', kr: '조금 (불만)', tag: '이해하기 2' },
    { id: 'u7_xing', cn: '行', py: 'xíng', kr: '좋다, 되다', tag: '말해 보기' }
  ],
  dialogues: [
    {
      id: 'u7_d1',
      title: '읽어 보기 ➊ · 홈쇼핑에서 치파오 사기',
      desc: '왕리나와 한여름이 홈쇼핑 방송을 보며 치파오를 사려고 합니다.',
      img: 'assets/images/u7_read1_a.png',
      tip: '‘打八折(dǎ bā zhé)’는 정가의 80% 가격, 즉 “20% 할인”이라는 뜻이에요! (打七折 = 30% 할인)',
      lines: [
        { speaker: '판매자1', gender: 'f', side: 'left', cn: '这件旗袍多少钱?', py: 'Zhè jiàn qípáo duōshao qián?', kr: '이 치파오 얼마예요?', audioId: 'u7_s_duoshaoqian' },
        { speaker: '판매자2', gender: 'm', side: 'right', cn: '今天打八折，一百六十块。', py: 'Jīntiān dǎ bā zhé, yìbǎi liùshí kuài.', kr: '오늘 20% 할인해서 160위안입니다.', audioId: 'u7_s_dabazhe' },
        { speaker: '왕리나', gender: 'f', side: 'left', cn: '哇! 又漂亮又便宜。', py: 'Wā! Yòu piàoliang yòu piányi.', kr: '와! 예쁘고 또 싸다.', audioId: 'u7_s_youpianyi' },
        { speaker: '한여름', gender: 'f', side: 'right', cn: '我要买一件红色的。现在就买吧。', py: 'Wǒ yào mǎi yí jiàn hóngsè de. Xiànzài jiù mǎi ba.', kr: '빨간색 한 벌 살래. 지금 바로 사자.', audioId: 'u7_s_maihongse' }
      ],
      quiz: {
        q: '교과서 확인 문제: 한여름이 사려고 하는 치파오는 얼마인가요?',
        options: ['106块', '160块', '260块'],
        answer: 1,
        explain: '一百六十块(yìbǎi liùshí kuài) = 160위안입니다.'
      }
    },
    {
      id: 'u7_d2',
      title: '읽어 보기 ➋ · 과일 가게 흥정 & QR 결제',
      desc: '김동해가 과일 가게에서 사과 가격을 묻고 흥정한 뒤 QR 코드로 결제합니다.',
      img: 'assets/images/u7_read2_a.png',
      tip: '중국에서 一斤(1근)은 고기·과일·채소 구분 없이 모두 500g이에요! 买(mǎi, 3성)는 사다, 卖(mài, 4성)는 팔다!',
      lines: [
        { speaker: '김동해', gender: 'm', side: 'left', cn: '苹果怎么卖?', py: 'Píngguǒ zěnme mài?', kr: '사과 어떻게 팔아요?', audioId: 'u7_s_zenmemai' },
        { speaker: '판매원', gender: 'f', side: 'right', cn: '九块一斤。', py: 'Jiǔ kuài yì jīn.', kr: '한 근에 9위안이에요.', audioId: 'u7_s_jiukuai' },
        { speaker: '김동해', gender: 'm', side: 'left', cn: '我要两斤，能便宜一点儿吗?', py: 'Wǒ yào liǎng jīn, néng piányi yìdiǎnr ma?', kr: '두 근 주세요, 조금 싸게 해 주실 수 있나요?', audioId: 'u7_s_pianyi' },
        { speaker: '판매원', gender: 'f', side: 'right', cn: '好，那十五吧。请扫一下二维码。', py: 'Hǎo, nà shíwǔ ba. Qǐng sǎo yíxià èrwéimǎ.', kr: '좋아요, 그럼 15위안으로 하세요. QR 코드를 스캔해 주세요.', audioId: 'u7_s_erweima' }
      ],
      quiz: {
        q: '교과서 확인 문제: 김동해가 사용한 결제 방법은 무엇인가요?',
        options: ['현금 (现金)', 'QR 코드 스캔 (二维码)', '수표'],
        answer: 1,
        explain: '请扫一下二维码(QR 코드를 스캔해 주세요)로 결제했습니다.'
      }
    }
  ],
  grammarCards: [
    {
      kicker: '이해하기 ➊ · 어법 1 & 2',
      title: '단위 표현 (숫자+양사+명사) & 백 단위 숫자 읽기',
      img: 'assets/images/u7_read1_b.png',
      tip: '件(상의/치파오), 条(바지/치마), 只(동물), 本(책), 双(신발 켤레), 辆(차량)! 101은 一百零一처럼 가운데 0을 零(líng)으로 읽어요.',
      examples: [
        { label: '양사 条/本', cn: '一条裤子 / 三本书', py: 'yì tiáo kùzi / sān běn shū', kr: '바지 한 벌 / 책 세 권', audioId: 'u7_s_sanbenshu' },
        { label: '101 읽기', cn: '一百零一', py: 'yìbǎi líng yī', kr: '101 (0을 零으로 읽음)', audioId: 'u7_s_yibailingyi' }
      ]
    },
    {
      kicker: '이해하기 ➋ · 어법 1 & 2',
      title: '一点儿(형용사 뒤) vs 有点儿(형용사 앞)',
      img: 'assets/images/u7_read2_b.png',
      tip: '형용사 + 一点儿(조금 더 ~하게: 便宜一点儿), 有点儿 + 형용사(좀 ~해서 불만: 有点儿小)!',
      examples: [
        { label: '형용사 + 一点儿', cn: '太贵了! 便宜一点儿吧!', py: 'Tài guì le! Piányi yìdiǎnr ba!', kr: '너무 비싸요! 조금 싸게 해 주세요!', audioId: 'u7_s_taiguile' },
        { label: '有点儿 + 형용사', cn: '大小不合适，有点儿小。', py: 'Dàxiǎo bù héshì, yǒudiǎnr xiǎo.', kr: '치수가 안 맞아요, 조금 작네요.', audioId: 'u7_s_youdianrxiao' }
      ]
    }
  ],
  grammarQuiz: [
    {
      kicker: '확인하기 3-❶ · 교과서 115쪽',
      title: '“조금 싸게 해 주실 수 있나요?”  能便宜 ( ___ ) 吗?',
      audioId: 'u7_s_pianyi',
      options: [{ cn: '一点儿', py: 'yìdiǎnr (형용사 뒤)' }, { cn: '有点儿', py: 'yǒudiǎnr (형용사 앞)' }],
      answer: 0,
      explain: '형용사(便宜) 뒤에는 一点儿(yìdiǎnr)가 와서 ‘조금 더 싸게’가 됩니다.'
    },
    {
      kicker: '확인하기 3-❷ · 교과서 115쪽',
      title: '“사과 어떻게 팔아요?”  苹果怎么 ( ___ )?',
      audioId: 'u7_s_zenmemai',
      options: [{ cn: '买', py: 'mǎi (사다)' }, { cn: '卖', py: 'mài (팔다)' }],
      answer: 1,
      explain: '买(mǎi)는 ‘사다’, 卖(mài)는 ‘팔다’입니다!'
    }
  ],
  speakingItems: [
    { id: 'u7_sp1', cn: '这件旗袍多少钱?', py: 'Zhè jiàn qípáo duōshao qián?', kr: '이 치파오 얼마예요?', audioId: 'u7_s_duoshaoqian', img: 'assets/images/u7_read1_a.png', hint: '말해 보기 1 · 가격 묻기', accept: ['这件旗袍多少钱'] },
    { id: 'u7_sp2', cn: '今天打八折，一百六十块。', py: 'Jīntiān dǎ bā zhé, yìbǎi liùshí kuài.', kr: '오늘 20% 할인, 160위안입니다.', audioId: 'u7_s_dabazhe', img: 'assets/images/u7_read1_a.png', hint: '할인 가격 말하기', accept: ['今天打八折一百六十块', '一百六十块'] },
    { id: 'u7_sp3', cn: '哇! 又漂亮又便宜。', py: 'Wā! Yòu piàoliang yòu piányi.', kr: '와! 예쁘고 또 싸다.', audioId: 'u7_s_youpianyi', img: 'assets/images/u7_read1_b.png', hint: '又~又… 표현', accept: ['又漂亮又便宜', '哇又漂亮又便宜'] },
    { id: 'u7_sp4', cn: '苹果怎么卖?', py: 'Píngguǒ zěnme mài?', kr: '사과 어떻게 팔아요?', audioId: 'u7_s_zenmemai', img: 'assets/images/u7_read2_a.png', hint: '무게 단위 가격 묻기', accept: ['苹果怎么卖'] },
    { id: 'u7_sp5', cn: '能便宜一点儿吗?', py: 'Néng piányi yìdiǎnr ma?', kr: '조금 싸게 해 주실 수 있나요?', audioId: 'u7_s_pianyi', img: 'assets/images/u7_read2_a.png', hint: '말해 보기 2 · 가격 흥정', accept: ['能便宜一点儿吗'] },
    { id: 'u7_sp6', cn: '请扫一下二维码。', py: 'Qǐng sǎo yíxià èrwéimǎ.', kr: 'QR 코드를 스캔해 주세요.', audioId: 'u7_s_erweima', img: 'assets/images/u7_read2_b.png', hint: '디지털 결제 표현', accept: ['请扫一下二维码'] }
  ],
  builders: [
    { kicker: '확인하기 2 · 교과서 115쪽', title: '“이 치파오 얼마예요?”를 완성하도록 단어를 배열하세요.', audioId: 'u7_s_duoshaoqian', promptSuffix: ' ?', tokens: ['Zhè', 'jiàn', 'qípáo', 'duōshao', 'qián'], answer: ['Zhè', 'jiàn', 'qípáo', 'duōshao', 'qián'], explain: 'Zhè jiàn qípáo duōshao qián?' },
    { kicker: '써 보기 2 · 교과서 113쪽', title: '“QR 코드를 스캔해 주세요.”를 배열하세요.', audioId: 'u7_s_erweima', promptSuffix: ' 。', tokens: ['请', '扫', '一下', '二维码'], answer: ['请', '扫', '一下', '二维码'], explain: '请扫一下二维码。(Qǐng sǎo yíxià èrwéimǎ.)' }
  ],
  gameTitle: '모여라 단위 삼총사! 쇼핑 퀴즈',
  gameQuestions: [
    { num: 1, q: '‘打八折’는 몇 % 할인일까요?', options: [{ label: '20% 할인 (정가의 80%)' }, { label: '80% 할인' }], answer: 0 },
    { num: 2, q: '‘사다’를 뜻하는 3성 단어는?', audioId: 'u7_mai', options: [{ label: '买 (mǎi)' }, { label: '卖 (mài)' }], answer: 0 },
    { num: 3, q: '중국에서 ‘一斤(1근)’은 몇 g인가요?', options: [{ label: '500g' }, { label: '600g' }], answer: 0 },
    { num: 4, q: '‘QR 코드’를 뜻하는 중국어는?', audioId: 'u7_erweima', options: [{ label: '二维码 (èrwéimǎ)' }, { label: '旗袍 (qípáo)' }], answer: 0 },
    { num: 5, q: '‘싸다(저렴하다)’를 뜻하는 단어는?', audioId: 'u7_pianyi', options: [{ label: '便宜 (piányi)' }, { label: '贵 (guì)' }], answer: 0 },
    { num: 6, q: '‘하나 사면 하나 증정(1+1)’은?', options: [{ label: '买一送一 (mǎi yī sòng yī)' }, { label: '不讲价 (bù jiǎngjià)' }], answer: 0 }
  ],
  assessQuestions: [
    { type: 'mcq', kicker: '확인하기 1 · 듣기', title: '잘 듣고, 알맞은 뜻을 고르세요.', audioId: 'u7_s_erweima', options: [{ kr: 'QR 코드를 스캔해 주세요.' }, { kr: '조금 싸게 해 주세요.' }], answer: 0, explain: '请扫一下二维码는 QR 코드 스캔 안내 표현입니다.' },
    { type: 'mcq', kicker: '확인하기 3-❶', title: '能便宜 ( ___ ) 吗? (조금 싸게 해 주실 수 있나요?)', audioId: 'u7_yidianr', options: [{ cn: '一点儿', py: 'yìdiǎnr' }, { cn: '有点儿', py: 'yǒudiǎnr' }], answer: 0, explain: '형용사 뒤에는 一点儿를 씁니다.' },
    { type: 'mcq', kicker: '확인하기 3-❷', title: 'A: 苹果怎么 ( ___ )?  B: 九块一斤。', audioId: 'u7_mai4', options: [{ cn: '买', py: 'mǎi' }, { cn: '卖', py: 'mài' }], answer: 1, explain: '판매원에게 어떻게 파는지 물으므로 卖(mài)입니다.' }
  ],
  culture: {
    title: '중국에서는 현금을 보기가 어렵다고?',
    bannerImg: 'assets/images/u7_culture.png',
    cards: [
      { title: '중국 화폐 런민비 (人民币)', img: 'assets/images/u7_culture.png', body: '元, ￥, CNY로 표기하며 앞면은 마오쩌둥 초상화, 뒷면은 중국의 아름다운 명승지가 그려져 있습니다.' },
      { title: '키오스크 · QR 코드 · 안면 인식', img: 'assets/images/u7_culture.png', body: '대면 거래 대부분이 QR 코드(二维码)와 키오스크로 이루어지며, 안면 인식(刷脸) 생체 결제도 확산 중입니다.' },
      { title: '디지털 위안화 (数字人民币 e-CNY)', img: 'assets/images/u7_culture.png', body: 'NFC 기반 펑이펑(碰一碰) 기능으로 인터넷 연결 없이도 스마트폰끼리 접촉해 결제할 수 있습니다.' }
    ],
    quizzes: [
      { q: '문화 퀴즈 ➊ 중국의 화폐는 런민비(人民币)라고 부르며, 元, ￥, CNY로 표기한다.', answer: true, explain: '맞습니다! (정답: O)' },
      { q: '문화 퀴즈 ➋ 중국에서 대면 거래 시 화폐(현금)의 사용 빈도가 늘어나는 추세이다.', answer: false, explain: 'QR 코드·모바일 결제가 대세라 현금 사용 빈도는 점점 줄어드는 추세입니다! (정답: X)' }
    ]
  },
  workbook: {
    chars: [
      { id: 'u7_wb1', cn: '多少', py: 'duōshao', kr: '얼마', audioId: 'u7_duoshao', strokeImg: 'assets/images/stroke_u7_1.png', strokes: '6+4획', appendix: true, tip: '多(夕+夕) + 少(小+긴 삐침) 조합이에요.' },
      { id: 'u7_wb2', cn: '钱', py: 'qián', kr: '돈', audioId: 'u7_qian', strokeImg: 'assets/images/stroke_u7_2.png', strokes: '10획', appendix: true, tip: '쇠 금변(钅) + 戋(가로 두 개 후 사선 갈고리) 순서예요.' },
      { id: 'u7_wb3', cn: '便宜', py: 'piányi', kr: '싸다', audioId: 'u7_pianyi', strokeImg: 'assets/images/stroke_u7_3.png', strokes: '9+8획', appendix: true, tip: '便은 亻+更, 宜는 宀 아래 且를 써요.' },
      { id: 'u7_wb4', cn: '买', py: 'mǎi', kr: '사다', audioId: 'u7_mai', strokeImg: 'assets/images/stroke_u7_4.png', strokes: '6획', appendix: true, tip: '乛 아래 두 점과 大 모양의 6획 간체자예요.' },
      { id: 'u7_wb5', cn: '斤', py: 'jīn', kr: '근 [500g]', audioId: 'u7_jin', strokeImg: 'assets/images/stroke_u7_5.png', strokes: '4획', appendix: true, tip: '짧은 삐침 → 긴 삐침 → 가로 → 세로 4획이에요.' },
      { id: 'u7_wb6', cn: '请', py: 'qǐng', kr: '~해 주세요', audioId: 'u7_qing', strokeImg: 'assets/images/stroke_u7_6.png', strokes: '10획', appendix: true, tip: '말씀언변(讠) + 青(푸를 청) 순서로 써요.' },
      { id: 'u7_wb7', cn: '扫', py: 'sǎo', kr: '스캔하다', audioId: 'u7_sao', strokeImg: 'assets/images/stroke_u7_7.png', strokes: '6획', appendix: true, tip: '재방변(扌) + 彐(3획) 총 6획이에요.' },
      { id: 'u7_wb8', cn: '件', py: 'jiàn', kr: '벌 [단위]', audioId: 'u7_jian', strokes: '6획', appendix: false, tip: '사람인변(亻) + 소 우(牛) 6획이에요.' },
      { id: 'u7_wb9', cn: '百', py: 'bǎi', kr: '백 (100)', audioId: 'u7_bai', strokes: '6획', appendix: false, tip: '一 아래 白(5획)을 써요.' },
      { id: 'u7_wb10', cn: '块', py: 'kuài', kr: '콰이 [위안]', audioId: 'u7_kuai', strokes: '7획', appendix: false, tip: '흙 토(土) + 夬(4획) 순서로 써요.' },
      { id: 'u7_wb11', cn: '红色', py: 'hóngsè', kr: '빨간색', audioId: 'u7_hongse', strokes: '6+6획', appendix: false, tip: '红(纟+工) + 色(6획) 조합이에요.' },
      { id: 'u7_wb12', cn: '现在', py: 'xiànzài', kr: '지금', audioId: 'u7_xianzai', strokes: '8+6획', appendix: false, tip: '现(王+见) + 在(6획) 순서예요.' },
      { id: 'u7_wb13', cn: '苹果', py: 'píngguǒ', kr: '사과', audioId: 'u7_pingguo', strokes: '8+8획', appendix: false, tip: '苹(艹+平) + 果(日+木) 순서로 써요.' },
      { id: 'u7_wb14', cn: '卖', py: 'mài', kr: '팔다', audioId: 'u7_mai4', strokes: '8획', appendix: false, tip: '买 위에 열 십(十)이 얹히면 ‘팔다(卖)’가 돼요!' },
      { id: 'u7_wb15', cn: '能', py: 'néng', kr: '~할 수 있다', audioId: 'u7_neng', strokes: '10획', appendix: false, tip: '왼쪽 厶+月 먼저 쓰고 오른쪽 匕 두 개를 써요.' }
    ],
    sentences: [
      { id: 'u7_ws1', cn: '这件旗袍多少钱?', py: 'Zhè jiàn qípáo duōshao qián?', kr: '이 치파오 얼마예요?' },
      { id: 'u7_ws2', cn: '今天打八折，一百六十块。', py: 'Jīntiān dǎ bā zhé, yìbǎi liùshí kuài.', kr: '오늘 20% 할인, 160위안입니다.' },
      { id: 'u7_ws3', cn: '我要买一件红色的。', py: 'Wǒ yào mǎi yí jiàn hóngsè de.', kr: '빨간색 한 벌 살래요.' },
      { id: 'u7_ws4', cn: '苹果怎么卖?', py: 'Píngguǒ zěnme mài?', kr: '사과 어떻게 팔아요?' },
      { id: 'u7_ws5', cn: '能便宜一点儿吗?', py: 'Néng piányi yìdiǎnr ma?', kr: '조금 싸게 해 주실 수 있나요?' },
      { id: 'u7_ws6', cn: '请扫一下二维码。', py: 'Qǐng sǎo yíxià èrwéimǎ.', kr: 'QR 코드를 스캔해 주세요.' }
    ]
  }
};

/* ==================== UNIT 8: 您要点什么? ==================== */
window.UNITS_EXT[8] = {
  themeClass: 'unit-8',
  pages: '교과서 118~129쪽',
  heroAudioId: 'u8_s_dianshenme',
  corePhrase: { label: '제8과 핵심 표현 한마디 (교과서 118쪽)', prompt: '먹어 본 중국 음식 이름을 써 보세요.', sampleCn: '我吃过麻辣烫，很好吃。', samplePy: 'Wǒ chīguo málàtàng, hěn hǎochī.' },
  campusCards: [
    { img: 'assets/images/u8_read1_a.png', title: '교과서 120쪽 · 아침 식사 주문하기', sub: '您要点什么? / 来两个油条和一杯豆浆。', audioId: 'u8_s_youtiao', btnLabel: '🔊 듣기' },
    { img: 'assets/images/u8_read2_a.png', title: '교과서 122쪽 · 마라탕 배달 & 경험', sub: '你吃过麻辣烫吗? / 有点儿辣，不过很好吃。', audioId: 'u8_s_malatang', btnLabel: '🔊 듣기' }
  ],
  words: [
    { id: 'u8_dian', cn: '点', py: 'diǎn', kr: '주문하다', tag: '읽어 보기 1' },
    { id: 'u8_lai', cn: '来', py: 'lái', kr: '(주문/동작을) 하다', tag: '읽어 보기 1' },
    { id: 'u8_youtiao', cn: '油条', py: 'yóutiáo', kr: '유탸오 (튀긴 빵)', tag: '읽어 보기 1' },
    { id: 'u8_he', cn: '和', py: 'hé', kr: '~와(과)', tag: '읽어 보기 1' },
    { id: 'u8_bei', cn: '杯', py: 'bēi', kr: '잔 [단위]', tag: '읽어 보기 1' },
    { id: 'u8_doujiang', cn: '豆浆', py: 'dòujiāng', kr: '더우장 (콩국)', tag: '읽어 보기 1' },
    { id: 'u8_zai', cn: '在', py: 'zài', kr: '~에서', tag: '읽어 보기 1' },
    { id: 'u8_zher', cn: '这儿', py: 'zhèr', kr: '여기', tag: '읽어 보기 1' },
    { id: 'u8_haishi', cn: '还是', py: 'háishi', kr: '또는, 아니면', tag: '읽어 보기 1' },
    { id: 'u8_dai', cn: '带', py: 'dài', kr: '지니다, 가져가다', tag: '읽어 보기 1' },
    { id: 'u8_xiguan', cn: '吸管', py: 'xīguǎn', kr: '빨대', tag: '읽어 보기 1' },
    { id: 'u8_waimai', cn: '外卖', py: 'wàimài', kr: '배달 (음식)', tag: '읽어 보기 2' },
    { id: 'u8_guo', cn: '过', py: 'guo', kr: '~한 적이 있다', tag: '읽어 보기 2' },
    { id: 'u8_malatang', cn: '麻辣烫', py: 'málàtàng', kr: '마라탕', tag: '읽어 보기 2' },
    { id: 'u8_hai', cn: '还', py: 'hái', kr: '아직', tag: '읽어 보기 2' },
    { id: 'u8_weidao', cn: '味道', py: 'wèidao', kr: '맛', tag: '읽어 보기 2' },
    { id: 'u8_zenmeyang', cn: '怎么样', py: 'zěnmeyàng', kr: '어떠하다', tag: '읽어 보기 2' },
    { id: 'u8_la', cn: '辣', py: 'là', kr: '맵다', tag: '읽어 보기 2' },
    { id: 'u8_buguo', cn: '不过', py: 'búguò', kr: '그러나', tag: '읽어 보기 2' },
    { id: 'u8_kuai', cn: '快', py: 'kuài', kr: '빨리', tag: '읽어 보기 2' },
    { id: 'u8_suan', cn: '酸', py: 'suān', kr: '시다', tag: '이해하기 2' },
    { id: 'u8_tian', cn: '甜', py: 'tián', kr: '달다', tag: '이해하기 2' },
    { id: 'u8_chaofan', cn: '炒饭', py: 'chǎofàn', kr: '볶음밥', tag: '말해 보기' },
    { id: 'u8_zhajiangmian', cn: '炸酱面', py: 'zhájiàngmiàn', kr: '자장면', tag: '말해 보기' }
  ],
  dialogues: [
    {
      id: 'u8_d1',
      title: '읽어 보기 ➊ · 아침 식사 주문하기',
      desc: '한여름이 패스트푸드점에서 유탸오와 더우장을 주문합니다.',
      img: 'assets/images/u8_read1_a.png',
      tip: '선택 의문문 ‘A 还是 B?’는 “A인가요, 아니면 B인가요?”로 두 가지 중 하나를 고르게 할 때 씁니다.',
      lines: [
        { speaker: '점원', gender: 'm', side: 'left', cn: '您要点什么?', py: 'Nín yào diǎn shénme?', kr: '무엇을 주문하시겠어요?', audioId: 'u8_s_dianshenme' },
        { speaker: '한여름', gender: 'f', side: 'right', cn: '来两个油条和一杯豆浆。', py: 'Lái liǎng ge yóutiáo hé yì bēi dòujiāng.', kr: '유탸오 두 개와 더우장 한 잔 주세요.', audioId: 'u8_s_youtiao' },
        { speaker: '점원', gender: 'm', side: 'left', cn: '在这儿吃还是带走?', py: 'Zài zhèr chī háishi dàizǒu?', kr: '여기서 드실 건가요, 가져가실 건가요?', audioId: 'u8_s_daizou' },
        { speaker: '한여름', gender: 'f', side: 'right', cn: '带走，不要吸管。', py: 'Dàizǒu, bú yào xīguǎn.', kr: '가져갈게요, 빨대는 필요 없어요.', audioId: 'u8_s_xiguan' }
      ],
      quiz: {
        q: '교과서 확인 문제: 한여름이 주문한 음료는 무엇인가요?',
        options: ['더우장 (豆浆)', '콜라 (可乐)', '우유 (牛奶)'],
        answer: 0,
        explain: '一杯豆浆(더우장 한 잔)을 주문했습니다.'
      }
    },
    {
      id: 'u8_d2',
      title: '읽어 보기 ➋ · 마라탕 배달 주문 & 경험 묻기',
      desc: '김동해와 장하오가 배가 고파 마라탕 배달을 시키려 합니다.',
      img: 'assets/images/u8_read2_a.png',
      tip: '동사 + 过(guo)는 ‘~한 적이 있다’, 부정은 没 + 동사 + 过(‘~한 적이 없다’)로 표현합니다!',
      lines: [
        { speaker: '김동해', gender: 'm', side: 'left', cn: '太饿了，咱们叫外卖吧。', py: 'Tài è le, zánmen jiào wàimài ba.', kr: '너무 배고파, 우리 배달 시켜 먹자.', audioId: 'u8_s_waimai' },
        { speaker: '장하오', gender: 'm', side: 'right', cn: '行。你吃过麻辣烫吗?', py: 'Xíng. Nǐ chīguo málàtàng ma?', kr: '좋아. 너 마라탕 먹어 본 적 있어?', audioId: 'u8_s_malatang' },
        { speaker: '김동해', gender: 'm', side: 'left', cn: '还没吃过，味道怎么样?', py: 'Hái méi chīguo, wèidao zěnmeyàng?', kr: '아직 안 먹어 봤어, 맛은 어때?', audioId: 'u8_s_weidao' },
        { speaker: '장하오', gender: 'm', side: 'right', cn: '有点儿辣，不过很好吃。', py: 'Yǒudiǎnr là, búguò hěn hǎochī.', kr: '좀 매운데 정말 맛있어.', audioId: 'u8_s_henhaochi' }
      ],
      quiz: {
        q: '교과서 확인 문제: 마라탕을 먹어 본 적이 없는 사람은 누구인가요?',
        options: ['김동해', '장하오'],
        answer: 0,
        explain: '김동해가 “还没吃过(아직 먹어 본 적 없어)”라고 말했습니다.'
      }
    }
  ],
  grammarCards: [
    {
      kicker: '이해하기 ➊ · 어법 1 & 2',
      title: '만능 동사 来(lái) & 선택 의문문 还是(háishi)',
      img: 'assets/images/u8_read1_a.png',
      tip: '음식을 주문할 때 来 + 메뉴는 “~ 주세요”, A 还是 B?는 “A인가요, 아니면 B인가요?”입니다.',
      examples: [
        { label: '来 (주문/동작)', cn: '来一杯豆浆。', py: 'Lái yì bēi dòujiāng.', kr: '더우장 한 잔 주세요.', audioId: 'u8_s_yibeidoujiang' },
        { label: 'A 还是 B', cn: '喝可乐还是喝牛奶?', py: 'Hē kělè háishi hē niúnǎi?', kr: '콜라 마실래, 아니면 우유 마실래?', audioId: 'u8_s_kele' }
      ]
    },
    {
      kicker: '이해하기 ➋ · 어법 1 & 2',
      title: '경험 표현 동사+过(guo) & 맛 표현 (酸·甜·苦·辣·咸)',
      img: 'assets/images/u8_read2_b.png',
      tip: '酸(시다), 甜(달다), 苦(쓰다), 辣(맵다), 咸(짜다)! 炒(볶다)+面(면) = 炒面(볶음면)처럼 요리 이름에 조리법+재료가 담겨 있어요.',
      examples: [
        { label: '긍정 경험', cn: '我去过中国。', py: 'Wǒ qùguo Zhōngguó.', kr: '나는 중국에 가 본 적이 있다.', audioId: 'u8_s_quguo' },
        { label: '부정 경험', cn: '我没吃过北京烤鸭。', py: 'Wǒ méi chīguo Běijīng kǎoyā.', kr: '나는 베이징 카오야를 먹어 본 적이 없다.', audioId: 'u8_s_kaoya' }
      ]
    }
  ],
  grammarQuiz: [
    {
      kicker: '이해하기 ➋ · 경험 부정 체크',
      title: '“나는 아직 먹어 본 적이 없다.”를 바르게 표현한 것은?',
      audioId: 'u8_s_weidao',
      options: [{ cn: '我还没吃过。', py: 'Wǒ hái méi chīguo.' }, { cn: '我还不吃过。', py: 'Wǒ hái bù chīguo.' }],
      answer: 0,
      explain: '경험(过)의 부정은 반드시 没(méi)를 써서 没吃过라고 합니다!'
    },
    {
      kicker: '이해하기 ➋ · 요리 이름 추리',
      title: '炒(볶다) + 面(국수) → ‘炒面(chǎomiàn)’은 무슨 요리일까요?',
      options: [{ kr: '볶음면' }, { kr: '오리구이' }, { kr: '만둣국' }],
      answer: 0,
      explain: '炒(chǎo 볶다) + 面(miàn 국수) = 볶음면입니다!'
    }
  ],
  speakingItems: [
    { id: 'u8_sp1', cn: '您要点什么?', py: 'Nín yào diǎn shénme?', kr: '무엇을 주문하시겠어요?', audioId: 'u8_s_dianshenme', img: 'assets/images/u8_read1_a.png', hint: '식당 주문 묻기', accept: ['您要点什么'] },
    { id: 'u8_sp2', cn: '来两个油条和一杯豆浆。', py: 'Lái liǎng ge yóutiáo hé yì bēi dòujiāng.', kr: '유탸오 두 개와 더우장 한 잔 주세요.', audioId: 'u8_s_youtiao', img: 'assets/images/u8_read1_a.png', hint: '음식 주문하기', accept: ['来两个油条和一杯豆浆'] },
    { id: 'u8_sp3', cn: '在这儿吃还是带走?', py: 'Zài zhèr chī háishi dàizǒu?', kr: '여기서 드실 건가요, 포장인가요?', audioId: 'u8_s_daizou', img: 'assets/images/u8_read1_a.png', hint: '선택 묻기 (还是)', accept: ['在这儿吃还是带走'] },
    { id: 'u8_sp4', cn: '你吃过麻辣烫吗?', py: 'Nǐ chīguo málàtàng ma?', kr: '마라탕 먹어 본 적 있어?', audioId: 'u8_s_malatang', img: 'assets/images/u8_read2_a.png', hint: '말해 보기 2 · 경험 묻기', accept: ['你吃过麻辣烫吗'] },
    { id: 'u8_sp5', cn: '有点儿辣，不过很好吃。', py: 'Yǒudiǎnr là, búguò hěn hǎochī.', kr: '좀 맵지만 정말 맛있어.', audioId: 'u8_s_henhaochi', img: 'assets/images/u8_read2_b.png', hint: '맛 평가하기', accept: ['有点儿辣不过很好吃'] },
    { id: 'u8_sp6', cn: '我去过中国。', py: 'Wǒ qùguo Zhōngguó.', kr: '나는 중국에 가 본 적이 있어.', audioId: 'u8_s_quguo', img: 'assets/images/u8_read2_a.png', hint: '경험 말하기 (过)', accept: ['我去过中国'] }
  ],
  builders: [
    { kicker: '확인하기 2-❶ · 교과서 127쪽', title: '“여기서 먹나요, 아니면 가져가나요?”를 배열하세요.', audioId: 'u8_s_daizou', promptSuffix: ' ?', tokens: ['在', '这儿', '吃', '还是', '带走'], answer: ['在', '这儿', '吃', '还是', '带走'], explain: '在这儿吃还是带走?' },
    { kicker: '확인하기 2-❷ · 교과서 127쪽', title: '“나는 아직 먹어 본 적이 없다.”를 배열하세요.', audioId: 'u8_s_weidao', promptSuffix: ' 。', tokens: ['我', '还', '没', '吃', '过'], answer: ['我', '还', '没', '吃', '过'], explain: '我还没吃过。(Wǒ hái méi chīguo.)' }
  ],
  gameTitle: '음식 축구 놀이! 중식 주문·맛 퀴즈',
  gameQuestions: [
    { num: 1, q: '‘맵다’를 뜻하는 맛 표현은?', audioId: 'u8_la', options: [{ label: '辣 (là)' }, { label: '甜 (tián)' }], answer: 0 },
    { num: 2, q: '‘배달 (음식)’을 뜻하는 중국어는?', audioId: 'u8_waimai', options: [{ label: '外卖 (wàimài)' }, { label: '吸管 (xīguǎn)' }], answer: 0 },
    { num: 3, q: '‘~한 적이 있다’ 경험을 나타내는 조사는?', audioId: 'u8_guo', options: [{ label: '过 (guo)' }, { label: '吧 (ba)' }], answer: 0 },
    { num: 4, q: '‘또는, 아니면’ 선택 의문문에 쓰는 접속사는?', audioId: 'u8_haishi', options: [{ label: '还是 (háishi)' }, { label: '不过 (búguò)' }], answer: 0 },
    { num: 5, q: '‘볶음밥’을 뜻하는 중국어는?', audioId: 'u8_chaofan', options: [{ label: '炒饭 (chǎofàn)' }, { label: '炸酱面 (zhájiàngmiàn)' }], answer: 0 },
    { num: 6, q: '‘시다’를 뜻하는 맛 표현은?', audioId: 'u8_suan', options: [{ label: '酸 (suān)' }, { label: '辣 (là)' }], answer: 0 }
  ],
  assessQuestions: [
    { type: 'mcq', kicker: '확인하기 3-❶ · 교과서 127쪽', title: 'A: 味道怎么样?  B: 有点儿 ( ___ )，不过很好吃。', audioId: 'u8_s_henhaochi', options: [{ cn: '辣', py: 'là (맵다)' }, { cn: '好听', py: 'hǎotīng (듣기 좋다)' }], answer: 0, explain: '마라탕 맛은 有点儿辣，不过很好吃(좀 맵지만 아주 맛있어)입니다.' },
    { type: 'mcq', kicker: '확인하기 종합', title: '‘가져갈게요, 빨대는 필요 없어요.’에서 ‘빨대’는?', audioId: 'u8_xiguan', options: [{ cn: '吸管', py: 'xīguǎn' }, { cn: '油条', py: 'yóutiáo' }], answer: 0, explain: '吸管(xīguǎn)이 빨대입니다.' },
    { type: 'mcq', kicker: '확인하기 종합', title: '‘여기서 먹을래, 아니면 가져갈래?’에 들어갈 접속사는?', audioId: 'u8_haishi', options: [{ cn: '还是', py: 'háishi' }, { cn: '和', py: 'hé' }], answer: 0, explain: '선택 의문문에는 还是(háishi)를 씁니다.' }
  ],
  culture: {
    title: '중국에 가면 뭐부터 먹을까?',
    bannerImg: 'assets/images/u8_culture.png',
    cards: [
      { title: '인기 길거리 간식 4선', img: 'assets/images/u8_culture.png', body: '양꼬치(羊肉串), 새콤달콤 량피(凉皮), 중국식 크레페 젠빙(煎饼), 과일 설탕 꼬치 탕후루(糖葫芦)가 유명합니다.' },
      { title: '남방 쌀밥 vs 북방 밀가루', img: 'assets/images/u8_culture.png', body: '남방은 쌀밥, 북방은 면·만두 등 밀가루 음식을 주식으로 먹으며 찬물보다 따뜻한 차를 주로 마십니다.' },
      { title: '중국 4대 요리 (광둥·산둥·쓰촨·화이양)', img: 'assets/images/u8_culture.png', body: '광활한 영토와 기후 덕분에 지역별 특색 있는 4대 요리 문화가 발달했습니다.' }
    ],
    quizzes: [
      { q: '문화 퀴즈 ➊ 탕후루(糖葫芦)는 양고기를 꼬챙이에 꿰어 구워 먹는 음식이다.', answer: false, explain: '양고기 꼬치는 양꼬치(羊肉串)이고, 탕후루는 과일에 설탕물을 입힌 간식입니다! (정답: X)' },
      { q: '문화 퀴즈 ➋ 남방은 쌀, 북방은 밀가루 음식을 주식으로 먹는다.', answer: true, explain: '남미북면(南米北面) 식습관으로 남방은 쌀, 북방은 밀가루를 주로 먹습니다! (정답: O)' }
    ]
  },
  workbook: {
    chars: [
      { id: 'u8_wb1', cn: '来', py: 'lái', kr: '(주문/동작) 하다', audioId: 'u8_lai', strokeImg: 'assets/images/stroke_u8_1.png', strokes: '7획', appendix: true, tip: '가로 → 점 → 삐침 → 긴 가로 → 세로 → 삐침 → 파임!' },
      { id: 'u8_wb2', cn: '还是', py: 'háishi', kr: '또는, 아니면', audioId: 'u8_haishi', strokeImg: 'assets/images/stroke_u8_2.png', strokes: '7+9획', appendix: true, tip: '还는 不(4획)을 먼저 쓰고 책받침(辶)으로 감싸요.' },
      { id: 'u8_wb3', cn: '带', py: 'dài', kr: '지니다, 가져가다', audioId: 'u8_dai', strokeImg: 'assets/images/stroke_u8_3.png', strokes: '9획', appendix: true, tip: '위 卅 모양 → 冖 → 巾 순서로 위에서 아래로 써요.' },
      { id: 'u8_wb4', cn: '外卖', py: 'wàimài', kr: '배달', audioId: 'u8_waimai', strokeImg: 'assets/images/stroke_u8_4.png', strokes: '5+8획', appendix: true, tip: '外(夕+卜) + 卖(十+买) 순서로 써요.' },
      { id: 'u8_wb5', cn: '过', py: 'guo', kr: '~한 적이 있다', audioId: 'u8_guo', strokeImg: 'assets/images/stroke_u8_5.png', strokes: '6획', appendix: true, tip: '마디 촌(寸) 3획을 먼저 쓰고 辶을 마지막에 써요.' },
      { id: 'u8_wb6', cn: '味道', py: 'wèidao', kr: '맛', audioId: 'u8_weidao', strokeImg: 'assets/images/stroke_u8_6.png', strokes: '8+12획', appendix: true, tip: '味(口+未) + 道(首+辶) 순서로 써요.' },
      { id: 'u8_wb7', cn: '辣', py: 'là', kr: '맵다', audioId: 'u8_la', strokeImg: 'assets/images/stroke_u8_7.png', strokes: '14획', appendix: true, tip: '왼쪽 매울 신(辛) + 오른쪽 束 순서로 써요.' },
      { id: 'u8_wb8', cn: '和', py: 'hé', kr: '~와(과)', audioId: 'u8_he', strokes: '8획', appendix: false, tip: '벼 화(禾) + 입 구(口) 8획이에요.' },
      { id: 'u8_wb9', cn: '杯', py: 'bēi', kr: '잔 [단위]', audioId: 'u8_bei', strokes: '8획', appendix: false, tip: '나무 목(木) + 不 조합이에요.' },
      { id: 'u8_wb10', cn: '在', py: 'zài', kr: '~에서', audioId: 'u8_zai', strokes: '6획', appendix: false, tip: '가로 → 삐침 → 세로 후 안에 土를 써요.' },
      { id: 'u8_wb11', cn: '这儿', py: 'zhèr', kr: '여기', audioId: 'u8_zher', strokes: '7+2획', appendix: false, tip: '这 + 儿(삐침→세로꺾기갈고리) 조합이에요.' },
      { id: 'u8_wb12', cn: '快', py: 'kuài', kr: '빨리', audioId: 'u8_kuai', strokes: '7획', appendix: false, tip: '심방변(忄) + 夬(4획) 순서예요.' },
      { id: 'u8_wb13', cn: '甜', py: 'tián', kr: '달다', audioId: 'u8_tian', strokes: '11획', appendix: false, tip: '혀 설(舌) + 달 감(甘)으로 ‘달다’예요!' },
      { id: 'u8_wb14', cn: '炒饭', py: 'chǎofàn', kr: '볶음밥', audioId: 'u8_chaofan', strokes: '8+7획', appendix: false, tip: '炒(火+少) + 饭(饣+反) 순서로 써요.' },
      { id: 'u8_wb15', cn: '豆浆', py: 'dòujiāng', kr: '더우장 (콩국)', audioId: 'u8_doujiang', strokes: '7+9획', appendix: false, tip: '豆(7획) + 浆(위 丬+夕 아래 水) 조합이에요.' }
    ],
    sentences: [
      { id: 'u8_ws1', cn: '您要点什么?', py: 'Nín yào diǎn shénme?', kr: '무엇을 주문하시겠어요?' },
      { id: 'u8_ws2', cn: '来两个油条和一杯豆浆。', py: 'Lái liǎng ge yóutiáo hé yì bēi dòujiāng.', kr: '유탸오 두 개와 더우장 한 잔 주세요.' },
      { id: 'u8_ws3', cn: '在这儿吃还是带走?', py: 'Zài zhèr chī háishi dàizǒu?', kr: '여기서 드실 건가요, 가져가실 건가요?' },
      { id: 'u8_ws4', cn: '你吃过麻辣烫吗?', py: 'Nǐ chīguo málàtàng ma?', kr: '마라탕 먹어 본 적 있어?' },
      { id: 'u8_ws5', cn: '有点儿辣，不过很好吃。', py: 'Yǒudiǎnr là, búguò hěn hǎochī.', kr: '좀 맵지만 정말 맛있어.' },
      { id: 'u8_ws6', cn: '我去过中国。', py: 'Wǒ qùguo Zhōngguó.', kr: '나는 중국에 가 본 적이 있어.' }
    ]
  }
};
