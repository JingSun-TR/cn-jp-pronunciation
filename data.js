// === 中日发音对比数据库 ===

const PRONUNCIATION_DATA = {
  'cn-jp': {
    title: '中国人学日语 — 常见发音难点',
    description: '基于语音学研究的中国学习者日语发音问题分析',
    pairs: [
      {
        id: 'voiced-consonants',
        category: '清音・濁音',
        title: '清音 vs 濁音（か/が、た/だ、ぱ/ば）',
        description: '中文没有「濁音」（声带振动辅音），中国学习者常把が行发成か行，だ行发成た行。日语濁音需要在辅音开始时声带就振动。',
        examples: [
          { word: 'かき（柿）', ipa: '/kaki/', meaning: '柿子', tip: '清音 k：声带不振动' },
          { word: 'かぎ（鍵）', ipa: '/kaɡi/', meaning: '钥匙', tip: '濁音 ɡ：声带从一开始就振动' },
          { word: 'いた（板）', ipa: '/ita/', meaning: '板子', tip: '清音 t：声带不振动' },
          { word: 'いだ（抱いた）', ipa: '/ida/', meaning: '抱了', tip: '濁音 d：声带振动' }
        ],
        tonguePosition: '清音：声门打开，气流自由通过。濁音：发声开始时声带闭合振动。中文母语者请注意：日语濁音≠中文不送气清音。',
        practiceTip: '把手放在喉咙上，发濁音时感受声带振动。对比练习：かがきぎくぐけげこご',
        difficulty: 4
      },
      {
        id: 'long-short-vowels',
        category: '長音・短音',
        title: '長音 vs 短音（おばさん/おばあさん）',
        description: '日语元音长短区别意义。中文没有系统性的元音长短对立，中国学习者常忽略长短音区别。',
        examples: [
          { word: 'おばさん', ipa: '/obasaɴ/', meaning: '阿姨', tip: '短元音 a' },
          { word: 'おばあさん', ipa: '/obaːsaɴ/', meaning: '奶奶', tip: '长元音 aː' },
          { word: 'ビル', ipa: '/biɾɯ/', meaning: '大楼', tip: '短元音 i' },
          { word: 'ビール', ipa: '/biːɾɯ/', meaning: '啤酒', tip: '长元音 iː' },
          { word: 'ここ', ipa: '/koko/', meaning: '这里', tip: '短元音 o' },
          { word: 'こうこう', ipa: '/koːkoː/', meaning: '高中', tip: '长元音 oː' }
        ],
        tonguePosition: '长音：元音持续时间约为短音的2倍。舌头位置不变，但保持时间更长。注意：お段长音写作「おう」但实际发音为/oː/。',
        practiceTip: '拍手打节奏练习：短音1拍、长音2拍。用手指数拍子感受区别。',
        difficulty: 3
      },
      {
        id: 'geminate',
        category: '促音',
        title: '促音「っ」（来て/切手）',
        description: '促音（っ）是一个独立音拍，发音时气流停顿一拍。中文没有类似现象，学习者容易忽略或发不出。',
        examples: [
          { word: 'きて（来て）', ipa: '/kite/', meaning: '过来', tip: '2拍，无停顿' },
          { word: 'きって（切手）', ipa: '/kitte/', meaning: '邮票', tip: '3拍，っ是独立一拍停顿' },
          { word: 'かこ（過去）', ipa: '/kako/', meaning: '过去', tip: '2拍' },
          { word: 'かっこ（括弧）', ipa: '/kakko/', meaning: '括号', tip: '3拍，っ处停顿' }
        ],
        tonguePosition: '促音时，发音器官保持后续辅音的闭塞姿势一拍时间（约0.1-0.2秒），然后释放。舌尖/舌面预先到位，停顿一拍再发音。',
        practiceTip: '用手指轻敲桌面，每拍敲一下。促音处敲但不出声。用「来手」vs「切手」感受区别。',
        difficulty: 4
      },
      {
        id: 'moraic-nasal',
        category: '撥音',
        title: '撥音「ん」— 随环境变化的鼻音',
        description: 'ん 的发音随后续音素变化（m/n/ŋ/鼻化元音），中国学习者常统一发成 n 或忽略。',
        examples: [
          { word: 'さんぽ（散歩）', ipa: '/sampo/', meaning: '散步', tip: 'ん→m（双唇鼻音）' },
          { word: 'さんねん（三年）', ipa: '/sanneɴ/', meaning: '三年', tip: 'ん→n（舌尖鼻音）' },
          { word: 'さんか（参加）', ipa: '/saŋka/', meaning: '参加', tip: 'ん→ŋ（舌根鼻音）' },
          { word: 'せんせい（先生）', ipa: '/seɰ̃seː/', meaning: '老师', tip: 'ん→鼻化元音' }
        ],
        tonguePosition: 'ん 的调音部位随后续辅音同化。在 p/b/m 前→双唇 (m)，t/d/n 前→舌尖 (n)，k/g 前→舌根 (ŋ)，元音/词末→鼻化元音。',
        practiceTip: '分别练习：m-系列（さんぽ）、n-系列（さんねん）、ŋ-系列（さんか）。感受舌头位置变化。',
        difficulty: 3
      },
      {
        id: 'pitch-accent',
        category: 'アクセント',
        title: '高低アクセント（箸/橋/端）',
        description: '日语是 pitch accent（高低重音），非 stress accent（强弱重音）。同一个词音调不同意思完全不同。中国学习者常用中文声调习惯来读日语。',
        examples: [
          { word: 'はし（箸）', ipa: '/haꜜɕi/', meaning: '筷子', tip: '头高型：ハ↓シ' },
          { word: 'はし（橋）', ipa: '/haɕiꜜ/', meaning: '桥', tip: '尾高型：ハシ↓' },
          { word: 'はし（端）', ipa: '/haɕi/', meaning: '边缘', tip: '平板型：ハシ→' },
          { word: 'あめ（雨）', ipa: '/aꜜme/', meaning: '雨', tip: '头高：ア↓メ' },
          { word: 'あめ（飴）', ipa: '/ame/', meaning: '糖', tip: '平板：アメ→' }
        ],
        tonguePosition: '日语 pitch accent 不涉及舌头位置变化，而是声带振动频率的变化。高→低调下降是不可逆的，一旦下降就不再上升。',
        practiceTip: '用音乐的方式感受：高音=do、低音=la。对比练习：雨と飴、箸と橋と端。',
        difficulty: 5
      },
      {
        id: 'vowel-devoicing',
        category: '母音無声化',
        title: '母音無声化（です→des、くさ→ksa）',
        description: '日语中 i 和 u 在清辅音之间时声带不振动（無声化）。中国学习者常完整发出这些元音，听起来不自然。',
        examples: [
          { word: 'です', ipa: '/desɯ̥/', meaning: '是', tip: 'す的u无声化' },
          { word: 'くさ（草）', ipa: '/kɯ̥sa/', meaning: '草', tip: 'く的u无声化' },
          { word: 'きく（菊）', ipa: '/kʲi̥kɯ/', meaning: '菊花', tip: 'き的i无声化' },
          { word: 'ふかい（深い）', ipa: '/ɸɯ̥kai/', meaning: '深', tip: 'ふ的u无声化' }
        ],
        tonguePosition: '舌头保持元音位置，但声带不振动，气流继续通过。就像「悄悄话」一样说这个音。唇形也保持元音形状。',
        practiceTip: '小声说「くさ」，只听到 k-s-a，中间的 u 几乎听不到。对着镜子看口型——口型还在，但没有声音。',
        difficulty: 3
      }
    ]
  },
  
  'jp-cn': {
    title: '日本人学中文 — 常见发音难点',
    description: '基于语音学研究的日本学习者中文发音问题分析',
    pairs: [
      {
        id: 'tones',
        category: '声调（四声）',
        title: '四声（mā / má / mǎ / mà）',
        description: '中文是声调语言，声调区别意义。日语没有词汇声调对立（虽有pitch accent但不具同等作用），日本学习者极易混淆四声。',
        examples: [
          { word: 'mā（妈）', ipa: '/ma˥/', meaning: '妈妈', tip: '第一声：高平调 55' },
          { word: 'má（麻）', ipa: '/ma˧˥/', meaning: '麻', tip: '第二声：中升调 35' },
          { word: 'mǎ（马）', ipa: '/ma˨˩˦/', meaning: '马', tip: '第三声：降升调 214' },
          { word: 'mà（骂）', ipa: '/ma˥˩/', meaning: '骂', tip: '第四声：全降调 51' },
          { word: 'ma（吗）', ipa: '/ma/', meaning: '疑问', tip: '轻声：短而轻' }
        ],
        tonguePosition: '声调由声带振动频率变化产生，舌头位置不变但喉部肌肉紧张度变化。第一声：喉部稳定紧张。第二声：喉部由松变紧。第三声：喉部先紧后松再紧。第四声：喉部由紧骤松。',
        practiceTip: '用手势辅助：一声→（水平滑动手）、二声↗（向上划）、三声∨（下上弧线）、四声↘（向下砍）。配合头部动作加强记忆。',
        difficulty: 5
      },
      {
        id: 'retroflex',
        category: '捲舌音',
        title: '捲舌音（zh / ch / sh / r）',
        description: '日语没有捲舌音（そり舌音），日本学习者常把 zh→j、ch→q、sh→x、r→l，导致「知道」变「机道」。',
        examples: [
          { word: '知 zhī', ipa: '/ʈʂɨ˥/', meaning: '知道', tip: '舌尖卷起，抵硬腭前' },
          { word: '吃 chī', ipa: '/ʈʂʰɨ˥/', meaning: '吃', tip: '同上+送气' },
          { word: '师 shī', ipa: '/ʂɨ˥/', meaning: '老师', tip: '舌尖卷起，摩擦' },
          { word: '日 rì', ipa: '/ʐɨ˥˩/', meaning: '太阳', tip: '捲舌+声带振动' },
          { word: '鸡 jī', ipa: '/tɕi˥/', meaning: '鸡', tip: '对比：舌面音，舌尖不卷' }
        ],
        tonguePosition: '捲舌：舌尖向后卷起，接近硬腭前部（alveolar ridge 后方）。舌尖不接触牙齿。舌面音：舌面前部抬起接触硬腭，舌尖在下齿龈。关键区别：舌尖位置！',
        practiceTip: '先练习单纯卷舌头（舌尖向后弯），然后加入发音。对比练习：知-鸡、吃-七、师-西。',
        difficulty: 4
      },
      {
        id: 'aspiration',
        category: '有気音・無気音',
        title: '送气 vs 不送气（b/p、d/t、g/k）',
        description: '日语没有送气/不送气对立，日语的清音可以送气也可不送气（不区别意义）。日本学习者常把中文不送气清音发成日语濁音，或混淆送气与否。',
        examples: [
          { word: '爸 bà', ipa: '/pa˥˩/', meaning: '爸爸', tip: '不送气清音 p（=日语ぱ行无气流）' },
          { word: '怕 pà', ipa: '/pʰa˥˩/', meaning: '害怕', tip: '送气清音 pʰ（强气流）' },
          { word: '大 dà', ipa: '/ta˥˩/', meaning: '大', tip: '不送气清音 t' },
          { word: '踏 tà', ipa: '/tʰa˥˩/', meaning: '踩', tip: '送气清音 tʰ' },
          { word: '哥 gē', ipa: '/kɤ˥/', meaning: '哥哥', tip: '不送气清音 k' },
          { word: '科 kē', ipa: '/kʰɤ˥/', meaning: '科学', tip: '送气清音 kʰ' }
        ],
        tonguePosition: '送气音：辅音释放后有明显的强气流（把纸巾放在嘴前测试——送气音会把纸巾吹动）。不送气音：释放时气流微弱。注意中文不送气清音≠日语濁音（日语濁音声带振动）。',
        practiceTip: '用纸巾法：发 bà（爸）时纸巾不动，发 pà（怕）时纸巾被吹动。每组对比练习。',
        difficulty: 4
      },
      {
        id: 'nasal-finals',
        category: '鼻音韻尾',
        title: '前鼻音 n vs 後鼻音 ng（金/京、心/星）',
        description: '日语只有一个撥音ん（位置随环境变化），日本学习者难以区分中文前鼻音-n和后鼻音-ŋ。',
        examples: [
          { word: '金 jīn', ipa: '/tɕin˥/', meaning: '金子', tip: '前鼻音：舌尖抵上齿龈' },
          { word: '京 jīng', ipa: '/tɕiŋ˥/', meaning: '北京', tip: '后鼻音：舌根抵软腭' },
          { word: '心 xīn', ipa: '/ɕin˥/', meaning: '心脏', tip: '前鼻音 -n' },
          { word: '星 xīng', ipa: '/ɕiŋ˥/', meaning: '星星', tip: '后鼻音 -ŋ' },
          { word: '船 chuán', ipa: '/ʈʂʰwan˧˥/', meaning: '船', tip: '前鼻音 -n' },
          { word: '床 chuáng', ipa: '/ʈʂʰwaŋ˧˥/', meaning: '床', tip: '后鼻音 -ŋ' }
        ],
        tonguePosition: '前鼻音 (-n)：舌尖抵住上齿龈，气流从鼻腔出。后鼻音 (-ŋ)：舌根抬起抵住软腭，舌尖在下齿后方。关键：舌尖位置完全不同！',
        practiceTip: '发 -n 时咬住舌尖（轻轻），发 -ŋ 时舌尖绝对不能碰到上腭。对镜观察舌头位置。',
        difficulty: 4
      },
      {
        id: 'jqx',
        category: '舌面音',
        title: 'j / q / x（鸡/七/西）',
        description: '这三个是舌面音，日语中没有完全对应的音。日本学习者容易发成日语ジャ行、チャ行、シャ行，但调音部位不同。',
        examples: [
          { word: '鸡 jī', ipa: '/tɕi˥/', meaning: '鸡', tip: '舌面抵硬腭，不捲舌' },
          { word: '七 qī', ipa: '/tɕʰi˥/', meaning: '七', tip: '舌面+送气' },
          { word: '西 xī', ipa: '/ɕi˥/', meaning: '西', tip: '舌面摩擦音' },
          { word: 'ジ (ji)', ipa: '/dʑi/', meaning: '（日语）', tip: '对比：日语是硬腭音，更后' }
        ],
        tonguePosition: 'j/q/x：舌面前部抬起接触/接近硬腭前部，舌尖自然放在下齿龈后方（不捲舌！）。与捲舌音zh/ch/sh的关键区别：舌尖在下不在上。',
        practiceTip: '发 j/q/x 时舌尖轻轻抵住下齿，确保舌尖没有向上卷。对比：jī（鸡）vs zhī（知），感受舌尖位置。',
        difficulty: 3
      }
    ]
  }
};

// Export for use
if (typeof module !== 'undefined') module.exports = PRONUNCIATION_DATA;
