"use strict";

(() => {
  const personProfiles = [
    { tag: "已约试驾", source: "线下展厅扫码", segments: ["新增好友", "活跃好友"], addedDays: -1 },
    { tag: "置换咨询", source: "通过手机号搜索", segments: ["活跃好友"], addedDays: -21 },
    { tag: "历史意向", source: "活动二维码", segments: ["沉默好友"], addedDays: -61 },
    { tag: "新客待跟", source: "线索转接", segments: ["新增好友"], addedDays: 0 },
    { tag: "金融咨询", source: "客户扫码", segments: ["活跃好友"], addedDays: -15 },
    { tag: "客户已删除", source: "线下展厅扫码", segments: ["关系异常好友"], addedDays: -37, relation: "客户删除员工" },
    { tag: "改期跟进", source: "活动二维码", segments: ["新增好友", "活跃好友"], addedDays: 0 },
    { tag: "暂缓购车", source: "客户转介绍", segments: ["沉默好友"], addedDays: -53 },
    { tag: "关系待核实", source: "通过手机号搜索", segments: ["关系异常好友"], addedDays: -20, relation: "员工删除好友" },
    { tag: "车型对比", source: "线索转接", segments: ["活跃好友"], addedDays: -30 },
    { tag: "等待新车", source: "客户转介绍", segments: ["沉默好友"], addedDays: -49 },
    { tag: "添加后失联", source: "客户扫码", segments: ["新增好友", "关系异常好友"], addedDays: 0, relation: "客户删除员工" }
  ];

  const wecomDialogues = [
    [
      [-1, "16:07", "staff", "您关注的纯电车型周六有试驾车，上午十点方便到店吗？"],
      [0, "09:18", "customer", "上午十点可以，请把停车入口发给我。"],
      [0, "09:23", "staff", "已为您登记 10:00 的试驾，停车从展厅东门进入。"],
      [0, "09:29", "customer", "收到，周六会准时到。"]
    ],
    [
      [0, "13:06", "customer", "我的旧车是外地牌，能一起估价吗？"],
      [0, "13:12", "staff", "可以。您带行驶证来，评估会先确认车况和里程。"],
      [0, "15:45", "customer", "了解，我先和家人约一下时间。"]
    ],
    [
      [-1, "14:15", "staff", "您上次问的续航配置已到展车，方便时我可以带您实地比较。"],
      [0, "10:08", "staff", "给您补一份家用充电指引，有问题可以随时问我。"]
    ],
    [],
    [
      [0, "11:11", "customer", "想了解贷款两年和三年各自的月供区间。"]
    ],
    [
      [-1, "17:30", "staff", "您上次到店看的是舒适版，我把两款配置差异发给您。"],
      [0, "11:14", "customer", "谢谢，近期先不考虑买车了。"]
    ],
    [
      [0, "11:28", "staff", "原定周五的试驾可改到周六下午。我给您预留两点怎么样？"],
      [0, "11:44", "customer", "两点来不及，四点以后有车吗？", "VOICE"],
      [0, "11:47", "staff", "四点半可以，稍后发改期确认。"]
    ],
    [
      [-13, "10:20", "customer", "我想先看看同价位的其他品牌，月底再定。"],
      [-13, "10:33", "staff", "可以，我把您在意的空间和能耗信息发您做对比。"]
    ],
    [
      [-2, "16:01", "staff", "如果您已经选好车型，可以告诉我，我就停止回访提醒。"]
    ],
    [
      [0, "09:52", "staff", "两款车的后排和辅助泊车配置有差异，我可以到店为您演示。"],
      [0, "10:13", "customer", "我主要关注后排能不能放儿童座椅。"],
      [0, "10:18", "staff", "可以，现场也能按您现在用的座椅型号测试安装。"]
    ],
    [
      [-9, "17:10", "staff", "您喜欢的外观色还没有现车，到货后我再发您。"],
      [-9, "17:43", "customer", "收到。我等月底再联系。"]
    ],
    [
      [0, "14:26", "staff", "欢迎添加，我是负责接待您的顾问。如需车型资料，可直接发给我。"]
    ]
  ];

  const wechatDialogues = [
    [
      [0, "10:17", "customer", "导航收到。东门可以短停卸东西吗？"],
      [0, "10:22", "staff", "东门可以临停，下客后请把车开到访客区。"],
      [0, "10:29", "customer", "好，那我带家人过来。"]
    ],
    [
      [-1, "17:32", "staff", "拍一张车尾型号和里程表就够，资料可以先不发。"],
      [0, "08:39", "customer", "今早补拍了。可以周末一起做初评吗？"]
    ],
    [
      [-40, "14:51", "staff", "为您留了一份充电成本测算，如果还在比较可以参考。"]
    ],
    [],
    [
      [0, "15:23", "customer", "方便语音说一下首付和月供吗？", "VOICE"]
    ],
    [
      [-9, "08:55", "staff", "我这边给您暂停试驾提醒，后续想看车可以再联系。"],
      [-9, "09:21", "customer", "嗯，先不用再通知。"]
    ],
    [
      [0, "15:11", "staff", "已经改约到周六 16:30，出发前发我一条消息即可。"],
      [0, "16:56", "customer", "好的，我从城西出发。"]
    ],
    [
      [-37, "13:27", "staff", "您上周看的两款已更新库存，是否需要核对颜色？"],
      [-37, "14:08", "customer", "我最近先不买了，等明年再说。"]
    ],
    [
      [-7, "15:07", "staff", "之前的展车资料有更新，需要时我发您新的版本。"]
    ],
    [
      [0, "11:18", "customer", "想比较两款的尾厢，我可以带一件折叠推车去吗？"],
      [0, "11:26", "staff", "可以带来，现场把两款车的后排都放倒给您试一下。"],
      [0, "12:04", "customer", "好，我先量一下推车尺寸。"]
    ],
    [
      [-34, "16:20", "customer", "如果深色内饰到车了，麻烦再告诉我。"],
      [-34, "16:32", "staff", "我先记录为到货提醒，暂时不用专程到店。"]
    ],
    []
  ];

  const calls = [
    {
      direction: "呼出", state: "已接通", seconds: 102, recording: "可试听", transcription: "已转写",
      topic: "确认试驾与停车位置", result: "确认到店", tags: "已约试驾",
      dialogue: [
        ["staff", "您好，我来确认周六上午的试驾预约。", 6],
        ["customer", "时间可以，我主要想确认停车从哪个入口进。", 27],
        ["staff", "从东门进入访客车位即可，我稍后把路线发给您。", 50]
      ]
    },
    { direction: "呼入", state: "未接通", seconds: 0, recording: "无录音", transcription: "无通话内容", topic: "", result: "未接待回", tags: "需回拨" },
    { direction: "呼出", state: "已接通", seconds: 79, recording: "可试听", transcription: "待转写", topic: "", result: "回访已完成", tags: "补充资料" },
    { direction: "呼出", state: "未接通", seconds: 0, recording: "无录音", transcription: "无通话内容", topic: "", result: "占线待联系", tags: "需重拨" },
    {
      direction: "呼入", state: "已接通", seconds: 134, recording: "录音不可用", transcription: "已转写",
      topic: "咨询金融方案与月供", result: "待补方案", tags: "金融咨询",
      dialogue: [
        ["customer", "如果分三年，首付和提前还款怎么计算？", 12],
        ["staff", "我按您给的首付区间整理两个方案，再发明细让您比较。", 41]
      ]
    },
    { direction: "呼出", state: "已接通", seconds: 33, recording: "无查看权限", transcription: "不可查看", topic: "", result: "回访结束", tags: "客户暂缓" },
    {
      direction: "呼入", state: "已接通", seconds: 61, recording: "可试听", transcription: "已转写",
      topic: "确认试驾改期", result: "预约已改期", tags: "改期跟进",
      dialogue: [
        ["customer", "周五临时有事，周六下午还可以试车吗？", 7],
        ["staff", "周六下午四点半有车，我这边把预约改过去。", 24]
      ]
    },
    { direction: "呼出", state: "已接通", seconds: 42, recording: "可试听", transcription: "转写失败", topic: "", result: "暂无分析结果", tags: "待人工查看" },
    { direction: "呼出", state: "客户拒接", seconds: 0, recording: "无录音", transcription: "无通话内容", topic: "", result: "拒接", tags: "暂缓回访" },
    {
      direction: "呼入", state: "已接通", seconds: 91, recording: "可试听", transcription: "已转写",
      topic: "比较后排空间和儿童座椅", result: "待安排看车", tags: "车型对比",
      dialogue: [
        ["customer", "到店我能试一下儿童座椅安装吗？", 11],
        ["staff", "可以，两款车都能现场比较，也可看后排空间。", 36]
      ]
    },
    { direction: "呼出", state: "已接通", seconds: 46, recording: "可试听", transcription: "待转写", topic: "", result: "等待回复", tags: "到货提醒" },
    { direction: "呼入", state: "未接通", seconds: 0, recording: "无录音", transcription: "无通话内容", topic: "", result: "待回拨", tags: "需回拨" }
  ];

  const paths = new Map([
    ["/cms/wechat/friendlist", "wechat-chat"],
    ["/cms/wechat/qw/customerList", "wecom-chat"],
    ["/cms/wechat/ykQw/customerList", "wecom-chat"],
    ["/cms/customer/callHistory", "phone"],
    ["/cms/wechat/qw/voiceList", "wecom-voice"],
    ["/cms/wechat/ykQw/voiceList", "wecom-voice"],
    ["/cms/wechat/voice-call-list", "wechat-voice"]
  ]);

  function shiftedDay(day, offset) {
    const shifted = new Date(day + "T00:00:00Z");
    shifted.setUTCDate(shifted.getUTCDate() + offset);
    return shifted.toISOString().slice(0, 10);
  }

  function previewRecording() {
    const length = 4800;
    const wave = new Uint8Array(44 + length);
    const header = new DataView(wave.buffer);
    wave.set([82, 73, 70, 70], 0);
    header.setUint32(4, 36 + length, true);
    wave.set([87, 65, 86, 69, 102, 109, 116, 32], 8);
    header.setUint32(16, 16, true);
    header.setUint16(20, 1, true);
    header.setUint16(22, 1, true);
    header.setUint32(24, 8000, true);
    header.setUint32(28, 8000, true);
    header.setUint16(32, 1, true);
    header.setUint16(34, 8, true);
    wave.set([100, 97, 116, 97], 36);
    header.setUint32(40, length, true);
    for (let index = 0; index < length; index += 1) {
      const time = index / 8000;
      const envelope = Math.max(0, Math.min(time * 80, (0.6 - time) * 18, 1));
      const volume = time > 0.23 && time < 0.33 ? 0 : 22 * envelope;
      wave[44 + index] = 128 + Math.round(volume * Math.sin(2 * Math.PI * (time > 0.33 ? 640 : 460) * time));
    }
    return "data:audio/wav;base64," + btoa(String.fromCharCode(...wave));
  }

  const demoRecording = previewRecording();

  function fixtureIndex(row, index) {
    return (Math.max(1, Number(row.seq) || index + 1) - 1) % personProfiles.length;
  }

  function makeMessages(dialogue, row, channel) {
    const accountId = (channel === "wecom-chat" ? "DEMO-QW-" : "DEMO-WX-") + row.employee.split("-").at(-1);
    const customerId = "DEMO-CONTACT-" + row.id;
    return dialogue.map(([offset, time, side, body, msg = "TEXT"], index) => {
      const date = shiftedDay(row.date, offset) + " " + time;
      const mine = side === "staff";
      const id = channel + "-" + row.id + "-" + (index + 1);
      return {
        id, msgSvrId: id, date, msg, body, mine,
        side: mine ? "outgoing" : "incoming",
        speaker: mine ? row.employee : row.customer,
        timestamp: Date.parse(date.replace(" ", "T") + ":00+08:00"),
        senderId: mine ? accountId : customerId,
        toId: mine ? customerId : accountId,
        talker: customerId,
        talkerType: "1",
        roomid: "",
        isDel: "0",
        voiceText: msg === "VOICE" ? body : ""
      };
    });
  }

  function replyState(messages) {
    if (!messages.length) return "尚未沟通";
    const firstSend = messages.find((message) => message.mine);
    if (!firstSend) return "待员工回复";
    const latestReply = messages.find((message) => !message.mine && message.timestamp > firstSend.timestamp);
    if (latestReply) return latestReply.date.slice(0, 10) === firstSend.date.slice(0, 10) ? "客户当日回复" : "客户次日回复";
    return messages[0].mine ? "客户未回复" : "员工已回复客户";
  }

  function chatRow(row, index, channel) {
    const profile = personProfiles[index];
    const isWecom = channel === "wecom-chat";
    const dialogue = (isWecom ? wecomDialogues : wechatDialogues)[index];
    const chatMessages = makeMessages(dialogue, row, channel);
    const firstMessageDay = chatMessages[0]?.date.slice(0, 10) || row.date;
    const addedDay = [shiftedDay(row.date, profile.addedDays), firstMessageDay].sort()[0];
    const addedAt = addedDay + " 08:10";
    const lastMessageAt = chatMessages.at(-1)?.date || "";
    const sentMessageCount = chatMessages.filter((message) => message.mine).length;
    const receivedMessageCount = chatMessages.length - sentMessageCount;
    const tag = profile.tag;
    const friendType = profile.relation || (isWecom ? "企微外部联系人" : "微信好友");
    const addType = index % 3 === 1 ? "客户主动添加" : "员工主动添加";
    const replyStatus = replyState(chatMessages);
    return {
      ...row,
      customerId: "DEMO-CONTACT-" + row.id,
      channel,
      addedAt,
      createdAt: addedAt,
      lastMessageAt,
      sentMessageCount,
      receivedMessageCount,
      tag,
      replyStatus,
      remark: tag,
      friendSegments: profile.segments,
      friendType,
      friendSource: profile.source,
      addType,
      chatMessages,
      displayFields: {
        "客户信息": row.customer,
        "客户昵称": row.nickname,
        "手机号码": row.phoneMasked,
        "描述": tag,
        "地区": row.store.replace("样例", "").replace("门店", ""),
        "个性签名": "虚构演示账号",
        "好友标签": tag,
        "发送消息数": sentMessageCount,
        "接收消息数": receivedMessageCount,
        "最近联系时间": lastMessageAt || "暂无联系",
        "员工微信": row.wechat,
        "员工信息": row.employee,
        "创建时间": addedAt,
        "添加时间": addedAt,
        "添加类型": addType,
        "好友来源": profile.source,
        "好友类型": friendType,
        "最新消息时间": lastMessageAt || "暂无消息",
        "回复状态": replyStatus
      }
    };
  }

  function callRow(row, index, channel) {
    const record = calls[index];
    const voice = channel !== "phone";
    const platform = channel === "wecom-voice" ? "企业微信" : channel === "wechat-voice" ? "个人微信" : "工作手机";
    const callAt = voice ? row.date + " " + ["09:31", "10:49", "13:17", "15:36"][index % 4] : row.callAt;
    const callType = voice ? (index % 4 === 1 ? "视频通话" : "语音通话") : (record.direction === "呼入" ? "手机来电" : "手机外呼");
    const direction = voice && index % 2 === 0 ? "呼入" : record.direction;
    const analysisStatus = {
      已转写: "已分析", 待转写: "待分析", 转写失败: "分析失败", 不可查看: "不可查看", 无通话内容: "未分析"
    }[record.transcription];
    const transcript = (record.dialogue || []).map(([person, text, offsetSeconds]) => ({
      speaker: person === "staff" ? row.employee : row.customer,
      text,
      offsetSeconds
    }));
    const callDetail = {
      callId: "DEMO-" + channel + "-" + row.id,
      platform,
      callAt,
      callType,
      direction,
      state: record.state,
      through: record.seconds > 0,
      durationSeconds: record.seconds,
      recordingStatus: record.recording,
      recordingUrl: record.recording === "可试听" ? demoRecording : "",
      recordingLabel: record.recording === "可试听" ? "合成试听提示音" : "",
      transcriptionStatus: record.transcription,
      transcript,
      transcriptText: transcript.map((line) => line.speaker + "：" + line.text).join("\n"),
      analysisStatus,
      summary: record.topic,
      result: record.result,
      tags: record.tags,
      progress: record.state === "已接通" ? "已沟通" : "待跟进",
      remark: record.result
    };
    const callRecord = callAt + " · " + record.recording;
    return {
      ...row,
      channel,
      callAt,
      callRecord,
      callType,
      direction,
      analysisStatus,
      tag: record.tags,
      state: record.state,
      recordingStatus: record.recording,
      transcriptionStatus: record.transcription,
      callDuration: record.seconds ? Math.floor(record.seconds / 60) + "分" + record.seconds % 60 + "秒" : "0秒",
      callDetail,
      displayFields: {
        "状态": record.state,
        "客户信息": row.customer,
        "员工信息": row.employee,
        "通话时间": callAt,
        "通话时间和录音": callRecord,
        "通话录音/挂机弹屏状态": record.recording + (voice ? "" : record.seconds ? " / 已弹屏" : " / 未弹屏"),
        "沟通摘要": record.topic || "—",
        "电话结果/标签": record.result + " / " + record.tags,
        "沟通进度/电话备注": callDetail.progress + " / " + callDetail.remark,
        "通话类型": callType,
        "呼入/呼出状态": direction,
        "AI分析状态": analysisStatus
      }
    };
  }

  function rowsFor(path, baseRows, tabTitle = "") {
    const channel = paths.get(path.replace(/\/\d+$/, ""));
    if (!channel) return undefined;
    const chat = channel === "wecom-chat" || channel === "wechat-chat";
    const segments = ["新增好友", "活跃好友", "沉默好友", "关系异常好友"];
    const rows = baseRows.slice(0, personProfiles.length).map((row, index) => {
      const profile = fixtureIndex(row, index);
      return chat ? chatRow(row, profile, channel) : callRow(row, profile, channel);
    });
    const selectedSegment = segments.find((segment) => tabTitle.startsWith(segment));
    return channel === "wechat-chat" && selectedSegment
      ? rows.filter((row) => row.friendSegments.includes(selectedSegment))
      : rows;
  }

  window.workbenchConversationFixtures = { rowsFor };
})();
