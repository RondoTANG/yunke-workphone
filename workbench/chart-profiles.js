"use strict";

(() => {
  // 图形及已显示的图例来自云客页面核验。下方所有数值由本地记录计算。
  function profile(kind, group, unit, primaryLabel, secondaryLabel, metric, secondaryUnit = "") {
    return { kind, group, unit, primaryLabel, secondaryLabel, metric, secondaryUnit };
  }

  const grouped = (unit, primaryLabel, secondaryLabel, metric) =>
    profile("grouped", "date", unit, primaryLabel, secondaryLabel, metric, unit);
  const datedColumn = (unit, label, metric) => profile("distribution", "date", unit, label, "", metric);
  const timedCombo = (unit, label, second, metric, secondaryUnit) =>
    profile("combo", "date", unit, label, second, metric, secondaryUnit);
  const profiles = {
    "电话量": grouped("通", "呼出电话量", "呼入电话量", "call-count"),
    "电话接通量": grouped("通", "呼出接通量", "呼入接通量", "connected"),
    "沟通人数（联系客户数）": grouped("人次", "呼出沟通人数", "呼入沟通人数", "call-contacts"),
    "呼出/呼入时长(单位:分钟)": grouped("分钟", "呼出时长", "呼入时长", "duration"),
    "短信条数": grouped("条", "发送短信条数", "接收短信条数", "sms"),
    "微信条数": grouped("条", "发送微信条数", "接收微信条数", "wechat"),
    "微信好友数": datedColumn("人", "微信好友数", "friend-total"),
    "微信新增好友": datedColumn("人", "微信新增好友", "friend-added"),
    "平均发送/接收微信条数": grouped("条", "平均发送微信数量", "平均接收微信数量", "wechat-average"),
    "朋友圈统计": datedColumn("条", "朋友圈数（累计）", "moments"),
    "挂机短信发送状态": profile("distribution", "employee", "条", "挂机短信发送量", "", "hangup-sms"),
    "应用累计使用时长统计": profile("combo", "app", "分钟", "应用累计使用时长", "安装人数", "app", "人"),
    "外呼量与接通率趋势": timedCombo("通", "外呼量", "接通率", "outbound-rate", "%"),
    "呼入量与接通率趋势": timedCombo("通", "呼入量", "接通率", "inbound-rate", "%"),
    "外呼总时长与平均通话": timedCombo("分钟", "外呼总时长", "平均通话时长", "outbound-average", "分钟"),
    "呼入通话总时长与平均时长": timedCombo("分钟", "呼入通话总时长", "平均通话时长", "inbound-average", "分钟"),
    "有效电话分析": grouped("通", "有效呼出量", "有效呼入量", "valid-calls"),
    "外呼沟通人数分析": timedCombo("人次", "外呼沟通人数", "外呼联系沟通客户人数", "outbound-contacts", "人"),
    "呼入沟通人数分析": timedCombo("人次", "呼入沟通人数", "呼入沟通客户数", "inbound-contacts", "人"),
    "客户沟通进度分析": profile("pie", "progress", "人", "", "", "records"),
    "客户跟进排名": profile("distribution", "employee", "人次", "跟进客户数", "", "contact-people"),
    "设备统计": profile("share", "activation", "台", "", "", "records"),
    "在线数量": profile("progress", "device-status", "台", "", "", "online"),
    "离线数量": profile("progress", "device-status", "台", "", "", "offline"),
    "锁定数量": profile("progress", "device-status", "台", "", "", "locked")
  };

  const pageTitles = {
    "统计图表": ["电话量", "电话接通量", "沟通人数（联系客户数）", "呼出/呼入时长(单位:分钟)", "短信条数", "微信条数"],
    "微信统计": ["微信条数", "微信好友数", "微信新增好友", "平均发送/接收微信条数", "朋友圈统计"],
    "短信统计": ["短信条数"],
    "手机统计": ["挂机短信发送状态", "应用累计使用时长统计"],
    "客户统计": ["客户沟通进度分析", "客户跟进排名"]
  };
  const callTabTitles = {
    "通话综合分析": [],
    "呼出电话分析": ["外呼量与接通率趋势", "外呼总时长与平均通话"],
    "呼入电话分析": ["呼入量与接通率趋势", "呼入通话总时长与平均时长"],
    "客户联系频次分析": [],
    "有效电话分析": ["有效电话分析"],
    "外呼沟通人数分析": ["外呼沟通人数分析"],
    "呼入沟通人数分析": ["呼入沟通人数分析"]
  };

  function normalizedTitle(value) {
    return String(value ?? "").replaceAll("（", "(").replaceAll("）", ")").replace(/\s+/g, "");
  }

  const byTitle = new Map(Object.entries(profiles).map(([title, info]) => [normalizedTitle(title), info]));

  function find({ title, pageTitle = "", path = "" } = {}) {
    const name = normalizedTitle(title);
    if (name === "设备统计" && !/devicestatistics/.test(path) && /应用|手机/.test(pageTitle)) return undefined;
    return byTitle.get(name);
  }

  const tableOnlyPaths = new Set([
    "/cms/home/adPlatformAnalysis", "/cms/home/reportform/list", "/cms/home/dailyBriefing",
    "/cms/home/workloadStatistics", "/cms/home/sign", "/cms/ai/aiDashboard"
  ]);
  const tableOnlyTitles = new Set(["广告平台分析", "自定义报表", "每日简报", "工作量统计", "打卡统计", "AI看板"]);

  function titlesFor({ pageTitle = "", tabTitle = "", path = "" } = {}) {
    const basePath = path.replace(/\/\d+$/, "");
    if (tableOnlyPaths.has(basePath) || tableOnlyTitles.has(pageTitle)) return [];
    if (basePath === "/cms/home/reportform/call" || pageTitle === "通话分析") {
      return callTabTitles[tabTitle || "通话综合分析"];
    }
    if (basePath === "/cms/device/devicestatistics") {
      return ["设备统计", "在线数量", "离线数量", "锁定数量", "应用累计使用时长统计"];
    }
    return pageTitles[pageTitle];
  }

  const sampleApps = ["企业微信", "云客工作台", "企业邮箱", "外勤打卡"];
  const workProgress = ["待联系", "已沟通", "已预约", "到店"];
  const deviceNames = { online: "当前在线", offline: "当前离线", locked: "当前锁定" };
  const digits = (value) => Number.parseFloat(value) || 0;

  function measurements(row, index) {
    const callCount = digits(row.callCount);
    const connected = digits(row.connected);
    const contacts = digits(row.communicationCount);
    const duration = digits(row.callDuration);
    const totalMessages = digits(row.messageCount);
    const friendCount = digits(row.friendCount);
    const outbound = Math.round(callCount * 0.68);
    const connectedOutbound = Math.round(connected * 0.71);
    const outboundContacts = Math.round(contacts * 0.64);
    const outboundMinutes = Math.round(duration * 0.73);
    const messagesSent = Math.round(totalMessages * 0.59);
    const smsSent = 6 + index % 9;
    const smsReceived = 3 + index % 5;
    return {
      "call-count": [outbound, callCount - outbound],
      connected: [connectedOutbound, connected - connectedOutbound],
      "call-contacts": [outboundContacts, contacts - outboundContacts],
      duration: [outboundMinutes, duration - outboundMinutes],
      sms: [smsSent, smsReceived],
      wechat: [messagesSent, totalMessages - messagesSent],
      "friend-total": [friendCount * 8 + 9],
      "friend-added": [friendCount],
      "wechat-average": [messagesSent, totalMessages - messagesSent, Math.max(contacts, 1)],
      moments: [1 + index % 5],
      "hangup-sms": [2 + index % 11],
      app: [duration * 3 + 18 + index % 7, 1],
      "outbound-rate": [outbound, connectedOutbound],
      "inbound-rate": [callCount - outbound, connected - connectedOutbound],
      "outbound-average": [outboundMinutes, connectedOutbound],
      "inbound-average": [duration - outboundMinutes, connected - connectedOutbound],
      "valid-calls": [Math.round(connectedOutbound * 0.65), Math.round((connected - connectedOutbound) * 0.57)],
      "outbound-contacts": [outboundContacts, Math.round(outboundContacts * 0.57)],
      "inbound-contacts": [contacts - outboundContacts, Math.round((contacts - outboundContacts) * 0.53)],
      "contact-people": [contacts],
      records: [1]
    };
  }

  function pointsFor({ title, pageTitle, path, rows = [] } = {}) {
    const info = find({ title, pageTitle, path });
    if (!info) return undefined;
    const { group, metric } = info;
    if (group === "device-status") {
      const count = rows.filter((row, index) => metric === "locked" ? index % 7 === 2 :
        metric === "online" ? row.network === "在线" : row.network === "离线").length;
      return rows.length ? [[deviceNames[metric], count], ["其他设备", rows.length - count]] : [];
    }
    const totals = new Map();
    rows.forEach((row, index) => {
      const date = String(row.date ?? "").slice(5, 10);
      const groupValues = {
        date, employee: row.employee, app: sampleApps[index % sampleApps.length],
        progress: workProgress[index % workProgress.length],
        activation: index % 6 === 2 ? "未激活" : "已激活"
      };
      const label = groupValues[group];
      if (!label) return;
      const prev = totals.get(label) || [0, 0, 0];
      const values = measurements(row, index)[metric];
      totals.set(label, prev.map((amount, index) => amount + (values[index] ?? 0)));
    });
    const isRate = /-rate$/.test(metric);
    const isDurationAverage = /^(inbound|outbound)-average$/.test(metric);
    const points = [...totals].map(([label, [value, second, divisor]]) => {
      if (isRate) return [label, value, value ? second * 100 / value : 0];
      if (isDurationAverage) return [label, value, second ? value / second : 0];
      if (metric === "wechat-average") return [label, divisor ? value / divisor : 0, divisor ? second / divisor : 0];
      if (info.secondaryLabel) return [label, value, second];
      return [label, value];
    });
    if (metric === "contact-people") points.sort((left, right) => right[1] - left[1]);
    return points;
  }

  window.workbenchChartProfiles = { find, titlesFor, pointsFor };
})();
