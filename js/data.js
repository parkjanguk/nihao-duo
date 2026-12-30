/* ============================================================
   Chunjae High School Chinese Textbook — Structured Data
   Prototype: Lesson 1 (Full 6-Module Content) + Units 2~8 Map
   ============================================================ */

window.TEXTBOOK_DATA = {
  units: [
    {
      id: 1,
      title: '제1과',
      cn: '你好!',
      pinyin: 'Nǐ hǎo!',
      kr: '만남·헤어짐·감사·사과 인사',
      goal: '대상과 상황에 따른 인사 표현을 할 수 있다.',
      cultureTitle: '중국은 9월부터 새 학년이라고?',
      badge: 'assets/images/unit1_badge.png',
      active: true
    },
    {
      id: 2,
      title: '제2과',
      cn: '你叫什么名字?',
      pinyin: 'Nǐ jiào shénme míngzi?',
      kr: '국적·이름·기쁨 표현',
      goal: '인적 사항[국적, 이름]에 관한 표현을 할 수 있다.',
      cultureTitle: '중국어로 블루투스는 뭘까?',
      badge: 'assets/images/unit2_badge.png',
      active: true
    },
    {
      id: 3,
      title: '제3과',
      cn: '这是谁?',
      pinyin: 'Zhè shì shéi?',
      kr: '가족 소개·나이·학년',
      goal: '인적 사항[소개, 나이, 학년]에 관한 표현을 할 수 있다.',
      cultureTitle: '중국인은 왜 숫자 8을 좋아할까?',
      badge: 'assets/images/unit3_badge.png',
      active: true
    },
    {
      id: 4,
      title: '제4과',
      cn: '今天几月几号?',
      pinyin: 'Jīntiān jǐ yuè jǐ hào?',
      kr: '날짜·요일·시각 표현',
      goal: '날짜, 요일, 시간에 관한 표현을 할 수 있다.',
      cultureTitle: '중국에도 세뱃돈이 있을까?',
      badge: 'assets/images/unit4_badge.png',
      active: true
    },
    {
      id: 5,
      title: '제5과',
      cn: '我们都要保护环境嘛!',
      pinyin: 'Wǒmen dōu yào bǎohù huánjìng ma!',
      kr: '환경·칭찬·취미·장래희망',
      goal: '환경, 칭찬, 취미에 관한 표현을 할 수 있다.',
      cultureTitle: '중국의 탄소 중립을 위한 노력은?',
      badge: 'assets/images/unit5_badge.png',
      active: true
    },
    {
      id: 6,
      title: '제6과',
      cn: '我要去天安门。',
      pinyin: 'Wǒ yào qù Tiān’ān Mén.',
      kr: '주말 계획·교통수단·길 안내',
      goal: '장소, 교통에 관한 표현을 할 수 있다.',
      cultureTitle: '중국 과학 기술의 발전 상황은?',
      badge: 'assets/images/unit6_badge.png',
      active: true
    },
    {
      id: 7,
      title: '제7과',
      cn: '旗袍多少钱?',
      pinyin: 'Qípáo duōshao qián?',
      kr: '쇼핑·가격·흥정·결제',
      goal: '구매에 관한 표현을 할 수 있다.',
      cultureTitle: '중국에서는 현금을 보기가 어렵다고?',
      badge: 'assets/images/unit7_badge.png',
      active: true
    },
    {
      id: 8,
      title: '제8과',
      cn: '您要点什么?',
      pinyin: 'Nín yào diǎn shénme?',
      kr: '음식 주문·선택·경험·맛',
      goal: '식사에 관한 표현을 할 수 있다.',
      cultureTitle: '중국에 가면 뭐부터 먹을까?',
      badge: 'assets/images/unit8_badge.png',
      active: true
    }
  ],

  lesson1: {
    nodes: [
      {
        id: 'vocab',
        stepNum: 1,
        title: '1. 단어 & 성조 트레이닝',
        sub: '단원 도입 · 새 단어 22개 · 암기 퀴즈',
        icon: '🃏',
        color: 'green',
        xp: 25,
        offset: 'center',
        sideImg: 'assets/images/custom_campus_hello.png',
        sidePos: 'right'
      },
      {
        id: 'dialogue',
        stepNum: 2,
        title: '2. 읽어 보기 ➊·➋',
        sub: '만남·작별·감사·사과 회화 + 역할극',
        icon: '💬',
        color: 'blue',
        xp: 30,
        offset: 'left',
        sideImg: 'assets/images/l1_read1_hello.png',
        sidePos: 'right'
      },
      {
        id: 'grammar',
        stepNum: 3,
        title: '3. 이해하기 ➊·➋',
        sub: '好 인사 · 인칭대명사 · 不 성조 변화',
        icon: '📘',
        color: 'purple',
        xp: 30,
        offset: 'right',
        sideImg: 'assets/images/l1_gram1_sunmoon.png',
        sidePos: 'left'
      },
      {
        id: 'speaking',
        stepNum: 4,
        title: '4. 말해 보기 & 발음 따라 말하기',
        sub: '표현 교체 훈련 + AI 마이크 발음 평가',
        icon: '🎙️',
        color: 'orange',
        xp: 35,
        offset: 'left',
        sideImg: 'assets/images/custom_speaking_mic.svg',
        sidePos: 'right'
      },
      {
        id: 'game',
        stepNum: 5,
        title: '5. 써 보기 & 탈출왕 게임',
        sub: '발음 조립 · 잠금해제 · 好! 탈출왕 10문항',
        icon: '🔑',
        color: 'teal',
        xp: 40,
        offset: 'right',
        sideImg: 'assets/images/detective_start.png',
        sidePos: 'left'
      },
      {
        id: 'workbook',
        stepNum: 6,
        title: '6. 쓰기 연습 워크북 (부록 136쪽)',
        sub: '한자 필순 따라 쓰기 · A4 인쇄 워크북',
        icon: '✍️',
        color: 'blue',
        xp: 35,
        offset: 'left',
        sideImg: 'assets/images/custom_workbook_calligraphy.png',
        sidePos: 'right',
        isWorkbookView: true
      },
      {
        id: 'assess',
        stepNum: 7,
        title: '7. 확인하기 평가 & 중국 문화',
        sub: '단원 종합평가(점수 반영) · 중국 학교생활 & 가오카오',
        icon: '🏆',
        color: 'gold',
        xp: 50,
        offset: 'center',
        sideImg: 'assets/images/mascot_pandas.png',
        sidePos: 'right'
      }
    ],

    words: [
      { id: 'w_ni', cn: '你', py: 'nǐ', kr: '너', tag: '읽어 보기 1' },
      { id: 'w_hao', cn: '好', py: 'hǎo', kr: '안녕하다, 좋다', tag: '읽어 보기 1' },
      { id: 'w_men', cn: '们', py: 'men', kr: '~들 [복수]', tag: '읽어 보기 1' },
      { id: 'w_zaijian', cn: '再见', py: 'zàijiàn', kr: '잘 가, 또 보자', tag: '읽어 보기 1' },
      { id: 'w_mingtian', cn: '明天', py: 'míngtiān', kr: '내일', tag: '읽어 보기 1' },
      { id: 'w_jian', cn: '见', py: 'jiàn', kr: '만나다, 보다', tag: '읽어 보기 1' },
      { id: 'w_dajia', cn: '大家', py: 'dàjiā', kr: '여러분, 모두', tag: '이해하기 1' },
      { id: 'w_laoshi', cn: '老师', py: 'lǎoshī', kr: '선생님', tag: '이해하기 1' },
      { id: 'w_zaoshang', cn: '早上', py: 'zǎoshang', kr: '아침', tag: '이해하기 1' },
      { id: 'w_wanshang', cn: '晚上', py: 'wǎnshang', kr: '저녁, 밤', tag: '이해하기 1' },
      { id: 'w_ma', cn: '吗', py: 'ma', kr: '~입니까? [의문]', tag: '이해하기 1' },
      { id: 'w_xiexie', cn: '谢谢', py: 'xièxie', kr: '고맙다', tag: '읽어 보기 2' },
      { id: 'w_bu', cn: '不', py: 'bù', kr: '~하지 않다, 아니다', tag: '읽어 보기 2' },
      { id: 'w_keqi', cn: '客气', py: 'kèqi', kr: '예의를 차리다', tag: '읽어 보기 2' },
      { id: 'w_duibuqi', cn: '对不起', py: 'duìbuqǐ', kr: '미안하다', tag: '읽어 보기 2' },
      { id: 'w_meiguanxi', cn: '没关系', py: 'méi guānxi', kr: '관계없다, 괜찮다', tag: '읽어 보기 2' },
      { id: 'w_buhaoyisi', cn: '不好意思', py: 'bù hǎoyìsi', kr: '미안하다 (가벼운 사과)', tag: '이해하기 2' },
      { id: 'w_meishir', cn: '没事儿', py: 'méishìr', kr: '괜찮아', tag: '이해하기 2' },
      { id: 'w_xie', cn: '谢', py: 'xiè', kr: '감사하다', tag: '이해하기 2' },
      { id: 'w_nin', cn: '您', py: 'nín', kr: '당신 (你의 존칭)', tag: '말해 보기' },
      { id: 'w_tongxue', cn: '同学', py: 'tóngxué', kr: '학우, 동창', tag: '말해 보기' },
      { id: 'w_mama', cn: '妈妈', py: 'māma', kr: '엄마', tag: '말해 보기' }
    ],

    pronouns: [
      { person: '1인칭 단수', cn: '我', py: 'wǒ', kr: '나', audioId: 'p_wo', img: 'assets/images/pronoun_wo.png' },
      { person: '1인칭 복수', cn: '我们', py: 'wǒmen', kr: '우리(들)', audioId: 'p_women', img: 'assets/images/pronoun_women.png' },
      { person: '2인칭 단수', cn: '你', py: 'nǐ', kr: '너', audioId: 'w_ni', img: 'assets/images/pronoun_ni.png' },
      { person: '2인칭 복수', cn: '你们', py: 'nǐmen', kr: '너희(들)', audioId: 'p_nimen', img: 'assets/images/pronoun_nimen.png' },
      { person: '3인칭 단수(남)', cn: '他', py: 'tā', kr: '그', audioId: 'p_ta', img: 'assets/images/pronoun_ta_m.png' },
      { person: '3인칭 복수(남)', cn: '他们', py: 'tāmen', kr: '그들', audioId: 'p_tamen', img: 'assets/images/pronoun_tamen_m.png' },
      { person: '3인칭 단수(여)', cn: '她', py: 'tā', kr: '그녀', audioId: 'p_ta', img: 'assets/images/pronoun_ta_f.png' },
      { person: '3인칭 복수(여)', cn: '她们', py: 'tāmen', kr: '그녀들', audioId: 'p_tamen', img: 'assets/images/pronoun_tamen_f.png' }
    ],

    dialogues: [
      {
        id: 'd1_1',
        title: '읽어 보기 ➊-1 · 친구들과 첫인사',
        desc: '한여름이 교실에 들어오며 친구들과 인사를 나눕니다.',
        img: 'assets/images/l1_read1_hello.png',
        tip: '제3성(nǐ) + 제3성(hǎo)이 이어지면 앞의 제3성은 제2성처럼 발음해요! (표기는 원래대로 Nǐ hǎo!)',
        lines: [
          { speaker: '왕리나', gender: 'f', side: 'left', cn: '你好!', py: 'Nǐ hǎo!', kr: '안녕!', audioId: 's_nihao' },
          { speaker: '한여름', gender: 'f', side: 'right', cn: '你们好!', py: 'Nǐmen hǎo!', kr: '너희들 안녕!', audioId: 's_nimenhao' }
        ],
        quiz: {
          q: '여러 명의 친구들에게 인사할 때 한여름이 사용한 표현은?',
          options: ['Nǐ hǎo!', 'Nǐmen hǎo!', 'Zàijiàn!', 'Xièxie!'],
          answer: 1,
          explain: '복수 접미사 们(men)을 붙여 你们好!(Nǐmen hǎo!)라고 인사합니다.'
        }
      },
      {
        id: 'd1_2',
        title: '읽어 보기 ➊-2 · 하굣길 작별 인사',
        desc: '왕리나와 한여름이 교문 앞에서 작별 인사를 합니다.',
        img: 'assets/images/l1_read1_bye.png',
        tip: '‘내일(明天) + 만나다(见)’을 합쳐서 “내일 만나자!”라는 뜻이 됩니다.',
        lines: [
          { speaker: '왕리나', gender: 'f', side: 'left', cn: '再见!', py: 'Zàijiàn!', kr: '잘 가!', audioId: 's_zaijian' },
          { speaker: '한여름', gender: 'f', side: 'right', cn: '明天见!', py: 'Míngtiān jiàn!', kr: '내일 만나자!', audioId: 's_mingtianjian' }
        ],
        quiz: {
          q: '교과서 확인 문제: ‘내일 만나자!’라는 작별 인사 표현은 무엇인가요?',
          options: ['Zàijiàn!', 'Míngtiān jiàn!'],
          answer: 1,
          explain: '明天(míngtiān, 내일) + 见(jiàn, 만나다) → Míngtiān jiàn!'
        }
      },
      {
        id: 'd2_1',
        title: '읽어 보기 ➋-1 · 감사 인사하기',
        desc: '체육관에서 한여름이 셔틀콕 정리를 도와준 장하오에게 감사 인사를 합니다.',
        img: 'assets/images/l1_read2_thanks.png',
        tip: '不(bù) 뒤에 제4성 客(kè)가 오면 不는 제2성(bú)으로 소리 내고 표기해요!',
        lines: [
          { speaker: '한여름', gender: 'f', side: 'left', cn: '谢谢!', py: 'Xièxie!', kr: '고마워!', audioId: 's_xiexie' },
          { speaker: '장하오', gender: 'm', side: 'right', cn: '不客气。', py: 'Bú kèqi.', kr: '천만에.', audioId: 's_bukeqi' }
        ],
        quiz: {
          q: '‘谢谢!(Xièxie!)’에 대한 알맞은 대답은?',
          options: ['Bú kèqi.', 'Duìbuqǐ!', 'Zàijiàn!', 'Nǐ hǎo!'],
          answer: 0,
          explain: '감사 인사에는 不客气。(Bú kèqi. 천만에요) 또는 不谢。(Bú xiè.)로 답합니다.'
        }
      },
      {
        id: 'd2_2',
        title: '읽어 보기 ➋-2 · 사과하기',
        desc: '배드민턴을 치다 김동해가 장하오에게 공을 맞혀 사과합니다.',
        img: 'assets/images/l1_read2_sorry.png',
        tip: '가벼운 미안함을 표현할 때는 ‘不好意思(Bù hǎoyìsi)!’ / ‘没事儿(Méishìr).’도 자주 씁니다.',
        lines: [
          { speaker: '김동해', gender: 'm', side: 'left', cn: '对不起!', py: 'Duìbuqǐ!', kr: '미안해!', audioId: 's_duibuqi' },
          { speaker: '장하오', gender: 'm', side: 'right', cn: '没关系。', py: 'Méi guānxi.', kr: '괜찮아.', audioId: 's_meiguanxi' }
        ],
        quiz: {
          q: '교과서 확인 문제: ‘미안해!’라는 사과 표현은 무엇인가요?',
          options: ['Duìbuqǐ!', 'Xièxie!'],
          answer: 0,
          explain: '对不起!(Duìbuqǐ!)는 사과할 때 쓰는 가장 대표적인 표현입니다.'
        }
      }
    ],

    speakingItems: [
      { id: 'sp1', cn: '你好!', py: 'Nǐ hǎo!', kr: '안녕!', audioId: 's_nihao', img: 'assets/images/l1_read1_hello.png', hint: '만났을 때 기본 인사', accept: ['你好', 'ni hao'] },
      { id: 'sp2', cn: '您好!', py: 'Nín hǎo!', kr: '안녕하세요! (존칭)', audioId: 's_ninhao', img: 'assets/images/l1_speak_nin.png', hint: '말해 보기 1-❶ 어른께 존칭 인사', accept: ['您好', '你好', 'nin hao'] },
      { id: 'sp3', cn: '同学们好!', py: 'Tóngxuémen hǎo!', kr: '학생 여러분 안녕하세요!', audioId: 's_tongxuemenhao', img: 'assets/images/l1_speak_tongxue.png', hint: '말해 보기 1-❷ 학우들에게 인사', accept: ['同学们好', '同学好'] },
      { id: 'sp4', cn: '晚上好!', py: 'Wǎnshang hǎo!', kr: '(저녁 인사) 안녕!', audioId: 's_wanshanghao', img: 'assets/images/l1_speak_wanshang.png', hint: '말해 보기 1-❸ 저녁 시간 인사', accept: ['晚上好'] },
      { id: 'sp5', cn: '谢谢老师!', py: 'Xièxie lǎoshī!', kr: '선생님 감사합니다!', audioId: 's_xiexielaoshi', img: 'assets/images/l1_gram2_thanks_teacher.png', hint: '말해 보기 2 · 대상에게 감사하기', accept: ['谢谢老师'] },
      { id: 'sp6', cn: '谢谢妈妈!', py: 'Xièxie māma!', kr: '엄마 감사합니다!', audioId: 's_xiexiemama', img: 'assets/images/l1_speak_thanks_scene.png', hint: '말해 보기 2-❷ 엄마에게 감사하기', accept: ['谢谢妈妈'] },
      { id: 'sp7', cn: '对不起!', py: 'Duìbuqǐ!', kr: '미안해!', audioId: 's_duibuqi', img: 'assets/images/l1_read2_sorry.png', hint: '사과할 때 쓰는 핵심 표현', accept: ['对不起'] },
      { id: 'sp8', cn: '明天见!', py: 'Míngtiān jiàn!', kr: '내일 만나자!', audioId: 's_mingtianjian', img: 'assets/images/l1_read1_bye.png', hint: '헤어질 때 쓰는 작별 인사', accept: ['明天见'] }
    ],

    escapeQuestions: [
      { num: 1, q: '만났을 때 인사 표현은?', options: [{ label: 'Nǐ hǎo!', audioId: 's_nihao' }, { label: 'Míngtiān jiàn!', audioId: 's_mingtianjian' }], answer: 0 },
      { num: 2, q: '헤어질 때 인사 표현은?', options: [{ label: 'Zàijiàn!', audioId: 's_zaijian' }, { label: 'Méishìr.', audioId: 's_meishir' }], answer: 0 },
      { num: 3, q: '사과 표현은?', options: [{ label: 'Dàjiā hǎo!', audioId: 's_dajiahao' }, { label: 'Duìbuqǐ!', audioId: 's_duibuqi' }], answer: 1 },
      { num: 4, q: '‘괜찮아요.’에 해당하는 표현은?', options: [{ label: 'Bù hǎoyìsi.', audioId: 's_buhaoyisi' }, { label: 'Méi guānxi.', audioId: 's_meiguanxi' }], answer: 1 },
      { num: 5, q: '‘Zǎoshang hǎo!’에 해당하는 그림은?', audioId: 's_zaoshanghao', options: [{ label: '아침 인사', img: 'assets/images/l1_check_morning.png' }, { label: '저녁 인사', img: 'assets/images/l1_check_evening.png' }], answer: 0 },
      { num: 6, q: '‘wǎnshang’에 해당하는 그림은?', audioId: 'w_wanshang', options: [{ label: '아침 (해)', img: 'assets/images/l1_check_morning.png' }, { label: '저녁 (달)', img: 'assets/images/l1_check_evening.png' }], answer: 1 },
      { num: 7, q: '‘不客气。’의 올바른 발음(성조 변화)은?', audioId: 's_bukeqi', options: [{ label: 'Bù kéqi.' }, { label: 'Bú kèqi.' }], answer: 1 },
      { num: 8, q: '‘她们(tāmen)’에 해당하는 그림은?', audioId: 'p_tamen', options: [{ label: '그녀 (1명)', img: 'assets/images/pronoun_ta_f.png' }, { label: '그녀들 (2명)', img: 'assets/images/pronoun_tamen_f.png' }], answer: 1 },
      { num: 9, q: '‘여러분’을 뜻하는 단어는?', options: [{ label: '大家 (dàjiā)', audioId: 'w_dajia' }, { label: '同学 (tóngxué)', audioId: 'w_tongxue' }], answer: 0 },
      { num: 10, q: '‘선생님’을 뜻하는 단어는?', options: [{ label: '妈妈 (māma)', audioId: 'w_mama' }, { label: '老师 (lǎoshī)', audioId: 'w_laoshi' }], answer: 1 }
    ],

    culture: {
      title: '중국은 9월부터 새 학년이라고?',
      bannerImg: 'assets/images/l1_culture_banner.png',
      cards: [
        {
          title: '9월 새 학년 & 체육복 교복',
          img: 'assets/images/l1_culture_uniform.png',
          body: '중국은 9월에 새 학년을 시작하며 여름 방학이 길고 겨울 방학이 짧습니다. 주로 활동하기 편한 체육복 형태의 교복을 입습니다.'
        },
        {
          title: '눈 건강 체조 (眼保健操)',
          img: 'assets/images/l1_culture_eye.png',
          audioId: 's_yanbaojiancao',
          body: '보통 2교시 후 운동장에서 체조를 하고, 쉬는 시간에는 눈 주위 혈자리를 마사지하는 눈 건강 체조(yǎn bǎojiàncāo)를 합니다.'
        },
        {
          title: '다양한 학교 급식과 결제',
          img: 'assets/images/l1_culture_lunch.png',
          body: '일괄 배식뿐만 아니라 원하는 음식을 골라 사 먹는 학교도 많으며, QR 코드나 안면 인식으로 간편하게 결제합니다.'
        },
        {
          title: '중국의 대학 입시, 가오카오 (高考)',
          img: 'assets/images/l1_culture_gaokao.png',
          audioId: 's_gaokao',
          body: '매년 6월 7일부터 2~4일간 치르며(베이징 기준 750점 만점), 객관식·주관식·작문이 함께 출제되는 정시 위주 시험입니다.'
        }
      ],
      quizzes: [
        { q: '문화 퀴즈 ➊ 중국은 3월에 새 학년을 시작한다.', answer: false, explain: '중국은 9월에 새 학년을 시작합니다! (정답: X)' },
        { q: '문화 퀴즈 ➋ 보통 쉬는 시간을 활용해 눈 건강 체조(眼保健操)를 한다.', answer: true, explain: '학생들의 시력 보호를 위해 쉬는 시간에 눈 건강 체조를 합니다! (정답: O)' }
      ]
    },

    workbook: {
      chars: [
        { id: 'wb_ni', cn: '你', py: 'nǐ', kr: '너', audioId: 'w_ni', strokeImg: 'assets/images/stroke_ni.png', strokes: '7획', appendix: true, tip: '사람인변(亻)을 먼저 쓰고 오른쪽 尔를 위에서 아래로 써요 (총 7획).' },
        { id: 'wb_hao', cn: '好', py: 'hǎo', kr: '안녕하다, 좋다', audioId: 'w_hao', strokeImg: 'assets/images/stroke_hao.png', strokes: '6획', appendix: true, tip: '왼쪽 女(3획)를 먼저 쓰고 오른쪽 子(3획)를 써요 (총 6획).' },
        { id: 'wb_men', cn: '们', py: 'men', kr: '~들 [복수]', audioId: 'w_men', strokeImg: 'assets/images/stroke_men.png', strokes: '5획', appendix: true, tip: '사람인변(亻) + 간체자 门(점→세로→가로꺾기) 순서로 써요 (총 5획).' },
        { id: 'wb_zaijian', cn: '再见', py: 'zàijiàn', kr: '잘 가, 또 보자', audioId: 'w_zaijian', strokeImg: 'assets/images/stroke_zaijian.png', strokes: '6+4획', appendix: true, tip: '再는 맨 아래 긴 가로획을 마지막에! 见은 안쪽 삐침 후 구부러진 갈고리로 마무리해요.' },
        { id: 'wb_ma', cn: '吗', py: 'ma', kr: '~입니까? [의문]', audioId: 'w_ma', strokeImg: 'assets/images/stroke_ma.png', strokes: '6획', appendix: true, tip: '입구(口)를 작게 왼쪽 위에 쓰고, 오른쪽 马(3획)를 힘차게 써요 (총 6획).' },
        { id: 'wb_xiexie', cn: '谢谢', py: 'xièxie', kr: '고맙다', audioId: 'w_xiexie', strokeImg: 'assets/images/stroke_xiexie.png', strokes: '12+12획', appendix: true, tip: '말씀언변(讠) + 身 + 寸 세 부분으로 나누어 균형 있게 써요 (총 12획).' },
        { id: 'wb_bu', cn: '不', py: 'bù', kr: '~하지 않다, 아니다', audioId: 'w_bu', strokeImg: 'assets/images/stroke_bu.png', strokes: '4획', appendix: true, tip: '가로 → 삐침 → 가운데 세로 → 오른쪽 점 순서로 써요 (총 4획).' },
        { id: 'wb_mingtian', cn: '明天', py: 'míngtiān', kr: '내일', audioId: 'w_mingtian', strokes: '8+4획', appendix: false, tip: '明은 해(日)와 달(月)을 나란히, 天은 가로 두 획 후 人을 써요.' },
        { id: 'wb_dajia', cn: '大家', py: 'dàjiā', kr: '여러분, 모두', audioId: 'w_dajia', strokes: '3+10획', appendix: false, tip: '大(3획)는 가로→삐침→파임, 家는 갓머리(宀) 아래 豕를 써요.' },
        { id: 'wb_laoshi', cn: '老师', py: 'lǎoshī', kr: '선생님', audioId: 'w_laoshi', strokes: '6+6획', appendix: false, tip: '老는 흙 토(土)→긴 삐침→匕 순서, 师는 왼쪽 세로 두 획을 먼저 써요.' },
        { id: 'wb_zaoshang', cn: '早上', py: 'zǎoshang', kr: '아침', audioId: 'w_zaoshang', strokes: '6+3획', appendix: false, tip: '早는 위 日(4획) + 아래 十(2획), 上은 세로→짧은 가로→긴 가로 순서예요.' },
        { id: 'wb_wanshang', cn: '晚上', py: 'wǎnshang', kr: '저녁, 밤', audioId: 'w_wanshang', strokes: '11+3획', appendix: false, tip: '晚은 왼쪽 日을 좁고 길게 쓰고 오른쪽 免을 균형 있게 채워요.' },
        { id: 'wb_keqi', cn: '客气', py: 'kèqi', kr: '예의를 차리다', audioId: 'w_keqi', strokes: '9+4획', appendix: false, tip: '客는 宀 아래 各, 气는 간체자로 4획(삐침·가로·가로·꺾어갈고리)이에요.' },
        { id: 'wb_duibuqi', cn: '对不起', py: 'duìbuqǐ', kr: '미안하다', audioId: 'w_duibuqi', strokes: '5+4+10획', appendix: false, tip: '对는 又+寸(5획), 起는 달릴 주(走)를 먼저 쓰고 오른쪽 己를 써요.' },
        { id: 'wb_meiguanxi', cn: '没关系', py: 'méi guānxi', kr: '관계없다, 괜찮다', audioId: 'w_meiguanxi', strokes: '7+6+7획', appendix: false, tip: '没은 삼수변(氵) 먼저, 关은 위 두 점 후 天, 系는 삐침 후 幺+小 순서예요.' }
      ],
      sentences: [
        { id: 'ws1', cn: '你好!', py: 'Nǐ hǎo!', kr: '안녕!', audioId: 's_nihao', hint: 'ni3 hao3 (제3성 + 제3성)' },
        { id: 'ws2', cn: '再见!', py: 'Zàijiàn!', kr: '잘 가!', audioId: 's_zaijian', hint: 'zai4jian4 (제4성 + 제4성)' },
        { id: 'ws3', cn: '明天见!', py: 'Míngtiān jiàn!', kr: '내일 만나자!', audioId: 's_mingtianjian', hint: 'ming2tian1 jian4' },
        { id: 'ws4', cn: '谢谢!', py: 'Xièxie!', kr: '고마워!', audioId: 's_xiexie', hint: 'xie4xie (4성 + 경성)' },
        { id: 'ws5', cn: '不客气。', py: 'Bú kèqi.', kr: '천만에.', audioId: 's_bukeqi', hint: 'bu2 ke4qi (不+4성 → 2성 변화!)' },
        { id: 'ws6', cn: '对不起!', py: 'Duìbuqǐ!', kr: '미안해!', audioId: 's_duibuqi', hint: 'dui4buqi3 (4성·경성·3성)' }
      ]
    }
  }
};
