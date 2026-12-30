/* ============================================================
   Chunjae High School Chinese — Units 2, 3, 4 Complete Data
   (Dialogues, Grammar, Speaking, Games, Assessment, Culture,
    15-Word Writing Workbooks with Appendix 137~139 Stroke Guides)
   ============================================================ */

window.UNITS_EXT = window.UNITS_EXT || {};

/* ==================== UNIT 2: 你叫什么名字? ==================== */
window.UNITS_EXT[2] = {
  themeClass: 'unit-2',
  pages: '교과서 40~51쪽',
  heroAudioId: 'u2_s_jiao',
  corePhrase: { label: '제2과 핵심 표현 한마디 (교과서 40쪽)', prompt: '자신의 이름을 중국어로 써 보세요.', sampleCn: '我叫韩夏天。', samplePy: 'Wǒ jiào Hán Xiàtiān.' },
  campusCards: [
    { img: 'assets/images/u2_read1_a.png', title: '교과서 42쪽 · 국적 묻고 답하기', sub: '你是哪国人? / 我是韩国人。', audioId: 'u2_s_hanguoren', btnLabel: '🔊 듣기' },
    { img: 'assets/images/u2_read2_b.png', title: '교과서 44쪽 · 이름 묻고 인사하기', sub: '你叫什么名字? / 认识你很高兴。', audioId: 'u2_s_gaoxing', btnLabel: '🔊 듣기' }
  ],
  words: [
    { id: 'u2_shi', cn: '是', py: 'shì', kr: '~이다, 그렇다', tag: '읽어 보기 1' },
    { id: 'u2_na', cn: '哪', py: 'nǎ', kr: '어느', tag: '읽어 보기 1' },
    { id: 'u2_guo', cn: '国', py: 'guó', kr: '나라', tag: '읽어 보기 1' },
    { id: 'u2_ren', cn: '人', py: 'rén', kr: '사람', tag: '읽어 보기 1' },
    { id: 'u2_hanguo', cn: '韩国', py: 'Hánguó', kr: '한국', tag: '읽어 보기 1' },
    { id: 'u2_ye', cn: '也', py: 'yě', kr: '~도, 또한', tag: '읽어 보기 1' },
    { id: 'u2_zhongguo', cn: '中国', py: 'Zhōngguó', kr: '중국', tag: '읽어 보기 1' },
    { id: 'u2_meiguo', cn: '美国', py: 'Měiguó', kr: '미국', tag: '이해하기 1' },
    { id: 'u2_xuesheng', cn: '学生', py: 'xuésheng', kr: '학생', tag: '이해하기 1' },
    { id: 'u2_jiao', cn: '叫', py: 'jiào', kr: '(~라고) 부르다', tag: '읽어 보기 2' },
    { id: 'u2_shenme', cn: '什么', py: 'shénme', kr: '무엇, 무슨', tag: '읽어 보기 2' },
    { id: 'u2_mingzi', cn: '名字', py: 'míngzi', kr: '이름', tag: '읽어 보기 2' },
    { id: 'u2_ne', cn: '呢', py: 'ne', kr: '~는요? [의문]', tag: '읽어 보기 2' },
    { id: 'u2_renshi', cn: '认识', py: 'rènshi', kr: '알다', tag: '읽어 보기 2' },
    { id: 'u2_hen', cn: '很', py: 'hěn', kr: '아주, 매우', tag: '읽어 보기 2' },
    { id: 'u2_gaoxing', cn: '高兴', py: 'gāoxìng', kr: '기쁘다', tag: '읽어 보기 2' },
    { id: 'u2_zhe', cn: '这', py: 'zhè', kr: '이, 이것', tag: '이해하기 2' },
    { id: 'u2_shouji', cn: '手机', py: 'shǒujī', kr: '휴대 전화', tag: '이해하기 2' },
    { id: 'u2_riben', cn: '日本', py: 'Rìběn', kr: '일본', tag: '말해 보기' },
    { id: 'u2_yingguo', cn: '英国', py: 'Yīngguó', kr: '영국', tag: '말해 보기' },
    { id: 'u2_mang', cn: '忙', py: 'máng', kr: '바쁘다', tag: '말해 보기' },
    { id: 'u2_xingfu', cn: '幸福', py: 'xìngfú', kr: '행복하다', tag: '이해하기 2' }
  ],
  dialogues: [
    {
      id: 'u2_d1_1',
      title: '읽어 보기 ➊-1 · 국적 묻기',
      desc: '장하오가 한여름에게 어느 나라 사람인지 묻습니다.',
      img: 'assets/images/u2_read1_a.png',
      tip: '哪(nǎ, 어느)를 써서 “你是哪国人?”으로 국적을 묻고, 나라 이름 첫 글자는 대문자로 씁니다.',
      lines: [
        { speaker: '장하오', gender: 'm', side: 'left', cn: '你是哪国人?', py: 'Nǐ shì nǎ guó rén?', kr: '너는 어느 나라 사람이니?', audioId: 'u2_s_naguoren' },
        { speaker: '한여름', gender: 'f', side: 'right', cn: '我是韩国人。', py: 'Wǒ shì Hánguórén.', kr: '나는 한국인이야.', audioId: 'u2_s_hanguoren' }
      ],
      quiz: {
        q: '‘나는 한국인이다.’를 뜻하는 중국어 표현은?',
        options: ['Wǒ shì Hánguórén.', 'Wǒ shì Zhōngguórén.', 'Nǐ shì nǎ guó rén?', 'Wǒ hěn gāoxìng.'],
        answer: 0,
        explain: '我是韩国人。(Wǒ shì Hánguórén.)은 ‘나는 한국인이다’라는 뜻입니다.'
      }
    },
    {
      id: 'u2_d1_2',
      title: '읽어 보기 ➊-2 · 부정의 답하기',
      desc: '장하오가 왕리나에게도 한국인인지 묻습니다.',
      img: 'assets/images/u2_read1_b.png',
      tip: '是(shì, 4성) 앞에 不가 오면 不는 2성(bú)으로 변해 不是(bú shì)로 발음합니다.',
      lines: [
        { speaker: '장하오', gender: 'm', side: 'left', cn: '你也是韩国人吗?', py: 'Nǐ yě shì Hánguórén ma?', kr: '너도 한국인이니?', audioId: 'u2_s_yeshihanguoren' },
        { speaker: '왕리나', gender: 'f', side: 'right', cn: '不是，我是中国人。', py: 'Bú shì, wǒ shì Zhōngguórén.', kr: '아니, 나는 중국인이야.', audioId: 'u2_s_zhongguoren' }
      ],
      quiz: {
        q: '교과서 확인 문제: 왕리나의 국적은 어느 나라인가요?',
        options: ['Hánguó (한국)', 'Zhōngguó (중국)'],
        answer: 1,
        explain: '왕리나는 “不是，我是中国人。(아니, 나는 중국인이야.)”라고 답했습니다.'
      }
    },
    {
      id: 'u2_d2_1',
      title: '읽어 보기 ➋ · 서로 이름 묻고 인사하기',
      desc: '왕리나와 김동해가 매점에서 만나 서로의 이름을 묻습니다.',
      img: 'assets/images/u2_read2_a.png',
      tip: '‘你呢(nǐ ne)?’는 앞에서 말한 질문을 생략하고 “너는?” 하고 되물을 때 사용해요.',
      lines: [
        { speaker: '왕리나', gender: 'f', side: 'left', cn: '你叫什么名字?', py: 'Nǐ jiào shénme míngzi?', kr: '네 이름은 뭐니?', audioId: 'u2_s_jiao' },
        { speaker: '김동해', gender: 'm', side: 'right', cn: '我叫金东海，你呢?', py: 'Wǒ jiào Jīn Dōnghǎi, nǐ ne?', kr: '나는 김동해라고 해, 너는?', audioId: 'u2_s_jindonghai' },
        { speaker: '왕리나', gender: 'f', side: 'left', cn: '我叫王丽娜。认识你很高兴。', py: 'Wǒ jiào Wáng Lìnà. Rènshi nǐ hěn gāoxìng.', kr: '나는 왕리나라고 해. 만나서 반가워.', audioId: 'u2_s_gaoxing' },
        { speaker: '김동해', gender: 'm', side: 'right', cn: '我也很高兴。', py: 'Wǒ yě hěn gāoxìng.', kr: '나도 반가워.', audioId: 'u2_s_yegaoxing' }
      ],
      quiz: {
        q: '“만나서 반가워요.”에 해당하는 표현은?',
        options: ['Nǐ jiào shénme míngzi?', 'Rènshi nǐ hěn gāoxìng.', 'Wǒ shì xuésheng.', 'Zhè shì shǒujī.'],
        answer: 1,
        explain: '认识你很高兴。(Rènshi nǐ hěn gāoxìng.)은 “만나서 반가워요”입니다.'
      }
    }
  ],
  grammarCards: [
    {
      kicker: '이해하기 ➊ · 어법 1 & 2',
      title: '의문사 哪(nǎ)와 동사 是(shì) / 不是(bú shì)',
      img: 'assets/images/u2_read1_a.png',
      tip: '평서문 끝에 吗(ma)를 붙이면 의문문이 돼요! (你是学生吗?) 나라 이름 첫 글자는 대문자로 씁니다.',
      examples: [
        { label: '哪 (어느)', cn: '你是哪国人?', py: 'Nǐ shì nǎ guó rén?', kr: '어느 나라 사람입니까?', audioId: 'u2_s_naguoren' },
        { label: '是 (~이다)', cn: '我是学生。', py: 'Wǒ shì xuésheng.', kr: '저는 학생입니다.', audioId: 'u2_s_xuesheng' },
        { label: '不是 (~가 아니다)', cn: '我不是学生。', py: 'Wǒ bú shì xuésheng.', kr: '저는 학생이 아닙니다.', audioId: 'u2_s_bushixuesheng' },
        { label: '吗 의문문', cn: '你是学生吗?', py: 'Nǐ shì xuésheng ma?', kr: '당신은 학생입니까?', audioId: 'u2_s_xueshengma' }
      ]
    },
    {
      kicker: '이해하기 ➋ · 어법 1 & 2',
      title: '의문사 什么(shénme)와 부사 很(hěn)',
      img: 'assets/images/u2_read2_b.png',
      tip: '‘很(hěn)’은 형용사 앞에 습관적으로 쓰이며 ‘매우’로 굳이 해석하지 않아도 됩니다. 성명은 성과 이름을 띄어 쓰고 각각 대문자로 시작해요!',
      examples: [
        { label: '什么 (무엇)', cn: '这是什么?', py: 'Zhè shì shénme?', kr: '이것은 무엇이니?', audioId: 'u2_s_zheshishenme' },
        { label: '대답', cn: '这是手机。', py: 'Zhè shì shǒujī.', kr: '이것은 휴대 전화야.', audioId: 'u2_s_shouji' },
        { label: '很 + 형용사', cn: '我很幸福。', py: 'Wǒ hěn xìngfú.', kr: '나는 행복하다.', audioId: 'u2_s_xingfu' },
        { label: '很 + 형용사', cn: '我很忙。', py: 'Wǒ hěn máng.', kr: '나는 바쁘다.', audioId: 'u2_s_mang' }
      ]
    }
  ],
  grammarQuiz: [
    {
      kicker: '이해하기 ➊ · 어법 체크',
      title: '“당신은 어느 나라 사람입니까?”의 빈칸에 알맞은 의문사는?  Nǐ shì ( ___ ) guó rén?',
      audioId: 'u2_s_naguoren',
      options: [{ cn: '哪', py: 'nǎ' }, { cn: '什么', py: 'shénme' }, { cn: '吗', py: 'ma' }, { cn: '呢', py: 'ne' }],
      answer: 0,
      explain: '국적을 물을 때는 ‘어느’를 뜻하는 哪(nǎ)를 써서 你是哪国人?이라고 합니다.'
    },
    {
      kicker: '이해하기 ➋ · 어법 체크',
      title: '“이것은 무엇입니까?”를 중국어로 바르게 표현한 것은?',
      audioId: 'u2_s_zheshishenme',
      options: [{ cn: '这是什么?', py: 'Zhè shì shénme?' }, { cn: '这是哪?', py: 'Zhè shì nǎ?' }, { cn: '你叫什么?', py: 'Nǐ jiào shénme?' }, { cn: '我很高兴。', py: 'Wǒ hěn gāoxìng.' }],
      answer: 0,
      explain: '这(이것) + 是(~이다) + 什么(무엇) → 这是什么?'
    }
  ],
  speakingItems: [
    { id: 'u2_sp1', cn: '你是哪国人?', py: 'Nǐ shì nǎ guó rén?', kr: '어느 나라 사람이니?', audioId: 'u2_s_naguoren', img: 'assets/images/u2_read1_a.png', hint: '말해 보기 1 · 국적 묻기', accept: ['你是哪国人'] },
    { id: 'u2_sp2', cn: '我是韩国人。', py: 'Wǒ shì Hánguórén.', kr: '나는 한국인이다.', audioId: 'u2_s_hanguoren', img: 'assets/images/u2_read1_a.png', hint: '말해 보기 1 · 국적 답하기', accept: ['我是韩国人'] },
    { id: 'u2_sp3', cn: '我是中国人。', py: 'Wǒ shì Zhōngguórén.', kr: '나는 중국인이다.', audioId: 'u2_s_zhongguoren', img: 'assets/images/u2_read1_b.png', hint: '국적 교체 연습', accept: ['我是中国人'] },
    { id: 'u2_sp4', cn: '你叫什么名字?', py: 'Nǐ jiào shénme míngzi?', kr: '네 이름은 뭐니?', audioId: 'u2_s_jiao', img: 'assets/images/u2_read2_a.png', hint: '이름 묻기 핵심 표현', accept: ['你叫什么名字'] },
    { id: 'u2_sp5', cn: '认识你很高兴。', py: 'Rènshi nǐ hěn gāoxìng.', kr: '만나서 반가워.', audioId: 'u2_s_gaoxing', img: 'assets/images/u2_read2_b.png', hint: '첫 만남 인사 표현', accept: ['认识你很高兴'] },
    { id: 'u2_sp6', cn: '我很幸福。', py: 'Wǒ hěn xìngfú.', kr: '나는 행복하다.', audioId: 'u2_s_xingfu', img: 'assets/images/u2_read2_b.png', hint: '말해 보기 2 · 감정 말하기', accept: ['我很幸福'] }
  ],
  builders: [
    { kicker: '써 보기 · 교과서 47쪽', title: '“네 이름은 뭐니?”를 완성하도록 단어를 배열하세요.', audioId: 'u2_s_jiao', promptSuffix: ' ?', tokens: ['Nǐ', 'jiào', 'shénme', 'míngzi', 'shì'], answer: ['Nǐ', 'jiào', 'shénme', 'míngzi'], explain: 'Nǐ jiào shénme míngzi? (네 이름은 뭐니?)' },
    { kicker: '써 보기 · 문장 조립', title: '“나는 한국인이다.”를 완성하도록 단어를 배열하세요.', audioId: 'u2_s_hanguoren', promptSuffix: ' .', tokens: ['Wǒ', 'shì', 'Hánguórén', 'jiào', 'nǎ'], answer: ['Wǒ', 'shì', 'Hánguórén'], explain: 'Wǒ shì Hánguórén. (나는 한국인이다.)' }
  ],
  gameTitle: '나를 소개합니다! 자기소개 퀴즈 챌린지',
  gameQuestions: [
    { num: 1, q: '‘한국’을 뜻하는 중국어는?', options: [{ label: '韩国 (Hánguó)' }, { label: '中国 (Zhōngguó)' }], answer: 0 },
    { num: 2, q: '‘不是’의 올바른 발음은?', audioId: 'u2_s_zhongguoren', options: [{ label: 'bù shì' }, { label: 'bú shì' }], answer: 1 },
    { num: 3, q: '‘이름’을 뜻하는 단어는?', audioId: 'u2_mingzi', options: [{ label: '名字 (míngzi)' }, { label: '学生 (xuésheng)' }], answer: 0 },
    { num: 4, q: '상대방에게 “너는?” 하고 되물을 때 쓰는 말은?', options: [{ label: '你吗? (Nǐ ma?)' }, { label: '你呢? (Nǐ ne?)' }], answer: 1 },
    { num: 5, q: '‘휴대 전화’를 뜻하는 중국어는?', audioId: 'u2_shouji', options: [{ label: '手机 (shǒujī)' }, { label: '韩国 (Hánguó)' }], answer: 0 },
    { num: 6, q: '‘만나서 반가워’에 들어갈 형용사 ‘기쁘다’는?', audioId: 'u2_gaoxing', options: [{ label: '高兴 (gāoxìng)' }, { label: '忙 (máng)' }], answer: 0 }
  ],
  assessQuestions: [
    { type: 'mcq', kicker: '확인하기 1 · 교과서 49쪽', title: '알맞은 단어를 고르세요: Nǐ shì ( ___ ) guó rén?', audioId: 'u2_s_naguoren', options: [{ py: 'nǎ' }, { py: 'shénme' }], answer: 0, explain: '어느 나라 사람인지 물을 때는 nǎ를 씁니다.' },
    { type: 'mcq', kicker: '확인하기 2 · 교과서 49쪽', title: '알맞은 단어를 고르세요: Wǒ ( ___ ) Hánguórén.', audioId: 'u2_s_hanguoren', options: [{ py: 'jiào' }, { py: 'shì' }], answer: 1, explain: '국적 앞에는 동사 shì(~이다)를 씁니다.' },
    { type: 'mcq', kicker: '확인하기 3 · 교과서 49쪽', title: '알맞은 어기조사를 고르세요: Tā yě shì Hánguórén ( ___ )?', audioId: 'u2_s_yeshihanguoren', options: [{ py: 'ma' }, { py: 'ne' }], answer: 0, explain: '“~입니까?” 일반 의문문은 끝에 ma를 붙입니다.' }
  ],
  culture: {
    title: '중국어로 블루투스는 뭘까? 뭘까?',
    bannerImg: 'assets/images/u2_culture.png',
    cards: [
      { title: '발음을 나타낸 외래어', img: 'assets/images/u2_culture.png', body: '沙发(shāfā 소파), 咖啡(kāfēi 커피), 巧克力(qiǎokèlì 초콜릿)처럼 원어의 발음을 한자로 옮긴 경우입니다.' },
      { title: '발음 + 뜻을 함께 살린 외래어', img: 'assets/images/u2_culture.png', body: '冰淇淋(bīngqílín 아이스크림: 冰 뜻 + 淇淋 발음), 可乐(kělè 콜라: 즐길 만하다)처럼 의미까지 살립니다.' },
      { title: '뜻을 번역한 외래어', img: 'assets/images/u2_culture.png', body: '热狗(règǒu 핫도그 = hot+dog), 蓝牙(lányá 블루투스 = blue+tooth), 世界杯(shìjièbēi 월드컵)처럼 직역합니다.' }
    ],
    quizzes: [
      { q: '문화 퀴즈 ➊ 冰淇淋(bīngqílín)은 아이스크림의 발음만을 나타낸 경우이다.', answer: false, explain: '冰(얼음, 뜻) + 淇淋(발음)으로 뜻과 발음을 각각 나타낸 경우입니다! (정답: X)' },
      { q: '문화 퀴즈 ➋ 중국어로 핫도그는 热狗(règǒu)라고 한다.', answer: true, explain: '热(뜨겁다) + 狗(개)로 핫도그의 뜻을 살려 옮겼습니다! (정답: O)' }
    ]
  },
  workbook: {
    chars: [
      { id: 'u2_wb1', cn: '是', py: 'shì', kr: '~이다, 그렇다', audioId: 'u2_shi', strokeImg: 'assets/images/stroke_u2_1.png', strokes: '9획', appendix: true, tip: '위 日(4획) 아래 긴 가로획 후 疋 모양을 균형 있게 써요.' },
      { id: 'u2_wb2', cn: '哪', py: 'nǎ', kr: '어느', audioId: 'u2_na', strokeImg: 'assets/images/stroke_u2_2.png', strokes: '9획', appendix: true, tip: '口 + 那 순서로 왼쪽에서 오른쪽으로 써요.' },
      { id: 'u2_wb3', cn: '韩国', py: 'Hánguó', kr: '한국', audioId: 'u2_hanguo', strokeImg: 'assets/images/stroke_u2_3.png', strokes: '12+8획', appendix: true, tip: '国은 큰 네모(囗) 안의 玉을 먼저 채우고 맨 아래 가로획으로 닫아요.' },
      { id: 'u2_wb4', cn: '叫', py: 'jiào', kr: '(~라고) 부르다', audioId: 'u2_jiao', strokeImg: 'assets/images/stroke_u2_4.png', strokes: '5획', appendix: true, tip: '입구(口) + 丩(세로꺾기 → 긴 세로획) 5획으로 간단해요.' },
      { id: 'u2_wb5', cn: '什么', py: 'shénme', kr: '무엇, 무슨', audioId: 'u2_shenme', strokeImg: 'assets/images/stroke_u2_5.png', strokes: '4+3획', appendix: true, tip: '什(亻+十)과 么(삐침→꺾기→점)를 깔끔하게 써요.' },
      { id: 'u2_wb6', cn: '名字', py: 'míngzi', kr: '이름', audioId: 'u2_mingzi', strokeImg: 'assets/images/stroke_u2_6.png', strokes: '6+6획', appendix: true, tip: '名은 夕 아래 口, 字는 宀 아래 子를 써요.' },
      { id: 'u2_wb7', cn: '很', py: 'hěn', kr: '아주, 매우', audioId: 'u2_hen', strokeImg: 'assets/images/stroke_u2_7.png', strokes: '9획', appendix: true, tip: '두인변(彳) 먼저 쓰고 오른쪽 艮을 써요.' },
      { id: 'u2_wb8', cn: '中国', py: 'Zhōngguó', kr: '중국', audioId: 'u2_zhongguo', strokes: '4+8획', appendix: false, tip: '中은 口를 먼저 쓰고 마지막에 가운데 세로획을 관통해요.' },
      { id: 'u2_wb9', cn: '也', py: 'yě', kr: '~도, 또한', audioId: 'u2_ye', strokes: '3획', appendix: false, tip: '가로꺾기갈고리 → 세로 → 세로구부려갈고리 3획이에요.' },
      { id: 'u2_wb10', cn: '学生', py: 'xuésheng', kr: '학생', audioId: 'u2_xuesheng', strokes: '8+5획', appendix: false, tip: '学은 위 세 점과 冖 아래 子를 써요.' },
      { id: 'u2_wb11', cn: '认识', py: 'rènshi', kr: '알다', audioId: 'u2_renshi', strokes: '4+7획', appendix: false, tip: '두 글자 모두 말씀언변(讠)으로 시작해요.' },
      { id: 'u2_wb12', cn: '高兴', py: 'gāoxìng', kr: '기쁘다', audioId: 'u2_gaoxing', strokes: '10+6획', appendix: false, tip: '兴은 위 세 점 아래 가로획과 양쪽 점 두 개예요.' },
      { id: 'u2_wb13', cn: '这', py: 'zhè', kr: '이, 이것', audioId: 'u2_zhe', strokes: '7획', appendix: false, tip: '안쪽 文(4획)을 먼저 쓰고 책받침(辶)을 마지막에 감싸요.' },
      { id: 'u2_wb14', cn: '手机', py: 'shǒujī', kr: '휴대 전화', audioId: 'u2_shouji', strokes: '4+6획', appendix: false, tip: '手(4획) + 机(木+几) 순서로 써요.' },
      { id: 'u2_wb15', cn: '幸福', py: 'xìngfú', kr: '행복하다', audioId: 'u2_xingfu', strokes: '8+13획', appendix: false, tip: '福은 보일시변(礻) + 一 + 口 + 田 순서로 써요.' }
    ],
    sentences: [
      { id: 'u2_ws1', cn: '你是哪国人?', py: 'Nǐ shì nǎ guó rén?', kr: '너는 어느 나라 사람이니?' },
      { id: 'u2_ws2', cn: '我是韩国人。', py: 'Wǒ shì Hánguórén.', kr: '나는 한국인이야.' },
      { id: 'u2_ws3', cn: '不是，我是中国人。', py: 'Bú shì, wǒ shì Zhōngguórén.', kr: '아니, 나는 중국인이야.' },
      { id: 'u2_ws4', cn: '你叫什么名字?', py: 'Nǐ jiào shénme míngzi?', kr: '네 이름은 뭐니?' },
      { id: 'u2_ws5', cn: '认识你很高兴。', py: 'Rènshi nǐ hěn gāoxìng.', kr: '만나서 반가워.' },
      { id: 'u2_ws6', cn: '我也很高兴。', py: 'Wǒ yě hěn gāoxìng.', kr: '나도 반가워.' }
    ]
  }
};

/* ==================== UNIT 3: 这是谁? ==================== */
window.UNITS_EXT[3] = {
  themeClass: 'unit-3',
  pages: '교과서 54~65쪽',
  heroAudioId: 'u3_s_shei',
  corePhrase: { label: '제3과 핵심 표현 한마디 (교과서 54쪽)', prompt: '자신의 나이를 중국어로 써 보세요.', sampleCn: '我今年十七岁。', samplePy: 'Wǒ jīnnián shíqī suì.' },
  campusCards: [
    { img: 'assets/images/u3_read1_a.png', title: '교과서 56쪽 · 가족 소개와 나이', sub: '这是谁? / 这是我姐姐。二十岁。', audioId: 'u3_s_jiejie', btnLabel: '🔊 듣기' },
    { img: 'assets/images/u3_read2_b.png', title: '교과서 58쪽 · 남동생과 학년 소개', sub: '我有一个弟弟。他今年八岁。', audioId: 'u3_s_didi', btnLabel: '🔊 듣기' }
  ],
  words: [
    { id: 'u3_shei', cn: '谁', py: 'shéi', kr: '누구', tag: '읽어 보기 1' },
    { id: 'u3_jiejie', cn: '姐姐', py: 'jiějie', kr: '누나, 언니', tag: '읽어 보기 1' },
    { id: 'u3_jinnian', cn: '今年', py: 'jīnnián', kr: '올해', tag: '읽어 보기 1' },
    { id: 'u3_duo', cn: '多', py: 'duō', kr: '얼마나', tag: '읽어 보기 1' },
    { id: 'u3_da', cn: '大', py: 'dà', kr: '(나이가) 많다', tag: '읽어 보기 1' },
    { id: 'u3_sui', cn: '岁', py: 'suì', kr: '살, 세', tag: '읽어 보기 1' },
    { id: 'u3_gege', cn: '哥哥', py: 'gēge', kr: '형, 오빠', tag: '이해하기 1' },
    { id: 'u3_na', cn: '那', py: 'nà', kr: '저, 저것', tag: '이해하기 1' },
    { id: 'u3_meimei', cn: '妹妹', py: 'mèimei', kr: '여동생', tag: '이해하기 1' },
    { id: 'u3_didi', cn: '弟弟', py: 'dìdi', kr: '남동생', tag: '이해하기 1' },
    { id: 'u3_ji', cn: '几', py: 'jǐ', kr: '몇', tag: '이해하기 1' },
    { id: 'u3_nianji2', cn: '年纪', py: 'niánjì', kr: '나이, 연세', tag: '이해하기 1' },
    { id: 'u3_you', cn: '有', py: 'yǒu', kr: '있다', tag: '읽어 보기 2' },
    { id: 'u3_ge', cn: '个', py: 'gè', kr: '명, 개 [단위]', tag: '읽어 보기 2' },
    { id: 'u3_shang', cn: '上', py: 'shàng', kr: '~에 다니다', tag: '읽어 보기 2' },
    { id: 'u3_xiaoxue', cn: '小学', py: 'xiǎoxué', kr: '초등학교', tag: '읽어 보기 2' },
    { id: 'u3_nianji', cn: '年级', py: 'niánjí', kr: '학년', tag: '읽어 보기 2' },
    { id: 'u3_xihuan', cn: '喜欢', py: 'xǐhuan', kr: '좋아하다', tag: '읽어 보기 2' },
    { id: 'u3_de', cn: '的', py: 'de', kr: '~의', tag: '읽어 보기 2' },
    { id: 'u3_zhen', cn: '真', py: 'zhēn', kr: '정말', tag: '읽어 보기 2' },
    { id: 'u3_keai', cn: '可爱', py: 'kě’ài', kr: '귀엽다', tag: '읽어 보기 2' },
    { id: 'u3_meiyou', cn: '没有', py: 'méiyǒu', kr: '없다', tag: '이해하기 2' },
    { id: 'u3_gaozhong', cn: '高中', py: 'gāozhōng', kr: '고등학교', tag: '이해하기 2' },
    { id: 'u3_piaoliang', cn: '漂亮', py: 'piàoliang', kr: '예쁘다', tag: '말해 보기' }
  ],
  dialogues: [
    {
      id: 'u3_d1',
      title: '읽어 보기 ➊ · 사진 속 누나 소개하기',
      desc: '한여름이 장하오에게 태블릿 사진 속 인물이 누구인지 묻습니다.',
      img: 'assets/images/u3_read1_a.png',
      tip: '비슷한 또래에게는 ‘多大(duō dà)?’, 10세 미만 어린아이에게는 ‘几岁(jǐ suì)?’, 웃어른께는 ‘多大年纪(duō dà niánjì)?’로 나이를 묻습니다.',
      lines: [
        { speaker: '한여름', gender: 'f', side: 'left', cn: '这是谁?', py: 'Zhè shì shéi?', kr: '이 사람은 누구야?', audioId: 'u3_s_shei' },
        { speaker: '장하오', gender: 'm', side: 'right', cn: '这是我姐姐。', py: 'Zhè shì wǒ jiějie.', kr: '내 누나야.', audioId: 'u3_s_jiejie' },
        { speaker: '한여름', gender: 'f', side: 'left', cn: '她今年多大?', py: 'Tā jīnnián duō dà?', kr: '올해 몇 살이니?', audioId: 'u3_s_duoda' },
        { speaker: '장하오', gender: 'm', side: 'right', cn: '二十岁。', py: 'Èrshí suì.', kr: '스무 살이야.', audioId: 'u3_s_ershi' }
      ],
      quiz: {
        q: '교과서 확인 문제: 장하오 누나는 올해 몇 살인가요?',
        options: ['八岁 (8살)', '十七岁 (17살)', '二十岁 (20살)', '六十六岁 (66살)'],
        answer: 2,
        explain: '장하오가 “二十岁。(Èrshí suì. 스무 살이야.)”라고 답했습니다.'
      }
    },
    {
      id: 'u3_d2',
      title: '읽어 보기 ➋ · 남동생 소개 영상',
      desc: '왕리나가 한여름에게 남동생을 소개하는 영상을 보여 줍니다.',
      img: 'assets/images/u3_read2_a.png',
      tip: '有(yǒu)의 부정은 不有가 아니라 반드시 没有(méiyǒu)를 씁니다! 가족·친구 등 친밀한 관계에서는 的(de)를 생략할 수 있어요.',
      lines: [
        { speaker: '왕리나', gender: 'f', side: 'left', cn: '我有一个弟弟。', py: 'Wǒ yǒu yí ge dìdi.', kr: '나는 남동생이 한 명 있어.', audioId: 'u3_s_didi' },
        { speaker: '왕리나', gender: 'f', side: 'left', cn: '他今年八岁。他上小学二年级。', py: 'Tā jīnnián bā suì. Tā shàng xiǎoxué èr niánjí.', kr: '올해 여덟 살이고 초등학교 2학년에 다녀.', audioId: 'u3_s_ernianji' },
        { speaker: '왕리나', gender: 'f', side: 'left', cn: '我很喜欢他。', py: 'Wǒ hěn xǐhuan tā.', kr: '나는 동생을 아주 좋아해.', audioId: 'u3_s_xihuan' },
        { speaker: '한여름', gender: 'f', side: 'right', cn: '你的弟弟真可爱!', py: 'Nǐ de dìdi zhēn kě’ài!', kr: '네 남동생 정말 귀엽다!', audioId: 'u3_s_keai' }
      ],
      quiz: {
        q: '교과서 확인 문제: 왕리나의 남동생은 초등학교 몇 학년인가요?',
        options: ['1학년 (一年级)', '2학년 (二年级)', '3학년 (三年级)'],
        answer: 1,
        explain: '他上小学二年级。(초등학교 2학년에 다닌다)라고 소개했습니다.'
      }
    }
  ],
  grammarCards: [
    {
      kicker: '이해하기 ➊ · 어법 1 & 2',
      title: '지시대명사 这(zhè)/那(nà) & 연령대별 나이 묻기',
      img: 'assets/images/u3_read1_b.png',
      tip: '가까우면 这(이것/이 사람), 멀면 那(저것/저 사람)! 나이는 상대 연령대에 따라 几岁 / 多大 / 多大年纪로 구분해요.',
      examples: [
        { label: '这 (가까이)', cn: '这是我哥哥。', py: 'Zhè shì wǒ gēge.', kr: '이 사람은 내 형(오빠)이다.', audioId: 'u3_s_gege' },
        { label: '那 (멀리)', cn: '那是我妹妹。', py: 'Nà shì wǒ mèimei.', kr: '저 애는 내 여동생이다.', audioId: 'u3_s_meimei' },
        { label: '10세 미만', cn: '你弟弟几岁?', py: 'Nǐ dìdi jǐ suì?', kr: '네 남동생은 몇 살이니?', audioId: 'u3_s_jisui' },
        { label: '웃어른', cn: '您多大年纪?', py: 'Nín duō dà niánjì?', kr: '연세가 어떻게 되세요?', audioId: 'u3_s_nianji' }
      ]
    },
    {
      kicker: '이해하기 ➋ · 어법 1 & 2',
      title: '소유 표현 有(yǒu)/没有(méiyǒu) & 관형격 的(de)',
      img: 'assets/images/u3_read2_b.png',
      tip: '중국의 학제: 小学(초등) → 初中(중학교) → 高中(고등학교) → 大学(대학교).',
      examples: [
        { label: '有 (있다)', cn: '我有一个弟弟。', py: 'Wǒ yǒu yí ge dìdi.', kr: '나는 남동생이 한 명 있다.', audioId: 'u3_s_didi' },
        { label: '没有 (없다)', cn: '他没有雨伞。', py: 'Tā méiyǒu yǔsǎn.', kr: '그는 우산이 없다.', audioId: 'u3_s_meiyousan' },
        { label: 'A + 的 + B', cn: '我妹妹上高中一年级。', py: 'Wǒ mèimei shàng gāozhōng yī niánjí.', kr: '내 여동생은 고등학교 1학년에 다닌다.', audioId: 'u3_s_gaozhong' }
      ]
    }
  ],
  grammarQuiz: [
    {
      kicker: '이해하기 ➊ · 나이 묻기 체크',
      title: '할아버지(웃어른)께 연세를 여쭐 때 가장 알맞은 표현은?',
      audioId: 'u3_s_nianji',
      options: [{ cn: '您多大年纪?', py: 'Nín duō dà niánjì?' }, { cn: '你几岁?', py: 'Nǐ jǐ suì?' }, { cn: '这是谁?', py: 'Zhè shì shéi?' }],
      answer: 0,
      explain: '웃어른께는 존칭 您과 함께 您多大年纪?를 사용합니다.'
    },
    {
      kicker: '이해하기 ➋ · 소유 부정 체크',
      title: '“그녀는 모자가 없다.”의 빈칸에 알맞은 말은?  她 ( ___ ) 帽子。',
      audioId: 'u3_meiyou',
      options: [{ cn: '有', py: 'yǒu' }, { cn: '没有', py: 'méiyǒu' }, { cn: '不是', py: 'bú shì' }],
      answer: 1,
      explain: '有(있다)의 부정형은 반드시 没有(méiyǒu)입니다.'
    }
  ],
  speakingItems: [
    { id: 'u3_sp1', cn: '这是谁?', py: 'Zhè shì shéi?', kr: '이 사람은 누구야?', audioId: 'u3_s_shei', img: 'assets/images/u3_read1_a.png', hint: '사람 소개 묻기', accept: ['这是谁'] },
    { id: 'u3_sp2', cn: '这是我姐姐。', py: 'Zhè shì wǒ jiějie.', kr: '내 누나(언니)야.', audioId: 'u3_s_jiejie', img: 'assets/images/u3_read1_b.png', hint: '가족 소개하기', accept: ['这是我姐姐'] },
    { id: 'u3_sp3', cn: '她今年多大?', py: 'Tā jīnnián duō dà?', kr: '그녀는 올해 몇 살이니?', audioId: 'u3_s_duoda', img: 'assets/images/u3_read1_a.png', hint: '또래 나이 묻기', accept: ['她今年多大', '他今年多大'] },
    { id: 'u3_sp4', cn: '您多大年纪?', py: 'Nín duō dà niánjì?', kr: '연세가 어떻게 되세요?', audioId: 'u3_s_nianji', img: 'assets/images/u3_read1_b.png', hint: '말해 보기 1 · 웃어른 연세 묻기', accept: ['您多大年纪'] },
    { id: 'u3_sp5', cn: '你的弟弟真可爱!', py: 'Nǐ de dìdi zhēn kě’ài!', kr: '네 남동생 정말 귀엽다!', audioId: 'u3_s_keai', img: 'assets/images/u3_read2_b.png', hint: '말해 보기 2 · 칭찬하기', accept: ['你的弟弟真可爱'] },
    { id: 'u3_sp6', cn: '我有一个弟弟。', py: 'Wǒ yǒu yí ge dìdi.', kr: '나는 남동생이 한 명 있어.', audioId: 'u3_s_didi', img: 'assets/images/u3_read2_a.png', hint: '가족 구성원 말하기', accept: ['我有一个弟弟'] }
  ],
  builders: [
    { kicker: '확인하기 2-❶ · 교과서 63쪽', title: '“그녀는 올해 몇 살이니?”가 되도록 단어를 배열하세요.', audioId: 'u3_s_duoda', promptSuffix: ' ?', tokens: ['Tā', 'jīnnián', 'duō', 'dà'], answer: ['Tā', 'jīnnián', 'duō', 'dà'], explain: 'Tā jīnnián duō dà? (그녀는 올해 몇 살이니?)' },
    { kicker: '확인하기 2-❷ · 교과서 63쪽', title: '“나는 남동생이 한 명 있어.”를 완성하세요.', audioId: 'u3_s_didi', promptSuffix: ' .', tokens: ['Wǒ', 'yǒu', 'yí ge', 'dìdi'], answer: ['Wǒ', 'yǒu', 'yí ge', 'dìdi'], explain: 'Wǒ yǒu yí ge dìdi.' }
  ],
  gameTitle: '네 컷 가족 소개 퀴즈 챌린지',
  gameQuestions: [
    { num: 1, q: '‘누나, 언니’를 뜻하는 중국어는?', audioId: 'u3_jiejie', options: [{ label: '姐姐 (jiějie)' }, { label: '妹妹 (mèimei)' }], answer: 0 },
    { num: 2, q: '‘고등학교’를 뜻하는 중국어는?', audioId: 'u3_gaozhong', options: [{ label: '初中 (chūzhōng)' }, { label: '高中 (gāozhōng)' }], answer: 1 },
    { num: 3, q: '‘있다’의 부정형 ‘없다’는?', audioId: 'u3_meiyou', options: [{ label: '没有 (méiyǒu)' }, { label: '不有 (bù yǒu)' }], answer: 0 },
    { num: 4, q: '‘정말 귀엽다!’를 뜻하는 말은?', audioId: 'u3_s_keai', options: [{ label: '真可爱! (zhēn kě’ài!)' }, { label: '二十岁 (èrshí suì)' }], answer: 0 },
    { num: 5, q: '멀리 있는 사람이나 사물을 가리킬 때는?', audioId: 'u3_na', options: [{ label: '这 (zhè)' }, { label: '那 (nà)' }], answer: 1 },
    { num: 6, q: '‘누구’를 뜻하는 의문사는?', audioId: 'u3_shei', options: [{ label: '谁 (shéi)' }, { label: '几 (jǐ)' }], answer: 0 }
  ],
  assessQuestions: [
    { type: 'mcq', kicker: '확인하기 1 · 교과서 63쪽', title: '잘 듣고, 알맞은 가족 호칭을 고르세요.', audioId: 'u3_jiejie', options: [{ cn: '姐姐', py: 'jiějie (누나/언니)' }, { cn: '哥哥', py: 'gēge (형/오빠)' }], answer: 0, explain: '姐姐(jiějie)는 누나, 언니입니다.' },
    { type: 'mcq', kicker: '확인하기 3 · 교과서 63쪽', title: 'A: 这 是 ( ___ )?  B: 这是我姐姐。', audioId: 'u3_s_shei', options: [{ cn: '谁', py: 'shéi' }, { cn: '岁', py: 'suì' }], answer: 0, explain: '누구인지 물을 때는 这是谁?(Zhè shì shéi?)입니다.' },
    { type: 'mcq', kicker: '확인하기 종합', title: '‘그녀는 고등학교 1학년에 다닌다.’에서 ‘~에 다니다’는?', audioId: 'u3_shang', options: [{ cn: '上', py: 'shàng' }, { cn: '有', py: 'yǒu' }], answer: 0, explain: '학교·학년에 다닐 때는 동사 上(shàng)을 씁니다.' }
  ],
  culture: {
    title: '중국인은 왜 숫자 8을 좋아할까?',
    bannerImg: 'assets/images/u3_culture.png',
    cards: [
      { title: '부자가 되는 숫자 8 (八 bā)', img: 'assets/images/u3_culture.png', body: '‘돈을 벌다’를 뜻하는 发财(fācái)의 发(fā)와 발음이 비슷해 가장 사랑받는 행운의 숫자입니다.' },
      { title: '순조로운 6(六) & 영원한 9(九)', img: 'assets/images/u3_culture.png', body: '6(liù)은 ‘흐르다(流 liú)’와 비슷해 일이 순조롭기를, 9(jiǔ)는 ‘오래다(久 jiǔ)’와 같아 장수·영원을 기원합니다.' },
      { title: '기피하는 4(四) & 사랑 암호 520', img: 'assets/images/u3_culture.png', body: '4(sì)는 ‘죽다(死 sǐ)’와 비슷해 기피하며, 520(wǔ èr líng)은 我爱你(사랑해), 1314는 一生一世(한평생)를 뜻합니다.' }
    ],
    quizzes: [
      { q: '문화 퀴즈 ➊ 중국인은 숫자 8을 ‘돈을 벌다’의 ‘发 fā’와 발음이 비슷하여 좋아한다.', answer: true, explain: '八(bā)와 发(fā)의 해음 때문입니다! (정답: O)' },
      { q: '문화 퀴즈 ➋ 중국인은 숫자 9를 일이 순조롭게 이뤄지기를 기원하는 의미로 좋아한다.', answer: false, explain: '순조로움은 숫자 6(六↔流)이고, 숫자 9(九↔久)는 장수와 영원함을 의미합니다! (정답: X)' }
    ]
  },
  workbook: {
    chars: [
      { id: 'u3_wb1', cn: '谁', py: 'shéi', kr: '누구', audioId: 'u3_shei', strokeImg: 'assets/images/stroke_u3_1.png', strokes: '10획', appendix: true, tip: '말씀언변(讠) + 隹(새 추) 순서로 써요.' },
      { id: 'u3_wb2', cn: '今年', py: 'jīnnián', kr: '올해', audioId: 'u3_jinnian', strokeImg: 'assets/images/stroke_u3_2.png', strokes: '4+6획', appendix: true, tip: '今(4획) + 年(삐침→가로→가로→세로→가로→긴 세로) 순서로 써요.' },
      { id: 'u3_wb3', cn: '岁', py: 'suì', kr: '살, 세', audioId: 'u3_sui', strokeImg: 'assets/images/stroke_u3_3.png', strokes: '6획', appendix: true, tip: '위 뫼 산(山) 3획을 먼저 쓰고 아래 夕 3획을 써요.' },
      { id: 'u3_wb4', cn: '有', py: 'yǒu', kr: '있다', audioId: 'u3_you', strokeImg: 'assets/images/stroke_u3_4.png', strokes: '6획', appendix: true, tip: '가로 → 긴 삐침 후 아래 月(4획)을 써요.' },
      { id: 'u3_wb5', cn: '年级', py: 'niánjí', kr: '학년', audioId: 'u3_nianji', strokeImg: 'assets/images/stroke_u3_5.png', strokes: '6+6획', appendix: true, tip: '级는 실사변(纟) + 及(3획) 순서로 써요.' },
      { id: 'u3_wb6', cn: '喜欢', py: 'xǐhuan', kr: '좋아하다', audioId: 'u3_xihuan', strokeImg: 'assets/images/stroke_u3_6.png', strokes: '12+6획', appendix: true, tip: '喜는 士+口+점두개+가로+口, 欢은 又+欠(6획)이에요.' },
      { id: 'u3_wb7', cn: '可爱', py: 'kě’ài', kr: '귀엽다', audioId: 'u3_keai', strokeImg: 'assets/images/stroke_u3_7.png', strokes: '5+10획', appendix: true, tip: '爱는 간체자로 心 대신 아래에 友를 써요.' },
      { id: 'u3_wb8', cn: '姐姐', py: 'jiějie', kr: '누나, 언니', audioId: 'u3_jiejie', strokes: '8+8획', appendix: false, tip: '계집 녀(女) + 且 순서로 써요.' },
      { id: 'u3_wb9', cn: '弟弟', py: 'dìdi', kr: '남동생', audioId: 'u3_didi', strokes: '7+7획', appendix: false, tip: '위 점 두 개 → 弓 → 긴 세로 → 삐침 순서예요.' },
      { id: 'u3_wb10', cn: '哥哥', py: 'gēge', kr: '형, 오빠', audioId: 'u3_gege', strokes: '10+10획', appendix: false, tip: '可 두 개를 위아래로 쌓은 모양이에요.' },
      { id: 'u3_wb11', cn: '妹妹', py: 'mèimei', kr: '여동생', audioId: 'u3_meimei', strokes: '8+8획', appendix: false, tip: '女 + 未(위 가로가 아래보다 짧아요) 순서예요.' },
      { id: 'u3_wb12', cn: '多大', py: 'duō dà', kr: '몇 살', audioId: 'u3_duo', strokes: '6+3획', appendix: false, tip: '多는 夕를 위아래로 두 번 써요.' },
      { id: 'u3_wb13', cn: '小学', py: 'xiǎoxué', kr: '초등학교', audioId: 'u3_xiaoxue', strokes: '3+8획', appendix: false, tip: '小는 가운데 세로갈고리를 먼저 쓰고 양쪽 점을 찍어요.' },
      { id: 'u3_wb14', cn: '高中', py: 'gāozhōng', kr: '고등학교', audioId: 'u3_gaozhong', strokes: '10+4획', appendix: false, tip: '高 + 中 조합으로 고등학교를 뜻해요.' },
      { id: 'u3_wb15', cn: '没有', py: 'méiyǒu', kr: '없다', audioId: 'u3_meiyou', strokes: '7+6획', appendix: false, tip: '没(氵+几+又) + 有로 부정형을 완성해요.' }
    ],
    sentences: [
      { id: 'u3_ws1', cn: '这是谁?', py: 'Zhè shì shéi?', kr: '이 사람은 누구야?' },
      { id: 'u3_ws2', cn: '这是我姐姐。', py: 'Zhè shì wǒ jiějie.', kr: '내 누나야.' },
      { id: 'u3_ws3', cn: '她今年多大?', py: 'Tā jīnnián duō dà?', kr: '그녀는 올해 몇 살이니?' },
      { id: 'u3_ws4', cn: '我有一个弟弟。', py: 'Wǒ yǒu yí ge dìdi.', kr: '나는 남동생이 한 명 있어.' },
      { id: 'u3_ws5', cn: '他上小学二年级。', py: 'Tā shàng xiǎoxué èr niánjí.', kr: '그는 초등학교 2학년에 다녀.' },
      { id: 'u3_ws6', cn: '你的弟弟真可爱!', py: 'Nǐ de dìdi zhēn kě’ài!', kr: '네 남동생 정말 귀엽다!' }
    ]
  }
};

/* ==================== UNIT 4: 今天几月几号? ==================== */
window.UNITS_EXT[4] = {
  themeClass: 'unit-4',
  pages: '교과서 66~77쪽',
  heroAudioId: 'u4_s_jiyuejihao',
  corePhrase: { label: '제4과 핵심 표현 한마디 (교과서 66쪽)', prompt: '자신의 생일을 중국어로 써 보세요.', sampleCn: '我的生日是六月十一号。', samplePy: 'Wǒ de shēngrì shì liù yuè shíyī hào.' },
  campusCards: [
    { img: 'assets/images/u4_read1_a.png', title: '교과서 68쪽 · 날짜와 요일 묻기', sub: '今天几月几号? / 星期几考汉语?', audioId: 'u4_s_jiyuejihao', btnLabel: '🔊 듣기' },
    { img: 'assets/images/u4_read2_a.png', title: '교과서 70쪽 · 영화 약속 시간 정하기', sub: '电影几点开始? / 两点半见吧。', audioId: 'u4_s_dianying', btnLabel: '🔊 듣기' }
  ],
  words: [
    { id: 'u4_jintian', cn: '今天', py: 'jīntiān', kr: '오늘', tag: '읽어 보기 1' },
    { id: 'u4_yue', cn: '月', py: 'yuè', kr: '월', tag: '읽어 보기 1' },
    { id: 'u4_hao', cn: '号', py: 'hào', kr: '일', tag: '읽어 보기 1' },
    { id: 'u4_xingqi', cn: '星期', py: 'xīngqī', kr: '요일, 주', tag: '읽어 보기 1' },
    { id: 'u4_kao', cn: '考', py: 'kǎo', kr: '시험을 보다', tag: '읽어 보기 1' },
    { id: 'u4_hanyu', cn: '汉语', py: 'Hànyǔ', kr: '중국어', tag: '읽어 보기 1' },
    { id: 'u4_xia', cn: '下', py: 'xià', kr: '다음 [시간/순서]', tag: '읽어 보기 1' },
    { id: 'u4_xingqiwu', cn: '星期五', py: 'xīngqīwǔ', kr: '금요일', tag: '읽어 보기 1' },
    { id: 'u4_jiayou', cn: '加油', py: 'jiāyóu', kr: '힘을 내다', tag: '읽어 보기 1' },
    { id: 'u4_shengri', cn: '生日', py: 'shēngrì', kr: '생일', tag: '이해하기 1' },
    { id: 'u4_zuotian', cn: '昨天', py: 'zuótiān', kr: '어제', tag: '이해하기 1' },
    { id: 'u4_dianying', cn: '电影', py: 'diànyǐng', kr: '영화', tag: '읽어 보기 2' },
    { id: 'u4_dian', cn: '点', py: 'diǎn', kr: '시', tag: '읽어 보기 2' },
    { id: 'u4_kaishi', cn: '开始', py: 'kāishǐ', kr: '시작하다', tag: '읽어 보기 2' },
    { id: 'u4_fen', cn: '分', py: 'fēn', kr: '분', tag: '읽어 보기 2' },
    { id: 'u4_liang', cn: '两', py: 'liǎng', kr: '둘, 2', tag: '읽어 보기 2' },
    { id: 'u4_ban', cn: '半', py: 'bàn', kr: '반 (30분)', tag: '읽어 보기 2' },
    { id: 'u4_ba', cn: '吧', py: 'ba', kr: '~하자 [제안]', tag: '읽어 보기 2' },
    { id: 'u4_qichuang', cn: '起床', py: 'qǐchuáng', kr: '일어나다', tag: '이해하기 2' },
    { id: 'u4_yiqi', cn: '一起', py: 'yìqǐ', kr: '함께', tag: '이해하기 2' },
    { id: 'u4_chifan', cn: '吃饭', py: 'chī fàn', kr: '밥을 먹다', tag: '이해하기 2' },
    { id: 'u4_chufa', cn: '出发', py: 'chūfā', kr: '출발하다', tag: '이해하기 2' },
    { id: 'u4_shuijiao', cn: '睡觉', py: 'shuìjiào', kr: '(잠을) 자다', tag: '말해 보기' }
  ],
  dialogues: [
    {
      id: 'u4_d1',
      title: '읽어 보기 ➊ · AI 링링에게 날짜와 시험일 묻기',
      desc: '김동해가 인공지능 스피커 링링에게 오늘 날짜와 중국어 시험일을 묻습니다.',
      img: 'assets/images/u4_read1_a.png',
      tip: '날짜·요일을 말할 때 是(shì)는 생략 가능하지만, 생일·기념일 같은 특정일에는 보통 是를 씁니다!',
      lines: [
        { speaker: '김동해', gender: 'm', side: 'left', cn: '灵灵，今天几月几号?', py: 'Línglíng, jīntiān jǐ yuè jǐ hào?', kr: '링링, 오늘 몇 월 며칠이야?', audioId: 'u4_s_jiyuejihao' },
        { speaker: '링링', gender: 'f', side: 'right', cn: '五月十号。', py: 'Wǔ yuè shí hào.', kr: '5월 10일입니다.', audioId: 'u4_s_wuyueshihao' },
        { speaker: '김동해', gender: 'm', side: 'left', cn: '星期几考汉语?', py: 'Xīngqī jǐ kǎo Hànyǔ?', kr: '무슨 요일에 중국어 시험을 봐?', audioId: 'u4_s_kaohanyu' },
        { speaker: '링링', gender: 'f', side: 'right', cn: '下星期五。加油!', py: 'Xiàxīngqīwǔ. Jiāyóu!', kr: '다음 주 금요일입니다. 힘내세요!', audioId: 'u4_s_xiaxingqiwu' }
      ],
      quiz: {
        q: '교과서 확인 문제: 김동해는 언제 중국어 시험을 보나요?',
        options: ['이번 주 금요일 (这星期五)', '다음 주 금요일 (下星期五)'],
        answer: 1,
        explain: '下星期五(Xiàxīngqīwǔ)는 ‘다음 주 금요일’입니다.'
      }
    },
    {
      id: 'u4_d2',
      title: '읽어 보기 ➋ · 영화 약속 시간 정하기',
      desc: '장하오와 한여름이 문자 메시지로 영화 만날 시간을 정합니다.',
      img: 'assets/images/u4_read2_a.png',
      tip: '2시는 ‘二点’이 아니라 반드시 ‘两点(liǎng diǎn)’이라고 해요! 문장 끝 吧(ba)는 “~하자” 제안입니다.',
      lines: [
        { speaker: '장하오', gender: 'm', side: 'left', cn: '电影几点开始?', py: 'Diànyǐng jǐ diǎn kāishǐ?', kr: '영화 몇 시에 시작해?', audioId: 'u4_s_dianying' },
        { speaker: '한여름', gender: 'f', side: 'right', cn: '三点十分。', py: 'Sān diǎn shí fēn.', kr: '3시 10분이야.', audioId: 'u4_s_sandianshifen' },
        { speaker: '장하오', gender: 'm', side: 'left', cn: '那我们两点半见吧。', py: 'Nà wǒmen liǎng diǎn bàn jiàn ba.', kr: '그럼 우리 2시 반에 만나자.', audioId: 'u4_s_liangdianban' },
        { speaker: '한여름', gender: 'f', side: 'right', cn: '好，听你的。', py: 'Hǎo, tīng nǐ de.', kr: '좋아, 네 말대로 할게.', audioId: 'u4_s_tingnide' }
      ],
      quiz: {
        q: '교과서 확인 문제: 영화가 시작하는 시간은 몇 시인가요?',
        options: ['2시 30분 (两点半)', '3시 10분 (三点十分)', '7시 15분 (七点十五分)'],
        answer: 1,
        explain: '한여름이 “三点十分。(3시 10분)”이라고 알려주었습니다.'
      }
    }
  ],
  grammarCards: [
    {
      kicker: '이해하기 ➊ · 날짜 & 요일 표현',
      title: '월(月) · 일(号) · 요일(星期+숫자) · 주간 표현',
      img: 'assets/images/u4_read1_b.png',
      tip: '월요일~토요일은 星期一~星期六, 일요일은 星期天 또는 星期日! 지난주 上星期 · 이번 주 这星期 · 다음 주 下星期.',
      examples: [
        { label: '기념일', cn: '儿童节是六月一号。', py: 'Értóngjié shì liù yuè yī hào.', kr: '어린이날은 6월 1일이다.', audioId: 'u4_s_ertongjie' },
        { label: '주간', cn: '下星期五考汉语。', py: 'Xiàxīngqīwǔ kǎo Hànyǔ.', kr: '다음 주 금요일에 중국어 시험을 본다.', audioId: 'u4_s_xiaxingqiwu' },
        { label: '생일', cn: '后天是我的生日。', py: 'Hòutiān shì wǒ de shēngrì.', kr: '모레는 내 생일이다.', audioId: 'u4_s_shengri' }
      ]
    },
    {
      kicker: '이해하기 ➋ · 시각 표현 & 吧(ba)',
      title: '시(点)·분(分)·15분(刻)·30분(半) & 제안 吧(ba)',
      img: 'assets/images/u4_read2_b.png',
      tip: '15분은 一刻(yí kè), 30분은 半(bàn), 45분은 三刻(sān kè)로도 말해요! 문장 끝에 吧를 붙이면 부드러운 제안이 됩니다.',
      examples: [
        { label: '시각 묻기', cn: '你几点起床?', py: 'Nǐ jǐ diǎn qǐchuáng?', kr: '너는 몇 시에 일어나니?', audioId: 'u4_s_qichuang' },
        { label: '시각 답하기', cn: '我七点十五分起床。', py: 'Wǒ qī diǎn shíwǔ fēn qǐchuáng.', kr: '나는 7시 15분에 일어나.', audioId: 'u4_s_qidian' },
        { label: '제안 吧', cn: '我们一起吃饭吧。', py: 'Wǒmen yìqǐ chī fàn ba.', kr: '우리 같이 밥 먹자.', audioId: 'u4_s_chifanba' },
        { label: '권유 吧', cn: '你十二点出发吧。', py: 'Nǐ shí’èr diǎn chūfā ba.', kr: '너 12시에 출발하렴.', audioId: 'u4_s_chufaba' }
      ]
    }
  ],
  grammarQuiz: [
    {
      kicker: '이해하기 ➋ · 시각 표현 체크',
      title: '‘2시 반’을 중국어로 바르게 말한 것은?',
      audioId: 'u4_s_liangdianban',
      options: [{ cn: '二点半', py: 'èr diǎn bàn' }, { cn: '两点半', py: 'liǎng diǎn bàn' }],
      answer: 1,
      explain: '2시는 반드시 两(liǎng)을 써서 两点半이라고 합니다!'
    },
    {
      kicker: '이해하기 ➋ · 吧 위치 찾기',
      title: '“우리 같이 밥 먹자.”에서 제안 조사 吧(ba)는 어디에 붙나요?',
      audioId: 'u4_s_chifanba',
      options: [{ py: '문장 맨 앞 (吧我们一起吃饭)' }, { py: '문장 맨 끝 (我们一起吃饭吧)' }],
      answer: 1,
      explain: '어기조사 吧(ba)는 항상 문장의 맨 끝에 붙습니다.'
    }
  ],
  speakingItems: [
    { id: 'u4_sp1', cn: '今天几月几号?', py: 'Jīntiān jǐ yuè jǐ hào?', kr: '오늘 몇 월 며칠이야?', audioId: 'u4_s_jiyuejihao', img: 'assets/images/u4_read1_a.png', hint: '날짜 묻기', accept: ['今天几月几号'] },
    { id: 'u4_sp2', cn: '星期几考汉语?', py: 'Xīngqī jǐ kǎo Hànyǔ?', kr: '무슨 요일에 중국어 시험 봐?', audioId: 'u4_s_kaohanyu', img: 'assets/images/u4_read1_b.png', hint: '요일 묻기', accept: ['星期几考汉语'] },
    { id: 'u4_sp3', cn: '电影几点开始?', py: 'Diànyǐng jǐ diǎn kāishǐ?', kr: '영화 몇 시에 시작해?', audioId: 'u4_s_dianying', img: 'assets/images/u4_read2_a.png', hint: '시각 묻기', accept: ['电影几点开始'] },
    { id: 'u4_sp4', cn: '那我们两点半见吧。', py: 'Nà wǒmen liǎng diǎn bàn jiàn ba.', kr: '그럼 우리 2시 반에 만나자.', audioId: 'u4_s_liangdianban', img: 'assets/images/u4_read2_b.png', hint: '약속 제안하기', accept: ['那我们两点半见吧', '两点半见吧'] },
    { id: 'u4_sp5', cn: '你几点起床?', py: 'Nǐ jǐ diǎn qǐchuáng?', kr: '너는 몇 시에 일어나니?', audioId: 'u4_s_qichuang', img: 'assets/images/u4_read1_b.png', hint: '말해 보기 2 · 일과 시각 묻기', accept: ['你几点起床'] },
    { id: 'u4_sp6', cn: '我们一起吃饭吧。', py: 'Wǒmen yìqǐ chī fàn ba.', kr: '우리 같이 밥 먹자.', audioId: 'u4_s_chifanba', img: 'assets/images/u4_read2_a.png', hint: '함께 제안하기', accept: ['我们一起吃饭吧'] }
  ],
  builders: [
    { kicker: '확인하기 2-❶ · 교과서 75쪽', title: '“다음 주 금요일에 중국어 시험을 본다.”를 배열하세요.', audioId: 'u4_s_xiaxingqiwu', promptSuffix: ' .', tokens: ['Xià', 'xīngqīwǔ', 'kǎo', 'Hànyǔ'], answer: ['Xià', 'xīngqīwǔ', 'kǎo', 'Hànyǔ'], explain: 'Xià xīngqīwǔ kǎo Hànyǔ.' },
    { kicker: '확인하기 2-❷ · 교과서 75쪽', title: '“12시에 출발하자.”를 완성하세요.', audioId: 'u4_s_chufaba', promptSuffix: ' .', tokens: ['Shí’èr', 'diǎn', 'chūfā', 'ba'], answer: ['Shí’èr', 'diǎn', 'chūfā', 'ba'], explain: 'Shí’èr diǎn chūfā ba.' }
  ],
  gameTitle: '생일 파티 & 시각 맞추기 미션',
  gameQuestions: [
    { num: 1, q: '‘일요일’을 뜻하는 중국어는?', options: [{ label: '星期天 (xīngqītiān)' }, { label: '星期七 (xīngqīqī)' }], answer: 0 },
    { num: 2, q: '‘2시’를 바르게 표현한 것은?', audioId: 'u4_liang', options: [{ label: '两点 (liǎng diǎn)' }, { label: '二点 (èr diǎn)' }], answer: 0 },
    { num: 3, q: '‘30분(반)’을 뜻하는 단어는?', audioId: 'u4_ban', options: [{ label: '半 (bàn)' }, { label: '刻 (kè)' }], answer: 0 },
    { num: 4, q: '‘어제’를 뜻하는 단어는?', audioId: 'u4_zuotian', options: [{ label: '昨天 (zuótiān)' }, { label: '明天 (míngtiān)' }], answer: 0 },
    { num: 5, q: '‘함께’를 뜻하는 부사는?', audioId: 'u4_yiqi', options: [{ label: '一起 (yìqǐ)' }, { label: '加油 (jiāyóu)' }], answer: 0 },
    { num: 6, q: '‘영화’를 뜻하는 단어는?', audioId: 'u4_dianying', options: [{ label: '电影 (diànyǐng)' }, { label: '生日 (shēngrì)' }], answer: 0 }
  ],
  assessQuestions: [
    { type: 'mcq', kicker: '확인하기 3-❶ · 교과서 75쪽', title: 'A: 电影 ( ___ ) 点开始?  (영화 몇 시에 시작해?)', audioId: 'u4_s_dianying', options: [{ cn: '几', py: 'jǐ' }, { cn: '分', py: 'fēn' }], answer: 0, explain: '몇 시인지 물을 때는 几点(jǐ diǎn)입니다.' },
    { type: 'mcq', kicker: '확인하기 3-❷ · 교과서 75쪽', title: 'B: 三点十 ( ___ )。  (3시 10분)', audioId: 'u4_s_sandianshifen', options: [{ cn: '分', py: 'fēn' }, { cn: '号', py: 'hào' }], answer: 0, explain: '‘분’ 단위는 分(fēn)입니다.' },
    { type: 'mcq', kicker: '확인하기 종합', title: '“힘내!”라고 응원할 때 쓰는 중국어는?', audioId: 'u4_jiayou', options: [{ cn: '加油!', py: 'Jiāyóu!' }, { cn: '出发!', py: 'Chūfā!' }], answer: 0, explain: '加油(jiāyóu)는 ‘힘을 내다, 파이팅!’입니다.' }
  ],
  culture: {
    title: '중국에도 세뱃돈이 있을까?',
    bannerImg: 'assets/images/u4_culture.png',
    cards: [
      { title: '춘절(春节 · 음력 1월 1일)', img: 'assets/images/u4_culture.png', body: '문에 춘련(春联)을 붙이고 만두를 먹으며, 붉은 봉투에 세뱃돈을 담은 훙바오(红包 hóngbāo)를 나눕니다.' },
      { title: '단오절(端午节) & 중추절(中秋节)', img: 'assets/images/u4_culture.png', body: '단오절(음력 5/5)에는 용선 경기와 쭝쯔(粽子), 중추절(음력 8/15)에는 달구경과 월병(月饼)을 먹습니다.' },
      { title: '어린이날(6/1) & 국경절(10/1)', img: 'assets/images/u4_culture.png', body: '중국의 어린이날(儿童节)은 6월 1일이며, 10월 1일 국경절(国庆节)에는 톈안먼 광장 국기 게양식 등 큰 행사가 열립니다.' }
    ],
    quizzes: [
      { q: '문화 퀴즈 ➊ 중추절(中秋节)에는 춘련(春联)을 붙이는 풍습이 있다.', answer: false, explain: '춘련은 춘절(설날) 풍습이고, 중추절에는 달구경과 월병을 먹습니다! (정답: X)' },
      { q: '문화 퀴즈 ➋ 단오절(端午节)에는 쭝쯔(粽子)를 먹는다.', answer: true, explain: '단오절에 굴원을 기리며 연잎·갈댓잎에 싼 찹쌀밥 쭝쯔를 먹습니다! (정답: O)' }
    ]
  },
  workbook: {
    chars: [
      { id: 'u4_wb1', cn: '今天', py: 'jīntiān', kr: '오늘', audioId: 'u4_jintian', strokeImg: 'assets/images/stroke_u4_1.png', strokes: '4+4획', appendix: true, tip: '今(4획) + 天(4획)을 깔끔하게 써요.' },
      { id: 'u4_wb2', cn: '月', py: 'yuè', kr: '월', audioId: 'u4_yue', strokeImg: 'assets/images/stroke_u4_2.png', strokes: '4획', appendix: true, tip: '왼쪽 삐침 → 가로꺾기갈고리 → 안쪽 가로 두 획!' },
      { id: 'u4_wb3', cn: '号', py: 'hào', kr: '일', audioId: 'u4_hao', strokeImg: 'assets/images/stroke_u4_3.png', strokes: '5획', appendix: true, tip: '위 입구(口) 3획 아래 긴 가로 + 가로꺾기갈고리 2획!' },
      { id: 'u4_wb4', cn: '星期', py: 'xīngqī', kr: '요일, 주', audioId: 'u4_xingqi', strokeImg: 'assets/images/stroke_u4_4.png', strokes: '9+12획', appendix: true, tip: '星(日+生) + 期(其+月) 순서로 써요.' },
      { id: 'u4_wb5', cn: '点', py: 'diǎn', kr: '시', audioId: 'u4_dian', strokeImg: 'assets/images/stroke_u4_5.png', strokes: '9획', appendix: true, tip: '占(5획) 아래 연화발(灬, 4점)을 좌에서 우로 찍어요.' },
      { id: 'u4_wb6', cn: '分', py: 'fēn', kr: '분', audioId: 'u4_fen', strokeImg: 'assets/images/stroke_u4_6.png', strokes: '4획', appendix: true, tip: '여덟 팔(八) 아래 칼 도(刀)를 써요.' },
      { id: 'u4_wb7', cn: '两', py: 'liǎng', kr: '둘, 2', audioId: 'u4_liang', strokeImg: 'assets/images/stroke_u4_7.png', strokes: '7획', appendix: true, tip: '바깥 틀(一·冂)을 먼저 쓰고 안에 人 두 개를 채워요.' },
      { id: 'u4_wb8', cn: '汉语', py: 'Hànyǔ', kr: '중국어', audioId: 'u4_hanyu', strokes: '5+9획', appendix: false, tip: '汉(氵+又) + 语(讠+五+口)로 중국어를 써요.' },
      { id: 'u4_wb9', cn: '加油', py: 'jiāyóu', kr: '힘을 내다', audioId: 'u4_jiayou', strokes: '5+8획', appendix: false, tip: '加(力+口) + 油(氵+由) 조합이에요.' },
      { id: 'u4_wb10', cn: '生日', py: 'shēngrì', kr: '생일', audioId: 'u4_shengri', strokes: '5+4획', appendix: false, tip: '生(5획) + 日(4획) 기본 한자예요.' },
      { id: 'u4_wb11', cn: '电影', py: 'diànyǐng', kr: '영화', audioId: 'u4_dianying', strokes: '5+15획', appendix: false, tip: '电은 日 아래 갈고리 세로획을 한 번에 내려요.' },
      { id: 'u4_wb12', cn: '开始', py: 'kāishǐ', kr: '시작하다', audioId: 'u4_kaishi', strokes: '4+8획', appendix: false, tip: '开(4획) + 始(女+台) 순서로 써요.' },
      { id: 'u4_wb13', cn: '半', py: 'bàn', kr: '반 (30분)', audioId: 'u4_ban', strokes: '5획', appendix: false, tip: '점 두 개 → 가로 두 개 → 가운데 긴 세로획으로 마무리!' },
      { id: 'u4_wb14', cn: '一起', py: 'yìqǐ', kr: '함께', audioId: 'u4_yiqi', strokes: '1+10획', appendix: false, tip: '一(1획) + 起(走+己) 순서로 써요.' },
      { id: 'u4_wb15', cn: '出发', py: 'chūfā', kr: '출발하다', audioId: 'u4_chufa', strokes: '5+5획', appendix: false, tip: '出은 가운데 긴 세로획을 3번째에, 发는 간체자 5획이에요.' }
    ],
    sentences: [
      { id: 'u4_ws1', cn: '今天几月几号?', py: 'Jīntiān jǐ yuè jǐ hào?', kr: '오늘 몇 월 며칠이야?' },
      { id: 'u4_ws2', cn: '五月十号。', py: 'Wǔ yuè shí hào.', kr: '5월 10일이야.' },
      { id: 'u4_ws3', cn: '星期几考汉语?', py: 'Xīngqī jǐ kǎo Hànyǔ?', kr: '무슨 요일에 중국어 시험 봐?' },
      { id: 'u4_ws4', cn: '电影几点开始?', py: 'Diànyǐng jǐ diǎn kāishǐ?', kr: '영화 몇 시에 시작해?' },
      { id: 'u4_ws5', cn: '那我们两点半见吧。', py: 'Nà wǒmen liǎng diǎn bàn jiàn ba.', kr: '그럼 우리 2시 반에 만나자.' },
      { id: 'u4_ws6', cn: '我们一起吃饭吧。', py: 'Wǒmen yìqǐ chī fàn ba.', kr: '우리 같이 밥 먹자.' }
    ]
  }
};
