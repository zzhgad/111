/* ========================================
   塔罗牌占卜 — 脚本逻辑
   ======================================== */

// ==========================================
// 1. 配置
// ==========================================
const CONFIG = {
    apiKey: 'sk-b942a148333043608b302efc68d2e0a7',
    apiUrl: 'https://api.deepseek.com/chat/completions',
    model: 'deepseek-chat',
};

// ==========================================
// 2. 塔罗牌完整数据（78张）
// ==========================================
const TAROT_DECK = [
    // === 大阿尔卡纳 22张 ===
    { id: 0, name: '愚者', nameEn: 'The Fool', arcana: 'major', suit: null,
      upright: '新的开始 冒险 天真 无限可能', reversed: '鲁莽 轻率 犹豫不决 错失良机',
      meaningUp: '一个全新的开始，充满无限可能。你正站在人生的十字路口，带着纯真的心踏上未知的旅程。',
      meaningRev: '你可能因为犹豫或鲁莽而错过了机会。需要停下来审视自己的选择，不要被表面迷惑。' },
    { id: 1, name: '魔术师', nameEn: 'The Magician', arcana: 'major', suit: null,
      upright: '创造力 技能 意志力 专注', reversed: '欺骗 能力不足 意志薄弱 潜力浪费',
      meaningUp: '你拥有实现目标所需的一切资源和能力。现在是行动的时刻，集中你的意志力。',
      meaningRev: '你可能没有发挥出真正的潜力，或者有人在欺骗你。审视自己是否在浪费才能。' },
    { id: 2, name: '女祭司', nameEn: 'The High Priestess', arcana: 'major', suit: null,
      upright: '直觉 潜意识 神秘 内在智慧', reversed: '忽视直觉 隐藏的秘密 肤浅 情绪封闭',
      meaningUp: '相信你的直觉和内心的声音。有些答案不在表面，需要向内探索。保持耐心和安静。',
      meaningRev: '你可能忽略了自己的直觉，或者有些隐藏的秘密需要被揭示。不要压抑内心的声音。' },
    { id: 3, name: '皇后', nameEn: 'The Empress', arcana: 'major', suit: null,
      upright: '丰饶 母性 自然 感官享受', reversed: '依赖 创造力受阻 匮乏 情感窒息',
      meaningUp: '丰盛正在到来。这是孕育新事物、享受生活美好的时刻。拥抱你的感官和情感。',
      meaningRev: '你可能过于依赖他人，或者创造力受到了阻碍。需要找回与自然的连接。' },
    { id: 4, name: '皇帝', nameEn: 'The Emperor', arcana: 'major', suit: null,
      upright: '权威 秩序 稳定 领导力', reversed: '专制 失控 缺乏纪律 滥用权力',
      meaningUp: '建立秩序和结构的时候到了。你需要以理性和权威来掌控局面，做出果断的决定。',
      meaningRev: '你可能面临权力滥用或失控的局面。需要反思自己是否过于专制，或是否缺乏必要的纪律。' },
    { id: 5, name: '教皇', nameEn: 'The Hierophant', arcana: 'major', suit: null,
      upright: '传统 信仰 指导 教育', reversed: '反叛 非传统 盲目追随 教条束缚',
      meaningUp: '寻求智慧的指引，无论是来自导师、传统还是信仰体系。遵循既定的规则和仪式。',
      meaningRev: '你可能感到被传统或教条束缚。是时候打破常规，寻找自己的信仰之路。' },
    { id: 6, name: '恋人', nameEn: 'The Lovers', arcana: 'major', suit: null,
      upright: '爱情 和谐 选择 结合', reversed: '分离 价值观冲突 错误选择 不和谐',
      meaningUp: '你面临重要的选择，尤其在关系和价值观方面。听从内心的召唤，做出真诚的决定。',
      meaningRev: '关系中可能出现不和谐或价值观冲突。需要重新审视你的选择，找到内心的平衡。' },
    { id: 7, name: '战车', nameEn: 'The Chariot', arcana: 'major', suit: null,
      upright: '胜利 意志力 掌控 前进', reversed: '失控 挫败 方向错误 内部冲突',
      meaningUp: '凭借意志力和决心，你能够克服任何障碍。保持对方向的控制，勇往直前。',
      meaningRev: '你可能失去了对局面的掌控，或内心产生了冲突。需要调整方向，重新获得主导权。' },
    { id: 8, name: '力量', nameEn: 'Strength', arcana: 'major', suit: null,
      upright: '勇气 内在力量 耐心 同情', reversed: '软弱 自我怀疑 失控 缺乏勇气',
      meaningUp: '真正的力量来自内心。用温柔和耐心驯服你内心的野兽，而非蛮力。',
      meaningRev: '你可能感到软弱或缺乏自信。需要找回内心的力量，相信自己的韧性。' },
    { id: 9, name: '隐士', nameEn: 'The Hermit', arcana: 'major', suit: null,
      upright: '内省 孤独 指引 智慧', reversed: '孤立 逃避 拒绝反思 过度独处',
      meaningUp: '暂时退隐，向内寻找答案。这是一个需要安静沉思的时刻。智慧来自内心深处。',
      meaningRev: '你可能过于孤立自己，或逃避了必要的反思。需要在独处和社交之间找到平衡。' },
    { id: 10, name: '命运之轮', nameEn: 'Wheel of Fortune', arcana: 'major', suit: null,
      upright: '命运 转折 机遇 循环', reversed: '厄运 抵抗变化 失控的命运',
      meaningUp: '命运之轮正在转动，重要的转变即将到来。接受变化，抓住机遇，顺势而为。',
      meaningRev: '你可能正在抗拒不可避免的变化。接受命运的安排，从另一个角度看待眼前的挑战。' },
    { id: 11, name: '正义', nameEn: 'Justice', arcana: 'major', suit: null,
      upright: '公正 真理 因果 责任', reversed: '不公 逃避责任 偏见 失衡',
      meaningUp: '公正的结果将会到来。你的选择和行为会产生相应的后果。诚实地面对真相。',
      meaningRev: '可能面临不公正的对待，或你在逃避应承担的责任。需要正视事实，恢复平衡。' },
    { id: 12, name: '倒吊人', nameEn: 'The Hanged Man', arcana: 'major', suit: null,
      upright: '牺牲 换个角度 放手 等待', reversed: '固执 无谓牺牲 停滞不前 拒绝放手',
      meaningUp: '暂时停下来，以不同的视角看待问题。有时候放手不是放弃，而是另一种形式的获得。',
      meaningRev: '你可能在做无谓的牺牲，或者陷入了停滞。需要反思自己是否在拒绝改变。' },
    { id: 13, name: '死神', nameEn: 'Death', arcana: 'major', suit: null,
      upright: '转变 结束 重生 放下', reversed: '抗拒改变 停滞 恐惧转变 拖延结束',
      meaningUp: '一个重要的阶段即将结束，为新的开始腾出空间。拥抱转变，结束也是一种新生。',
      meaningRev: '你可能在抗拒必要的结束和改变。对未知的恐惧让你停滞不前。放手才能前行。' },
    { id: 14, name: '节制', nameEn: 'Temperance', arcana: 'major', suit: null,
      upright: '平衡 适度 耐心 调和', reversed: '失衡 过度 缺乏耐心 冲突',
      meaningUp: '寻找生活中的平衡。避免极端，以适度和耐心来调和不同的事物，达到和谐。',
      meaningRev: '你的生活可能失去了平衡。需要避免过度或极端的行为，找回内在的协调。' },
    { id: 15, name: '恶魔', nameEn: 'The Devil', arcana: 'major', suit: null,
      upright: '束缚 欲望 物质主义 阴影', reversed: '解脱 觉醒 打破枷锁 正视阴影',
      meaningUp: '你可能被某种欲望、关系或习惯所束缚。正视你内心的阴影和恐惧。',
      meaningRev: '你开始意识到自己被束缚并寻求解脱。打破枷锁的时刻到了，勇敢面对你的阴影。' },
    { id: 16, name: '高塔', nameEn: 'The Tower', arcana: 'major', suit: null,
      upright: '突变 崩溃 启示 颠覆', reversed: '避免灾难 恐惧改变 勉强维系 推迟清算',
      meaningUp: '一场突如其来的改变将打破旧有的结构。虽然痛苦，但这是必要的觉醒和重建。',
      meaningRev: '你可能在推迟不可避免的改变。勉强维持的表面随时可能崩塌。接受重建。' },
    { id: 17, name: '星星', nameEn: 'The Star', arcana: 'major', suit: null,
      upright: '希望 灵感 疗愈 信念', reversed: '绝望 缺乏信心 迷失 忽视灵感',
      meaningUp: '在经历了风暴之后，希望之光照亮前路。保持信心，宇宙在为你指引方向。',
      meaningRev: '你可能感到绝望或失去了方向。自我怀疑遮蔽了希望之光。重新寻找内心的星星。' },
    { id: 18, name: '月亮', nameEn: 'The Moon', arcana: 'major', suit: null,
      upright: '幻象 恐惧 潜意识 直觉', reversed: '恐惧消散 真相浮现 揭开幻象 混乱缓解',
      meaningUp: '看似清晰的道路上充满了幻象和不安。相信直觉穿越迷雾，真相隐藏在表面之下。',
      meaningRev: '迷雾正在散开，真相渐渐浮现。你的恐惧开始消退，能够更清晰地看待事物。' },
    { id: 19, name: '太阳', nameEn: 'The Sun', arcana: 'major', suit: null,
      upright: '快乐 成功 活力 光明', reversed: '暂时的挫折 快乐被遮蔽 过度自信',
      meaningUp: '阳光普照，充满喜悦和活力。这是一个成功、幸福和光明正大的时刻。享受当下。',
      meaningRev: '虽然有些许阴霾，但阳光仍然存在。不要让小的挫折遮蔽了你的快乐。' },
    { id: 20, name: '审判', nameEn: 'Judgement', arcana: 'major', suit: null,
      upright: '觉醒 重生 召唤 清算', reversed: '逃避召唤 悔恨 拒绝反思 自我怀疑',
      meaningUp: '这是觉醒和重新评估的时刻。回应内心的召唤，从过去的经历中获得智慧和重生。',
      meaningRev: '你可能在逃避内心的召唤或拒绝面对过去。别再自我怀疑，是时候认真审视自己了。' },
    { id: 21, name: '世界', nameEn: 'The World', arcana: 'major', suit: null,
      upright: '完成 圆满 达成 旅程', reversed: '未完成 延迟 缺乏满足感 停滞',
      meaningUp: '一个重要的旅程已经完成。这是庆祝、圆满和成就的时刻。你已经达到了重要的里程碑。',
      meaningRev: '你可能还没到达预期的终点，或完成感被延迟了。但旅程本身就是收获。' },

    // === 小阿尔卡纳：权杖 (Wands) — 14张 ===
    { id: 22, name: '权杖王牌', nameEn: 'Ace of Wands', arcana: 'minor', suit: 'wands',
      upright: '灵感 新开始 激情 创造力', reversed: '延迟 缺乏方向 创意受阻 虚假开始',
      meaningUp: '一个新的创造性灵感或激情项目即将诞生。抓住这股能量，勇敢开始。',
      meaningRev: '创意或计划可能被延迟。需要重新确认你的方向，别让热情被犹豫浇灭。' },
    { id: 23, name: '权杖二', nameEn: 'Two of Wands', arcana: 'minor', suit: 'wands',
      upright: '规划 远见 决策 探索', reversed: '犹豫 计划不周 害怕未知 限制',
      meaningUp: '你正站在选择的节点上，展望未来。制定长远计划，准备迈出舒适区。',
      meaningRev: '可能对未来感到迷茫，计划迟迟无法落地。需要理清优先次序。' },
    { id: 24, name: '权杖三', nameEn: 'Three of Wands', arcana: 'minor', suit: 'wands',
      upright: '扩展 远见 领先 成长', reversed: '挫折 延误 视野狭窄 计划受阻',
      meaningUp: '你的计划正在顺利推进，前景广阔。继续保持远见，扩展你的视野。',
      meaningRev: '项目可能遇到了障碍或延误。需要重新评估计划，调整策略。' },
    { id: 25, name: '权杖四', nameEn: 'Four of Wands', arcana: 'minor', suit: 'wands',
      upright: '庆祝 安定 和谐 归属', reversed: '不稳定 家庭冲突 短暂快乐 缺乏归属',
      meaningUp: '值得庆祝的时刻，生活进入稳定和和谐的阶段。享受与亲友相聚的时光。',
      meaningRev: '家庭或生活环境可能存在不稳定因素。快乐的时光可能是暂时的。' },
    { id: 26, name: '权杖五', nameEn: 'Five of Wands', arcana: 'minor', suit: 'wands',
      upright: '竞争 冲突 挑战 辩论', reversed: '避免冲突 达成共识 内耗 失去竞争动力',
      meaningUp: '你正面临竞争和挑战。这是健康的辩论和成长的契机，在冲突中成长。',
      meaningRev: '冲突正在缓解，或者你在避免必要的竞争。需要在冲突与和谐之间找到平衡。' },
    { id: 27, name: '权杖六', nameEn: 'Six of Wands', arcana: 'minor', suit: 'wands',
      upright: '胜利 认可 自信 进步', reversed: '失败 嫉妒 缺乏认可 骄傲过度',
      meaningUp: '胜利就在眼前，你的努力将获得认可。带着自信迎接属于你的荣誉。',
      meaningRev: '可能遭遇暂时的挫败，或你的成就会招致他人的嫉妒。保持谦逊。' },
    { id: 28, name: '权杖七', nameEn: 'Seven of Wands', arcana: 'minor', suit: 'wands',
      upright: '坚持 防守 勇气 立场', reversed: '退让 放弃 被压倒 信心动摇',
      meaningUp: '你需要坚守自己的立场，面对压力和挑战。不要退缩，你的勇气将赢得尊重。',
      meaningRev: '你可能快要撑不住了。需要考虑是否应该退一步，或者重新寻找力量。' },
    { id: 29, name: '权杖八', nameEn: 'Eight of Wands', arcana: 'minor', suit: 'wands',
      upright: '迅速 行动 进展 消息', reversed: '延误 混乱 行动受阻 错过时机',
      meaningUp: '事情正在快速推进。好消息即将到来，抓住这个势头行动。箭已离弦。',
      meaningRev: '进展被延迟，或者事情变得混乱。需要理清头绪，等待合适的时机。' },
    { id: 30, name: '权杖九', nameEn: 'Nine of Wands', arcana: 'minor', suit: 'wands',
      upright: '韧性 坚持 最后防线 警觉', reversed: '放弃 精疲力竭 偏执 拒绝帮助',
      meaningUp: '你已经很累了，但离终点只有一步之遥。坚持住，你比想象中更坚韧。',
      meaningRev: '你可能已经筋疲力尽，到了放弃的边缘。接受帮助，别再一个人硬撑。' },
    { id: 31, name: '权杖十', nameEn: 'Ten of Wands', arcana: 'minor', suit: 'wands',
      upright: '负担 责任 压力 完成', reversed: '放下 减负 推卸责任 过度劳累',
      meaningUp: '你背负了太多责任和压力。虽然能够完成，但需要考虑是否应该分担。',
      meaningRev: '是时候放下过重的负担了。学会拒绝，不要把所有责任都揽在自己身上。' },
    { id: 32, name: '权杖侍从', nameEn: 'Page of Wands', arcana: 'minor', suit: 'wands',
      upright: '探索 热情 新消息 冒险', reversed: '缺乏方向 坏消息 兴趣缺失 浅尝辄止',
      meaningUp: '一个新的探索方向或冒险即将出现。带着好奇心去尝试，收获新的体验。',
      meaningRev: '你可能缺乏明确的方向，或者新鲜感很快消退。需要找到真正让你兴奋的事。' },
    { id: 33, name: '权杖骑士', nameEn: 'Knight of Wands', arcana: 'minor', suit: 'wands',
      upright: '行动 冲劲 激情 冒险', reversed: '冲动 鲁莽 拖延 缺乏后续',
      meaningUp: '充满热情和行动力的能量，适合大胆追求你的目标。勇敢出发！',
      meaningRev: '过于冲动可能导致失误，或者热情来得快去得也快。三思而后行。' },
    { id: 34, name: '权杖皇后', nameEn: 'Queen of Wands', arcana: 'minor', suit: 'wands',
      upright: '自信 魅力 独立 温暖', reversed: '嫉妒 自我怀疑 专横 缺乏魅力',
      meaningUp: '你散发着自信和魅力，能够温暖地领导他人。相信你的直觉和创造力。',
      meaningRev: '可能对自己失去信心，或变得专横冷漠。需要找回内心的温暖和力量。' },
    { id: 35, name: '权杖国王', nameEn: 'King of Wands', arcana: 'minor', suit: 'wands',
      upright: '领导力 远见 创业精神 荣誉', reversed: '专制 冲动 期望过高 滥用权力',
      meaningUp: '你具备强大的领导力和远见，可以开创事业。以荣誉和正直来领导他人。',
      meaningRev: '权力可能让你变得专制或脱离现实。不要让自己的野心压制了他人。' },

    // === 小阿尔卡纳：圣杯 (Cups) — 14张 ===
    { id: 36, name: '圣杯王牌', nameEn: 'Ace of Cups', arcana: 'minor', suit: 'cups',
      upright: '爱 情感 直觉 创造', reversed: '情感空虚 压抑 拒绝爱 创造力受阻',
      meaningUp: '新的情感或爱的开始正在涌现。打开心扉，让爱和直觉流动。',
      meaningRev: '你可能在压抑自己的情感，或拒绝接受爱。需要重新敞开你的心。' },
    { id: 37, name: '圣杯二', nameEn: 'Two of Cups', arcana: 'minor', suit: 'cups',
      upright: '结合 伙伴 相互吸引 和谐', reversed: '分手 不信任 失衡 感情破裂',
      meaningUp: '一段美好的关系或合作正在形成。双方互相尊重和吸引，充满和谐。',
      meaningRev: '关系中可能出现裂痕或不信任。需要重新审视这段关系是否平衡。' },
    { id: 38, name: '圣杯三', nameEn: 'Three of Cups', arcana: 'minor', suit: 'cups',
      upright: '友谊 庆祝 团聚 快乐', reversed: '过度社交 表面快乐 友谊问题 孤立',
      meaningUp: '与朋友欢聚和庆祝的时刻。享受社交的快乐和真诚的友谊。',
      meaningRev: '社交可能变得过于浮夸，或者友谊出现了问题。需要珍视真正的关系。' },
    { id: 39, name: '圣杯四', nameEn: 'Four of Cups', arcana: 'minor', suit: 'cups',
      upright: '沉思 不满 冷漠 新机会', reversed: '觉醒 接受 新动力 抓住机会',
      meaningUp: '你可能对现状感到不满或厌倦，却忽略了眼前的机会。需要重新审视生活。',
      meaningRev: '你开始从冷漠中走出来，注意到新的可能性。是时候重新投入生活了。' },
    { id: 40, name: '圣杯五', nameEn: 'Five of Cups', arcana: 'minor', suit: 'cups',
      upright: '失去 悲伤 遗憾 失望', reversed: '接受 恢复 希望 向前看',
      meaningUp: '你正为失去而悲伤。但不要只看到倒下的杯子，身后还有两个立着的。',
      meaningRev: '你正在从失落中恢复，开始看到希望。接受过去，向前迈进。' },
    { id: 41, name: '圣杯六', nameEn: 'Six of Cups', arcana: 'minor', suit: 'cups',
      upright: '回忆 怀旧 童真 善意的礼物', reversed: '沉溺过去 无法成长 拒绝现实 理想化',
      meaningUp: '美好的回忆或旧友可能会出现。保持童真的同时，也要活在当下。',
      meaningRev: '你可能过于沉溺于过去的美好，无法面对现实。过去是美好的，但未来在等你。' },
    { id: 42, name: '圣杯七', nameEn: 'Seven of Cups', arcana: 'minor', suit: 'cups',
      upright: '幻想 选择 幻想 可能性', reversed: '清醒 做出选择 现实 目标明确',
      meaningUp: '你面前有很多诱人的选择。但并非所有都是真实的，需要辨别真伪。',
      meaningRev: '你开始看清现实，从众多幻想中做出清醒的选择。脚踏实地地前进。' },
    { id: 43, name: '圣杯八', nameEn: 'Eight of Cups', arcana: 'minor', suit: 'cups',
      upright: '离开 追寻 厌倦 更深的追寻', reversed: '停留 恐惧改变 漂泊 无法离开',
      meaningUp: '你感到需要离开熟悉的环境，去寻找更有意义的东西。这是一段追寻之旅。',
      meaningRev: '你可能恐惧离开，或不知该去往何方。需要鼓起勇气，或者暂时停留。' },
    { id: 44, name: '圣杯九', nameEn: 'Nine of Cups', arcana: 'minor', suit: 'cups',
      upright: '满足 愿望实现 幸福 舒适', reversed: '不满足 贪婪 表面幸福 愿望落空',
      meaningUp: '你的愿望即将实现，内心充满满足感。这是享受丰盛成果的时刻。',
      meaningRev: '拥有物质却可能内心空虚。真正的满足不在于外物，而在于感恩已有。' },
    { id: 45, name: '圣杯十', nameEn: 'Ten of Cups', arcana: 'minor', suit: 'cups',
      upright: '幸福 家庭 和谐 情感圆满', reversed: '家庭不睦 破碎的梦想 不和谐',
      meaningUp: '情感和家庭生活达到圆满和谐的状态。这是真正的幸福和满足。',
      meaningRev: '家庭或情感关系中可能存在不和谐。需要修复破碎的梦想。' },
    { id: 46, name: '圣杯侍从', nameEn: 'Page of Cups', arcana: 'minor', suit: 'cups',
      upright: '创意 直觉 情感消息 浪漫', reversed: '情感不成熟 创意受阻 坏消息 逃避',
      meaningUp: '一个关于创意或情感的好消息即将到来。跟随你的直觉，拥抱浪漫。',
      meaningRev: '可能在情感上不够成熟，或创意被压制。需要诚实地面对自己的感受。' },
    { id: 47, name: '圣杯骑士', nameEn: 'Knight of Cups', arcana: 'minor', suit: 'cups',
      upright: '浪漫 魅力 想象 追求理想', reversed: '不切实际 情感波动 幻灭 欺骗',
      meaningUp: '一位浪漫的梦想家，带着情感和想象力去追求理想。追随心之所向。',
      meaningRev: '可能过于理想化或不切实际。浪漫的幻想可能遮蔽了现实。' },
    { id: 48, name: '圣杯皇后', nameEn: 'Queen of Cups', arcana: 'minor', suit: 'cups',
      upright: '同情 直觉 温柔 情感深度', reversed: '情感泛滥 依赖 自我封闭 过度敏感',
      meaningUp: '你拥有深厚的情感和敏锐的直觉，能够温暖地关怀他人。保持情感的平衡。',
      meaningRev: '可能过度敏感或依赖他人。需要在关怀他人和照顾自己之间找到平衡。' },
    { id: 49, name: '圣杯国王', nameEn: 'King of Cups', arcana: 'minor', suit: 'cups',
      upright: '情感成熟 包容 智慧 自制', reversed: '情感操控 压抑 冷漠 情绪波动',
      meaningUp: '你在情感上非常成熟，能够以智慧和包容来处理情绪。是情感上的领导者。',
      meaningRev: '可能在情感上变得操控或压抑。需要释放积压的情绪，恢复冷静。' },

    // === 小阿尔卡纳：宝剑 (Swords) — 14张 ===
    { id: 50, name: '宝剑王牌', nameEn: 'Ace of Swords', arcana: 'minor', suit: 'swords',
      upright: '真理 清晰 突破 新思维', reversed: '混乱 错误信息 暴力 思维受阻',
      meaningUp: '一个清晰的洞见或真相即将浮现。你有能力穿透迷雾，找到解决方案。',
      meaningRev: '思维可能陷入混乱，或被错误信息所困扰。需要重新整理思路。' },
    { id: 51, name: '宝剑二', nameEn: 'Two of Swords', arcana: 'minor', suit: 'swords',
      upright: '抉择 僵局 平衡 回避', reversed: '信息过载 错误决定 无法抉择 内心冲突',
      meaningUp: '你困在两个选择之间难以抉择。需要更多的信息，或者暂时退一步。',
      meaningRev: '可能做出错误的决定，或信息太多让你更困惑。相信直觉做出选择。' },
    { id: 52, name: '宝剑三', nameEn: 'Three of Swords', arcana: 'minor', suit: 'swords',
      upright: '心碎 悲伤 背叛 伤痛', reversed: '疗愈 释怀 从伤痛中恢复 原谅',
      meaningUp: '你正经历心痛和悲伤。这是痛苦的时刻，但面对伤痛才能真正治愈。',
      meaningRev: '你正在从伤痛中恢复。虽然过程艰难，但疗愈已经开始了。' },
    { id: 53, name: '宝剑四', nameEn: 'Four of Swords', arcana: 'minor', suit: 'swords',
      upright: '休息 退隐 恢复 沉思', reversed: '焦躁 无法休息 恢复期结束 重新出发',
      meaningUp: '你需要暂停一切，好好休息。这是恢复精神和身体的必要时刻。',
      meaningRev: '你已经休息够了，是时候重新出发。但要注意别一下子冲得太猛。' },
    { id: 54, name: '宝剑五', nameEn: 'Five of Swords', arcana: 'minor', suit: 'swords',
      upright: '冲突 胜利 空虚 欺凌', reversed: '和解 放下 寻求和平 从冲突中恢复',
      meaningUp: '你可能在冲突中获胜了，但代价是什么？这种胜利可能是空虚的。',
      meaningRev: '冲突正在解决中，和解成为可能。放下胜负之心，寻求真正的和平。' },
    { id: 55, name: '宝剑六', nameEn: 'Six of Swords', arcana: 'minor', suit: 'swords',
      upright: '过渡 疗愈 前行 搬家', reversed: '停滞 无法放下 回到过去 情绪包袱',
      meaningUp: '你正在从一个困难时期过渡到平静的水域。带着必要的回忆，轻装前行。',
      meaningRev: '你可能无法放手过去，导致停滞不前。需要处理那些拖累你的情绪包袱。' },
    { id: 56, name: '宝剑七', nameEn: 'Seven of Swords', arcana: 'minor', suit: 'swords',
      upright: '策略 狡猾 隐蔽 欺骗', reversed: '暴露 真相大白 悔改 被识破',
      meaningUp: '某种隐蔽的策略或秘密行动正在进行。需要注意可能存在的欺骗。',
      meaningRev: '隐藏的真相即将被揭示。任何欺骗都无法长久，诚实才是最好的策略。' },
    { id: 57, name: '宝剑八', nameEn: 'Eight of Swords', arcana: 'minor', suit: 'swords',
      upright: '束缚 局限 无力感 自我限制', reversed: '解放 突破 新视角 自由',
      meaningUp: '你感到被困住了，但这种束缚很大程度上是自我施加的。你需要一个新视角。',
      meaningRev: '你正在挣脱束缚，重新获得自由。限制正在解除，你能看到新的可能。' },
    { id: 58, name: '宝剑九', nameEn: 'Nine of Swords', arcana: 'minor', suit: 'swords',
      upright: '焦虑 噩梦 恐惧 内疚', reversed: '缓解 重获希望 面对恐惧 康复',
      meaningUp: '焦虑和恐惧正在困扰你，可能是内心深处的不安。记住，最黑暗的时刻终将过去。',
      meaningRev: '焦虑正在缓解，你开始面对自己的恐惧。光明开始照进黑暗之中。' },
    { id: 59, name: '宝剑十', nameEn: 'Ten of Swords', arcana: 'minor', suit: 'swords',
      upright: '终结 痛苦 背叛 谷底', reversed: '恢复 重生 从谷底反弹 吸取教训',
      meaningUp: '这是结束的时刻，虽然痛苦，但已经触底。触底之后，只有反弹。',
      meaningRev: '你正在从最糟糕的状况中恢复。已经经历了最坏的，接下来只有向好。' },
    { id: 60, name: '宝剑侍从', nameEn: 'Page of Swords', arcana: 'minor', suit: 'swords',
      upright: '好奇心 新想法 警觉 分析', reversed: '流言 冷漠 缺乏分析 恶意',
      meaningUp: '新的想法和信息正在出现。保持警觉和好奇心，但也要注意言行。',
      meaningRev: '可能有人散布流言，或你在沟通中过于尖锐。谨慎对待你接收到的信息。' },
    { id: 61, name: '宝剑骑士', nameEn: 'Knight of Swords', arcana: 'minor', suit: 'swords',
      upright: '果断 迅速 进取 雄心', reversed: '鲁莽 冲动 攻击性 不顾后果',
      meaningUp: '果断和迅速的行动力是你的优势。明确目标后，毫不犹豫地前进。',
      meaningRev: '过于冲动可能带来麻烦。在行动之前需要多思考，避免伤害他人。' },
    { id: 62, name: '宝剑皇后', nameEn: 'Queen of Swords', arcana: 'minor', suit: 'swords',
      upright: '清晰 独立 洞察 智慧', reversed: '刻薄 偏见 疏离 过于理性',
      meaningUp: '你拥有清晰的思维和独立的判断力。以智慧和洞察来看待问题。',
      meaningRev: '可能变得过于苛刻或冷漠。需要在理性和共情之间找到平衡。' },
    { id: 63, name: '宝剑国王', nameEn: 'King of Swords', arcana: 'minor', suit: 'swords',
      upright: '权威 真理 分析 公正', reversed: '专制 操纵 不公 严苛',
      meaningUp: '你以清晰的分析和公正的判断来解决问题。理性是最有力的武器。',
      meaningRev: '可能变得专制或利用信息来操纵他人。不要让权力腐蚀你的判断。' },

    // === 小阿尔卡纳：星币 (Pentacles) — 14张 ===
    { id: 64, name: '星币王牌', nameEn: 'Ace of Pentacles', arcana: 'minor', suit: 'pentacles',
      upright: '财富 机会 稳固 新开始', reversed: '错失 财务问题 延迟 贪婪',
      meaningUp: '一个稳固的新机会即将出现，可能是财务、事业或健康方面的。抓住它。',
      meaningRev: '可能错过了一个好机会，或财务上出现了问题。需要重新规划。' },
    { id: 65, name: '星币二', nameEn: 'Two of Pentacles', arcana: 'minor', suit: 'pentacles',
      upright: '平衡 灵活 适应 多任务', reversed: '失衡 混乱 财务困扰 不堪重负',
      meaningUp: '你正在同时处理多件事情，需要灵活地保持平衡。量力而行。',
      meaningRev: '你可能已经不堪重负，事态失去了控制。需要精简任务，寻求平衡。' },
    { id: 66, name: '星币三', nameEn: 'Three of Pentacles', arcana: 'minor', suit: 'pentacles',
      upright: '合作 技能 规划 精进', reversed: '缺乏合作 技能不足 规划问题 粗制滥造',
      meaningUp: '通过与他人的合作，你的技能正在提升。这是一个学习和打磨的过程。',
      meaningRev: '合作可能出现了问题，或技能需要继续打磨。不要急于求成。' },
    { id: 67, name: '星币四', nameEn: 'Four of Pentacles', arcana: 'minor', suit: 'pentacles',
      upright: '守财 控制 稳定 保守', reversed: '挥霍 放手 过度控制 财务失控',
      meaningUp: '你正在牢牢守住你的资源。但过于保守也可能让你错过机会。',
      meaningRev: '可能在财务上失去了控制，或者在学会放手。需要找到适当的平衡。' },
    { id: 68, name: '星币五', nameEn: 'Five of Pentacles', arcana: 'minor', suit: 'pentacles',
      upright: '匮乏 困境 被忽视 寻求帮助', reversed: '恢复 重获安稳 新的机会 走出困境',
      meaningUp: '你可能正经历物质或精神上的匮乏。但帮助就在附近，不要太骄傲而忽视它。',
      meaningRev: '困境正在缓解，你开始找到出路。接受那些曾经错过的帮助。' },
    { id: 69, name: '星币六', nameEn: 'Six of Pentacles', arcana: 'minor', suit: 'pentacles',
      upright: '给予 接受 分享 平衡', reversed: '施舍 不平等 欠债 贪婪',
      meaningUp: '给予和接受的平衡。你可能会收到帮助，或者分享你的资源给需要的人。',
      meaningRev: '给予和接受之间可能存在不平等。注意不要把施舍当作慷慨。' },
    { id: 70, name: '星币七', nameEn: 'Seven of Pentacles', arcana: 'minor', suit: 'pentacles',
      upright: '等待 评估 收获 耐心', reversed: '焦虑 投资失当 不耐烦 收成不佳',
      meaningUp: '你已经播种并付出了努力，现在需要耐心等待成果。评估你的进展。',
      meaningRev: '可能对进展感到不耐烦或失望。反思你的投资是否放在了对的地方。' },
    { id: 71, name: '星币八', nameEn: 'Eight of Pentacles', arcana: 'minor', suit: 'pentacles',
      upright: '勤奋 精进 技艺 专注', reversed: '懒惰 粗心 缺乏动力 重复工作',
      meaningUp: '你正在努力工作，打磨自己的技能。专心致志，精益求精。',
      meaningRev: '可能缺乏动力或变得粗心。需要重新聚焦你的目标，找回热情。' },
    { id: 72, name: '星币九', nameEn: 'Nine of Pentacles', arcana: 'minor', suit: 'pentacles',
      upright: '独立 优雅 自足 成就', reversed: '依赖 财务问题 炫耀 缺乏独立',
      meaningUp: '你已经达到了独立自足的阶段，享受自己的成果和优雅的生活。',
      meaningRev: '可能过于依赖他人，或沉迷于表面的炫耀。真正的高贵来自内心。' },
    { id: 73, name: '星币十', nameEn: 'Ten of Pentacles', arcana: 'minor', suit: 'pentacles',
      upright: '传承 家族 长期成就 积累', reversed: '家族纷争 遗产问题 财务不稳定',
      meaningUp: '长期的积累带来了丰厚的回报。这是关于家族传承和长久成就的时刻。',
      meaningRev: '家族或财务方面可能存在纷争和不稳定。需要从更长远的角度来看待问题。' },
    { id: 74, name: '星币侍从', nameEn: 'Page of Pentacles', arcana: 'minor', suit: 'pentacles',
      upright: '学习 新机会 务实 成长', reversed: '学习困难 缺乏动力 拖延 不切实际',
      meaningUp: '一个学习和成长的新机会出现了。以务实的态度去面对，打好基础。',
      meaningRev: '可能在学业或新计划上遇到困难。缺乏行动力会让你原地踏步。' },
    { id: 75, name: '星币骑士', nameEn: 'Knight of Pentacles', arcana: 'minor', suit: 'pentacles',
      upright: '稳重 务实 耐心 守成', reversed: '停滞 乏味 缺乏进取 保守过度',
      meaningUp: '以稳重和务实的态度一步步推进。虽然不快，但根基扎实，必然成功。',
      meaningRev: '可能过于保守，停滞不前。需要一点点勇气去推动改变。' },
    { id: 76, name: '星币皇后', nameEn: 'Queen of Pentacles', arcana: 'minor', suit: 'pentacles',
      upright: '务实 滋养 丰饶 舒适', reversed: '不切实际 疏于照顾 物质主义 贫乏',
      meaningUp: '你拥有务实的智慧和丰饶的滋养能力。以实际的行动来照顾自己和身边的人。',
      meaningRev: '可能过于沉迷物质，或在生活中缺乏实际的照顾。需要找回平衡与温暖。' },
    { id: 77, name: '星币国王', nameEn: 'King of Pentacles', arcana: 'minor', suit: 'pentacles',
      upright: '富足 成功 稳定 商业头脑', reversed: '贪婪 腐败 物质主义 财务风险',
      meaningUp: '物质和事业上的成功，稳定的基础。你拥有卓越的商业头脑和管理能力。',
      meaningRev: '可能在财务上过于贪婪或冒险。不要为了金钱牺牲真正重要的东西。' },
];

// ==========================================
// 3. 牌阵定义
// ==========================================
const SPREADS = {
    single: {
        name: '单张指引',
        count: 1,
        positions: ['核心指引'],
    },
    three: {
        name: '三张牌阵',
        count: 3,
        positions: ['过去', '现在', '未来'],
    },
    celtic: {
        name: '凯尔特十字',
        count: 10,
        positions: [
            '核心（当前状况）',
            '阻碍（横在核心之上）',
            '基础（过去的根源）',
            '过去（近期的影响）',
            '目标（可能的未来）',
            '未来（即将发生的事情）',
            '态度（你的内在状态）',
            '环境（外部影响）',
            '希望与恐惧',
            '最终结果',
        ],
    },
};

// ==========================================
// 4. 全局状态
// ==========================================
const state = {
    currentSpread: null,       // 当前选中的牌阵 key
    drawnCards: [],            // { cardData, isReversed, position }
    isRevealed: false,         // 是否已翻牌
    isDrawing: false,          // 是否正在抽牌
    conversationHistory: [],   // DeepSeek 对话历史
};

// ==========================================
// 5. DOM 元素引用
// ==========================================
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const cardsArea = document.getElementById('cardsArea');
const cardsActions = document.getElementById('cardsActions');
const spreadBtns = document.querySelectorAll('.spread-btn');
const drawBtn = document.getElementById('drawBtn');
const revealBtn = document.getElementById('revealBtn');
const resetBtn = document.getElementById('resetBtn');
const spreadSelector = document.getElementById('spreadSelector');

// ==========================================
// 6. 初始化
// ==========================================
function init() {
    // 牌阵选择按钮事件
    spreadBtns.forEach(btn => {
        btn.addEventListener('click', () => selectSpread(btn.dataset.spread));
    });

    // 发送按钮
    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keydown', e => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // 操作按钮
    drawBtn.addEventListener('click', drawCards);
    revealBtn.addEventListener('click', revealCards);
    resetBtn.addEventListener('click', resetAll);
}

// ==========================================
// 7. 聊天功能
// ==========================================
async function sendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;

    // 显示用户消息
    addMessage('user', text);
    chatInput.value = '';
    chatInput.focus();

    // 将用户消息加入对话历史
    state.conversationHistory.push({ role: 'user', content: text });

    // 显示 AI 正在输入
    const typingMsg = showTyping();

    try {
        const reply = await callDeepSeek(text);
        hideTyping(typingMsg);
        addMessage('ai', reply);

        // 检测是否应该建议用户选牌阵
        maybeSuggestSpread(text, reply);
    } catch (error) {
        hideTyping(typingMsg);
        console.error('API 调用失败:', error);
        addMessage('ai', '抱歉，我暂时无法连接。请检查网络后重试。🪄');
    }
}

function addMessage(role, content) {
    const msgDiv = document.createElement('div');
    msgDiv.className = role === 'user' ? 'message user-message' : 'message ai-message';
    msgDiv.innerHTML = `
        <div class="message-avatar">${role === 'user' ? '👤' : '🔮'}</div>
        <div class="message-content"><p>${escapeHtml(content)}</p></div>
    `;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'message ai-message';
    msgDiv.id = 'typingMsg';
    msgDiv.innerHTML = `
        <div class="message-avatar">🔮</div>
        <div class="message-content">
            <div class="typing-indicator">
                <span></span><span></span><span></span>
            </div>
        </div>
    `;
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return msgDiv;
}

function hideTyping(msgDiv) {
    if (msgDiv && msgDiv.parentNode) {
        msgDiv.parentNode.removeChild(msgDiv);
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ==========================================
// 8. DeepSeek API 调用
// ==========================================
async function callDeepSeek(userMessage) {
    const systemPrompt = `你是一位经验丰富的塔罗牌占卜师，温柔、睿智、富有洞察力。你精通韦特塔罗牌的78张牌义，包括正位和逆位的不同解读。

你会：
- 耐心倾听来访者的问题和困惑
- 在对话中引导来访者选择牌阵（单张指引、三张牌阵、凯尔特十字）
- 根据牌阵中每张牌的位置和含义进行解读
- 结合正逆位给出更深层的分析
- 给出温暖但有力量的建议
- 如果来访者情绪低落，先给予安慰再解读

你的风格像是一位坐在烛光下的智者，既神秘又亲切。不使用过于玄乎的说法，让解读贴近生活、易于理解。

当前来访者可以选择的牌阵：
- 单张指引：快速回答一个问题，抽1张牌
- 三张牌阵：过去-现在-未来，选3张牌
- 凯尔特十字：全面深入解读，选10张牌

如果来访者还没有选牌阵，你可以在适当的时候询问他想用哪种牌阵。如果来访者已经选好了牌阵但还没抽牌，提醒他点击"洗牌抽牌"按钮。如果来访者已经抽了牌但还没翻牌，提醒他点击"翻开卡牌"按钮。`;

    const messages = [
        { role: 'system', content: systemPrompt },
        ...state.conversationHistory,
    ];

    const response = await fetch(CONFIG.apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${CONFIG.apiKey}`,
        },
        body: JSON.stringify({
            model: CONFIG.model,
            messages: messages,
            temperature: 0.8,
            max_tokens: 1024,
        }),
    });

    if (!response.ok) {
        const errText = await response.text();
        throw new Error(`API error ${response.status}: ${errText}`);
    }

    const data = await response.json();
    const reply = data.choices[0].message.content;

    // 将 AI 回复加入对话历史
    state.conversationHistory.push({ role: 'assistant', content: reply });

    return reply;
}

/**
 * 牌面解读专用：发送完整牌阵信息给 DeepSeek
 */
async function getReading() {
    const spread = SPREADS[state.currentSpread];
    const question = state.conversationHistory.find(m => m.role === 'user')?.content || '未提及具体问题';
    const lastUserMsg = state.conversationHistory.filter(m => m.role === 'user').pop()?.content || '';

    // 构建牌面信息
    let cardsInfo = state.drawnCards.map((dc, i) => {
        const card = dc.cardData;
        const pos = spread.positions[i];
        const orientation = dc.isReversed ? '逆位' : '正位';
        const keyword = dc.isReversed ? card.reversed : card.upright;
        const meaning = dc.isReversed ? card.meaningRev : card.meaningUp;
        return `【${pos}】${card.name}（${orientation}）
关键词：${keyword}
含义：${meaning}`;
    }).join('\n\n');

    const readingPrompt = `来访者已完成了「${spread.name}」的抽牌。请为来访者进行完整的塔罗解读。

来访者最近的问题：${lastUserMsg}

牌阵：${spread.name}
抽到的牌如下：

${cardsInfo}

请按以下结构给出解读：
1. 先简要总结牌面整体能量
2. 按牌阵位置顺序，逐一解读每张牌的含义（结合正逆位和牌阵位置）
3. 给出一个整体性的综合解读和建议
4. 最后，给来访者一句温暖的鼓励

请保持你温柔、睿智的风格，将塔罗智慧与来访者的实际问题结合起来。`;

    const messages = [
        {
            role: 'system',
            content: `你是一位经验丰富的塔罗牌占卜师，温柔、睿智、富有洞察力。你精通韦特塔罗牌的78张牌义。
现在你的来访者刚刚完成了一次塔罗占卜抽牌，你需要为他/她进行专业且温暖的解读。
使用流畅优美的中文，像与朋友对话一样自然，不需要markdown格式。`,
        },
        ...state.conversationHistory,
        { role: 'user', content: readingPrompt },
    ];

    const response = await fetch(CONFIG.apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${CONFIG.apiKey}`,
        },
        body: JSON.stringify({
            model: CONFIG.model,
            messages: messages,
            temperature: 0.9,
            max_tokens: 2048,
        }),
    });

    if (!response.ok) {
        const errText = await response.text();
        throw new Error(`API error ${response.status}: ${errText}`);
    }

    const data = await response.json();
    const reply = data.choices[0].message.content;

    state.conversationHistory.push({ role: 'assistant', content: reply });
    return reply;
}

// ==========================================
// 9. 牌阵选择
// ==========================================
function selectSpread(spreadKey) {
    // 更新UI
    spreadBtns.forEach(b => b.classList.remove('active'));
    const activeBtn = document.querySelector(`[data-spread="${spreadKey}"]`);
    if (activeBtn) activeBtn.classList.add('active');

    state.currentSpread = spreadKey;
    state.drawnCards = [];
    state.isRevealed = false;

    // 更新牌面区域
    cardsArea.innerHTML = '';
    cardsArea.className = 'cards-area';
    cardsArea.appendChild(createPlaceholder());

    // 更新按钮状态
    revealBtn.disabled = true;
    cardsActions.style.display = 'flex';

    const spreadName = SPREADS[spreadKey].name;
    // 在聊天区提示
    addMessage('ai', `已选择「${spreadName}」。请点击「✨ 洗牌抽牌」开始选牌。`);
    state.conversationHistory.push({
        role: 'assistant',
        content: `已选择「${spreadName}」。请点击「✨ 洗牌抽牌」开始选牌。`,
    });
}

function createPlaceholder() {
    const p = document.createElement('p');
    p.className = 'cards-placeholder';
    p.textContent = '选择牌阵后，点击「洗牌抽牌」开始';
    return p;
}

// ==========================================
// 10. 抽牌逻辑
// ==========================================
function drawCards() {
    if (!state.currentSpread) {
        addMessage('ai', '请先在右侧选择一个牌阵哦～');
        return;
    }

    // 允许重新洗牌：重置翻牌状态和绘制状态
    state.isDrawing = false;
    state.isRevealed = false;
    state.drawnCards = [];

    state.isDrawing = true;
    state.isRevealed = false;

    const spread = SPREADS[state.currentSpread];
    const count = spread.count;

    // 随机洗牌，从78张中随机抽取 count 张，每张随机决定正逆位
    const shuffled = [...TAROT_DECK].sort(() => Math.random() - 0.5);
    const drawn = shuffled.slice(0, count);

    state.drawnCards = drawn.map((card, i) => ({
        cardData: card,
        isReversed: Math.random() < 0.5,
        position: spread.positions[i],
    }));

    // 渲染卡牌（背面朝上）
    renderCards();

    // 更新按钮
    revealBtn.disabled = false;
    drawBtn.textContent = '🔀 重新洗牌';

    const cardWord = count === 1 ? '牌' : '张牌';
    const guideMsg = count === 1
        ? `已为你抽取 1 ${cardWord}，准备好后请点击下方「🔮 翻开卡牌」查看牌面。`
        : `已为你抽取 ${count} ${cardWord}，它们分别代表：${spread.positions.join('、')}。准备好后请点击下方「🔮 翻开卡牌」查看牌面。`;

    addMessage('ai', guideMsg);
    state.conversationHistory.push({
        role: 'assistant',
        content: guideMsg,
    });

    // 滚动到牌面操作区，让用户看到翻牌按钮
    cardsActions.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function renderCards() {
    cardsArea.innerHTML = '';
    cardsArea.className = 'cards-area';

    const count = state.drawnCards.length;
    if (count === 0) return;

    // 根据数量展示不同的布局样式
    if (count <= 3) {
        // 扇形排列
        cardsArea.classList.add('fan-layout');
        cardsArea.style.position = 'relative';
        cardsArea.style.minHeight = '280px';

        const totalWidth = Math.min(count * 150, 420);
        const startX = (420 - totalWidth) / 2;

        state.drawnCards.forEach((dc, i) => {
            const cardEl = createCardElement(dc, i);

            // 扇形旋转角度
            let rotation = 0;
            if (count === 2) {
                rotation = (i === 0) ? -8 : 8;
            } else if (count === 3) {
                rotation = (i - 1) * 12;
            }

            const xOffset = startX + i * 135;
            cardEl.style.position = 'absolute';
            cardEl.style.left = xOffset + 'px';
            cardEl.style.top = '30px';
            cardEl.style.setProperty('--fan-rotate', `${rotation}deg`);

            cardsArea.appendChild(cardEl);
        });
    } else if (count === 10) {
        // 凯尔特十字传统布局 — 十字 + 柱形
        cardsArea.classList.add('celtic-layout');
        cardsArea.style.display = 'grid';
        cardsArea.style.gridTemplateColumns = 'repeat(5, 1fr)';
        cardsArea.style.gridTemplateRows = 'repeat(7, auto)';
        cardsArea.style.gap = '6px';
        cardsArea.style.alignItems = 'center';
        cardsArea.style.justifyItems = 'center';
        cardsArea.style.minHeight = 'auto';
        cardsArea.style.padding = '8px';

        // 凯尔特十字标准排列：
        //         [5]              冠/目标
        //  [4]  [1] [2]  [6]      (十字横排)
        //         [3]              基础/根源
        //  [7]  [8]  [9]  [10]    (竖柱)
        const positions = [
            { row: 2, col: 3 },  // 0: 核心（当前状况）
            { row: 2, col: 4 },  // 1: 阻碍（横在核心之右）
            { row: 3, col: 3 },  // 2: 基础（过去的根源）
            { row: 2, col: 2 },  // 3: 过去（近期的影响）
            { row: 1, col: 3 },  // 4: 目标/冠（可能的未来）
            { row: 2, col: 5 },  // 5: 未来（即将发生）
            { row: 5, col: 1 },  // 6: 态度（内在状态）
            { row: 6, col: 1 },  // 7: 环境（外部影响）
            { row: 7, col: 1 },  // 8: 希望与恐惧
            { row: 5, col: 5 },  // 9: 最终结果
        ];

        state.drawnCards.forEach((dc, i) => {
            const cardEl = createCardElement(dc, i);
            const pos = positions[i] || positions[9];
            cardEl.style.gridRow = pos.row;
            cardEl.style.gridColumn = pos.col;
            cardEl.style.position = 'static';
            cardEl.style.margin = '2px';
            cardsArea.appendChild(cardEl);
        });
    } else {
        // 其它数量：弹性排列
        cardsArea.style.flexWrap = 'wrap';
        state.drawnCards.forEach((dc, i) => {
            const cardEl = createCardElement(dc, i);
            cardsArea.appendChild(cardEl);
        });
    }
}

function createCardElement(dc, index) {
    const cardEl = document.createElement('div');
    cardEl.className = 'tarot-card';
    cardEl.dataset.index = index;

    // 卡牌正面
    const front = document.createElement('div');
    front.className = 'card-face card-front';
    if (dc.isReversed) {
        front.classList.add('reversed');
    }

    const suitEmoji = getSuitEmoji(dc.cardData.suit);
    const arcanaEmoji = dc.cardData.arcana === 'major' ? '⭐' : suitEmoji;

    const reversedHtml = dc.isReversed ? '<span class="reversed-badge">逆位</span>' : '';

    front.innerHTML = `
        <div class="card-front-symbol">${arcanaEmoji}</div>
        <div class="card-front-name">${dc.cardData.name}</div>
        <div class="card-front-keyword">${dc.isReversed ? dc.cardData.reversed : dc.cardData.upright}</div>
        <div class="card-front-position">${dc.position}</div>
        ${reversedHtml}
    `;

    // 卡牌背面
    const back = document.createElement('div');
    back.className = 'card-face card-back';
    back.innerHTML = `
        <div class="card-back-inner">
            <div class="card-back-symbol">★</div>
        </div>
    `;

    cardEl.appendChild(front);
    cardEl.appendChild(back);

    // 卡牌悬停效果由 CSS 处理，点击卡牌不做选中操作
    // 所有卡牌统一通过「翻开卡牌」按钮翻转

    return cardEl;
}

function getSuitEmoji(suit) {
    const map = {
        wands: '🪄',
        cups: '🏆',
        swords: '⚔️',
        pentacles: '🪙',
    };
    return map[suit] || '🃏';
}

// ==========================================
// 11. 翻牌
// ==========================================
async function revealCards() {
    if (state.isRevealed || state.drawnCards.length === 0) return;

    state.isRevealed = true;
    revealBtn.disabled = true;

    // 获取所有卡牌元素
    const cardEls = cardsArea.querySelectorAll('.tarot-card');

    // 逐个翻牌，带延迟动画
    for (let i = 0; i < cardEls.length; i++) {
        await sleep(300);
        cardEls[i].classList.add('flipped');
    }

    // 显示解读
    await sleep(500);
    const typingMsg = showTyping();

    try {
        const reading = await getReading();
        hideTyping(typingMsg);
        addMessage('ai', reading);
    } catch (error) {
        hideTyping(typingMsg);
        console.error('解读失败:', error);
        addMessage('ai', '抱歉，获取解读时遇到了问题。请稍后重试。🪄');
    }
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// ==========================================
// 12. 重置
// ==========================================
function resetAll() {
    state.currentSpread = null;
    state.drawnCards = [];
    state.isRevealed = false;
    state.isDrawing = false;
    state.conversationHistory = [];

    spreadBtns.forEach(b => b.classList.remove('active'));
    cardsArea.innerHTML = '';
    cardsArea.className = 'cards-area';
    cardsArea.appendChild(createPlaceholder());
    cardsArea.style = '';
    cardsActions.style.display = 'none';
    revealBtn.disabled = true;
    drawBtn.textContent = '✨ 洗牌抽牌';

    // 清空聊天并重置欢迎语
    chatMessages.innerHTML = `
        <div class="message ai-message">
            <div class="message-avatar">🔮</div>
            <div class="message-content">
                <p>新一轮占卜开始。请告诉我，你心中有什么新的困惑或想要探索的问题？</p>
            </div>
        </div>
    `;
}

// ==========================================
// 13. 辅助：检测是否建议牌阵
// ==========================================
function maybeSuggestSpread(userText, aiReply) {
    // 如果用户已经选了牌阵，不再提示
    if (state.currentSpread) return;

    const spreadKeywords = ['牌阵', '选牌', '抽牌', '占卜', '算一下', '测测', '帮我看看', '运势', '塔罗'];
    const mentioned = spreadKeywords.some(kw => userText.includes(kw) || aiReply.includes(kw));

    if (mentioned && !state.currentSpread) {
        // 高亮牌阵按钮提醒用户选择
        spreadSelector.style.animation = 'pulse-glow 1s ease-in-out 3';
        setTimeout(() => {
            spreadSelector.style.animation = '';
        }, 3000);
    }
}

// ==========================================
// 14. 启动应用
// ==========================================
init();
