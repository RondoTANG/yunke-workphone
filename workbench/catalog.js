"use strict";

(() => {
  function keymap(entries) {
    return Object.fromEntries(entries.map(([key, label, layout]) => [key, { label, layout }]));
  }

  window.workbenchFields = keymap([
    ["employee", "员工信息"], ["department", "部门"], ["store", "所属门店"],
    ["wechat", "员工微信"], ["wecom", "企业微信信息"], ["enterpriseWechat", "员工企微"],
    ["customer", "客户信息"], ["nickname", "客户昵称"], ["remark", "客户备注"], ["phoneMasked", "客户手机号"],
    ["state", "状态", "status"], ["seq", "序号"], ["device", "工作设备"], ["team", "团队"],
    ["date", "统计日期"], ["lastMessageAt", "最新消息时间"], ["addedAt", "添加时间"],
    ["lastAddedAt", "最新添加时间"], ["friendCount", "新增好友累计数量"],
    ["phoneMessages", "手机 / 消息数"], ["messageCount", "企微消息数（条）"], ["communicationCount", "沟通数"],
    ["callCount", "通话次数"], ["callDuration", "通话时长"], ["connected", "接通次数"],
    ["connectedRate", "接通率", "rate"], ["callAt", "通话时间"], ["callRecord", "通话时间和录音"],
    ["direction", "呼叫方向"], ["mobileAccount", "工作手机账号"], ["network", "联网状态"],
    ["groupName", "群名称"], ["groupSize", "群成员数"], ["lastActive", "最后活跃时间"],
    ["sms", "短信内容"], ["sentAt", "发送时间"], ["reportName", "报表名称"], ["source", "来源"]
  ]);

  const filter = {
    query: (label, placeholder) => ({ key: "query", label, placeholder }),
    department: { key: "department", label: "部门", values: ["实验展厅", "示例运营组", "联络中心"] },
    employee: { key: "employee", label: "员工", placeholder: "示例：E-021" },
    state: { key: "state", label: "状态" },
    store: { key: "store", label: "示例组织", values: ["样例东区门店", "样例西区门店", "样例南区门店"] },
    start: { key: "start", label: "开始日期", type: "date" },
    end: { key: "end", label: "结束日期", type: "date" },
    nickname: { key: "nickname", label: "客户微信", placeholder: "示例：待访" },
    remark: { key: "remark", label: "客户备注", placeholder: "示例：试驾" },
    phone: { key: "phoneMasked", label: "客户手机号", placeholder: "输入脱敏样例片段" }
  };

  const base = Array.from({ length: 18 }, (_, index) => {
    const teams = [
      ["实验展厅", "样例东区门店"],
      ["示例运营组", "样例西区门店"],
      ["联络中心", "样例南区门店"]
    ];
    const [department, store] = teams[index % teams.length];
    const number = 21 + index % 6;
    const employee = "顾问 E-" + String(number).padStart(3, "0");
    const customer = "潜客 A" + (17 + index);
    const day = "2026-11-" + String(24 - index).padStart(2, "0");
    const time = day + " " + ["10:12", "12:46", "15:08", "16:18"][index % 4];
    const nickname = customer + " · " + ["待访", "试驾咨询", "了解车型", "报价咨询"][index % 4];
    const callCount = 12 + (index * 19) % 50;
    const connected = Math.round(callCount * (0.59 + (index % 5) * .06));
    return {
      id: "SAMPLE-" + String(index + 1).padStart(3, "0"),
      seq: index + 1,
      employee,
      department,
      team: department,
      store,
      customer,
      nickname,
      remark: ["预约待确认", "试驾意向", "咨询车型配置", "价格待沟通"][index % 4],
      phoneMasked: "000****" + String(1001 + index),
      wechat: "个微样例 W" + number,
      wecom: "企微样例 Q" + number,
      enterpriseWechat: "企微样例 Q" + number,
      device: "设备 D-" + number,
      mobileAccount: "设备账号 M-" + number,
      state: ["已接通", "未接通", "已接通"][index % 3],
      date: day,
      callAt: time,
      callRecord: time + (index % 3 === 1 ? " · 未接通" : " · 样例录音"),
      sentAt: time,
      lastMessageAt: time,
      lastAddedAt: time,
      addedAt: day + " 09:15",
      friendCount: 5 + (index * 7) % 31,
      phoneMessages: "D-" + number + " / " + (16 + (index * 5) % 46),
      messageCount: 12 + (index * 17) % 49,
      communicationCount: 6 + (index * 11) % 31,
      callCount,
      connected,
      callDuration: 7 + (index * 7) % 49 + " 分钟",
      connectedRate: (100 * connected / callCount).toFixed(1) + "%",
      direction: index % 3 === 1 ? "呼入" : "呼出",
      network: index % 4 === 1 ? "离线" : "在线",
      groupName: "咨询演示群 G-" + (index + 1),
      groupSize: 16 + (index * 7) % 35,
      lastActive: time,
      sms: "您好，您的试驾预约时段已登记。",
      reportName: ["周度执行报告", "工作手机通话示例", "活跃员工样例"][index % 3],
      source: "合成样例"
    };
  });

  const actions = {
    chat: { id: "chat", label: "查看聊天记录" },
    call: { id: "call", label: "查看记录" },
    details: { id: "details", label: "查看明细" }
  };

  function makeRows(size, alternate = []) {
    return base.slice(0, size).map((row, index) => ({ ...row, ...(alternate[index % alternate.length] || {}) }));
  }
  function sum(rows, key) {
    return rows.reduce((total, row) => total + Number(row[key] || 0), 0);
  }

  function leaf(id, title, properties = {}) {
    return { id, title, evidence: "pending", ...properties };
  }

  const rosterConfig = {
    title: "企业微信列表",
    evidence: "history",
    description: "查看员工已关联的企业微信账号及沟通汇总。",
    datasetName: "账号与沟通统计",
    fields: ["employee", "wecom", "phoneMessages", "messageCount", "communicationCount"],
    filters: [filter.query("企业微信账号", "输入企微或员工"), filter.department],
    rows: makeRows(6),
    rules: [
      "既有后台页面显示员工信息、企业微信信息、设备消息数、企微消息数、沟通数。",
      "已观察页面提示先分配团队内的使用人。工作台账号未分配会影响上传，换账号需要做归属变更。",
      "分析归属应核对企微账号能否关联我方人员表，以及员工换设备或调动时的历史归属。"
    ],
    fieldNotes: {
      employee: "员工及组织展示信息。对外数据须核对稳定的身份键。",
      wecom: "员工企业微信账号。账号展示名与接受外部关联的账号 ID 需分别核对。",
      phoneMessages: "工作设备展示信息与设备消息数。统计窗口需联调确认。",
      messageCount: "管理端显示的企微消息总数。消息方向、消息范围和计数口径需确认。",
      communicationCount: "管理端显示的沟通汇总。去重对象和包含渠道需确认。"
    },
    source: "https://crm2.yunkecn.com/cms/wechat/ykQw/enterprisemanage"
  };

  const newFriendsConfig = {
    id: "new-friends",
    title: "新增好友",
    evidence: "history",
    description: "按员工和时间查看新增好友汇总。",
    fields: ["seq", "employee", "enterpriseWechat", "friendCount", "lastAddedAt"],
    datasetName: "新增好友汇总",
    filters: [filter.employee, filter.start, filter.end],
    dateField: "lastAddedAt",
    rows: makeRows(6),
    rules: [
      "既有生产后台显示员工、员工企微、新增好友累计数量和最新添加时间。",
      "按员工聚合后无法还原新增好友事件。计算月新增、添加后首聊和历史存量仍需验证逐条员工与客户的关系记录。",
      "是否支持筛选发生区间、是否包含继承与重新添加，以接口字段和原后台核实。"
    ],
    fieldNotes: {
      friendCount: "管理端显示的新增好友累计数量，统计期间及纳入规则待核实。",
      lastAddedAt: "管理端显示的最近一次新增好友时间。"
    },
    source: rosterConfig.source
  };

  const customersConfig = {
    evidence: "history",
    description: "筛选客户，查询关联员工及聊天记录。",
    datasetName: "企微联系人",
    fields: ["customer", "employee", "lastMessageAt", "addedAt"],
    filters: [filter.nickname, filter.remark, filter.phone, filter.start, filter.end],
    dateField: "addedAt",
    rows: makeRows(18),
    actions: [actions.chat, actions.details],
    rules: [
      "客户列表可见客户、员工、最新消息时间、添加时间。已观察后台可按客户微信、备注、手机号及日期筛选。",
      "查看聊天记录进入单客户会话窗口。已观察到日期、关键词查询以及按时间展示的记录。",
      "演示的日期筛选绑定添加时间。正式字段、历史留存和分页规则以接口及后台核对结果为准。",
      "若需要批量分析会话，使用对外接口或厂商约定的数据交付方式。"
    ],
    fieldNotes: {
      customer: "对外关联需稳定客户键，并核对同一客户被多个员工添加时是否共用。",
      employee: "企微员工及组织展示。报表归属需对齐员工和门店主数据。",
      lastMessageAt: "列表记录的最近消息时间。",
      addedAt: "列表记录的添加时间。已删除好友覆盖情况仍需核实。"
    },
    source: "https://crm2.yunkecn.com/cms/wechat/ykQw/customerList"
  };

  const wecomVoiceConfig = {
    evidence: "history",
    description: "查看企微语音记录的时间、关联双方和状态。",
    datasetName: "企微语音记录",
    fields: ["state", "customer", "employee", "callRecord"],
    filters: [filter.query("搜索", "按客户或员工搜索"), filter.state, filter.start, filter.end],
    dateField: "callAt",
    rows: makeRows(12),
    actions: [actions.call],
    rules: [
      "既有后台已见状态、客户信息、员工信息、通话时间和录音、操作。",
      "筛选和通话文本为演示样例。真实通话方向、接通时长、录音及转写开放能力需要分别核实。",
      "电话、个人微信语音及企微语音分别保留渠道标识，分析需核对跨渠道关联键。"
    ]
  };

  const dashboard = leaf("overview", "数据统计", {
    evidence: "history",
    description: "按团队和日期查看工作手机的运营数据。",
    datasetName: "通话统计样例",
    fields: ["date", "team", "employee", "callCount", "connected", "callDuration", "connectedRate"],
    filters: [filter.query("搜索", "输入团队或员工"), filter.department, filter.start, filter.end],
    dateField: "date",
    rows: makeRows(16),
    metrics: [
      { label: "通话次数", value: (rows) => sum(rows, "callCount") },
      { label: "接通次数", value: (rows) => sum(rows, "connected") },
      { label: "接通率", value: (rows) => {
        const calls = sum(rows, "callCount");
        return calls ? (100 * sum(rows, "connected") / calls).toFixed(1) + "%" : "—";
      } },
      { label: "团队数", value: (rows) => new Set(rows.map((row) => row.team)).size }
    ],
    rules: [
      "既有生产后台首页可查看团队通话统计及选择日期范围。",
      "演示接通率按筛选范围汇总接通次数除以通话次数。正式采纳须核对云客对呼入、呼出和重复拨打的定义。"
    ],
    source: "https://crm2.yunkecn.com/cms/home/statistics"
  });

  const wecomRoster = leaf("wecom-roster", "企业微信列表", {
    ...rosterConfig,
    tabs: [
      { id: "accounts", ...rosterConfig },
      newFriendsConfig,
      { id: "moments", title: "企微朋友圈", evidence: "menu", fields: [], rules: [],
        description: "在企业微信列表内查看企微朋友圈页签。",
        note: "已记录页签入口。可见字段、发布记录粒度及可导出范围待核实。" }
    ]
  });

  window.workbenchDemoData = { makeRows, filter, actions };
  window.workbenchEnhancements = {
    "/cms/home/statistics": dashboard,
    "/cms/wechat/qw/enterprisemanage": wecomRoster,
    "/cms/wechat/qw/customerList": leaf("wecom-customers", "客户列表", customersConfig),
    "/cms/wechat/qw/voiceList": leaf("wecom-voice", "语音通话", wecomVoiceConfig),
    "/cms/customer/callHistory": {
      description: "查询电话记录，并查看关联客户、员工、通话录音及沟通摘要。",
      dateField: "callAt",
      actions: [{ id: "call", label: "查看通话明细" }],
      rules: [
        "列表已观察到通话录音或挂机弹屏状态、沟通摘要、电话结果或标签、沟通进度或备注。",
        "AI分析状态可作为筛选项。转写文本、原始录音及摘要的产生条件与可取范围分别按接口核实。",
        "录音批量下载和删除为已观察操作，演示仅提供合成记录。"
      ],
      fieldNotes: { "callAt": "原后台的通话时间，准确的业务时间口径需从接口核对。" }
    },
    "/cms/customer/customerAnalysis": {
      description: "查看已生成的沟通摘要、客户意向、异议、问题、痛点及流失风险。",
      rules: [
        "页面显示的是客户维度的 AI 结果。分析覆盖取决于已纳入的沟通数据及任务完成状态。",
        "客户问题与异议等标签可用于门店复盘，指标验收需要独立核对标签准确性及更新规则。"
      ]
    },
    "/cms/wechat/friendlist": {
      dateField: "addedAt",
      actions: [actions.chat, actions.details],
      rules: ["好友列表可看到添加类型、好友来源和好友类型。口径仍需比对接口数据字典。"]
    },
    "/cms/wechat/voice-call-list": {
      dateField: "callAt",
      actions: [actions.call],
      rules: ["个人微信语音通话。实际取得录音、转写及关联键的范围以开放接口说明为准。"]
    }
  };
})();
