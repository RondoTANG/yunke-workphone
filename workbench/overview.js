"use strict";

window.createOperationsOverview = ({ escapeHtml: html, announce, showContent, scopeRatio }) => {
  const daily = [
    { date: "11/19", active: 100, abnormal: 5, outbound: 134, calls: 176, connected: 83, valid: 65, minutes: 217, friends: 90, quickAdd: 21, accepted: 17, voiceVideo: 10, customers: 401, newCustomers: 13, intention: 26, tasks: 12, followed: 65, appointments: 9 },
    { date: "11/20", active: 102, abnormal: 5, outbound: 143, calls: 188, connected: 93, valid: 70, minutes: 236, friends: 98, quickAdd: 25, accepted: 21, voiceVideo: 13, customers: 416, newCustomers: 15, intention: 29, tasks: 13, followed: 72, appointments: 11 },
    { date: "11/21", active: 104, abnormal: 4, outbound: 162, calls: 213, connected: 108, valid: 84, minutes: 261, friends: 107, quickAdd: 28, accepted: 23, voiceVideo: 16, customers: 431, newCustomers: 15, intention: 31, tasks: 17, followed: 85, appointments: 12 },
    { date: "11/22", active: 108, abnormal: 3, outbound: 151, calls: 205, connected: 104, valid: 79, minutes: 248, friends: 113, quickAdd: 36, accepted: 27, voiceVideo: 17, customers: 443, newCustomers: 12, intention: 35, tasks: 14, followed: 87, appointments: 13 },
    { date: "11/23", active: 109, abnormal: 4, outbound: 172, calls: 228, connected: 111, valid: 90, minutes: 288, friends: 124, quickAdd: 34, accepted: 29, voiceVideo: 20, customers: 462, newCustomers: 19, intention: 39, tasks: 19, followed: 95, appointments: 17 },
    { date: "11/24", active: 111, abnormal: 5, outbound: 181, calls: 241, connected: 117, valid: 94, minutes: 302, friends: 131, quickAdd: 41, accepted: 28, voiceVideo: 23, customers: 480, newCustomers: 18, intention: 42, tasks: 23, followed: 102, appointments: 16 },
    { date: "11/25", active: 112, abnormal: 4, outbound: 189, calls: 255, connected: 125, valid: 109, minutes: 325, friends: 140, quickAdd: 43, accepted: 33, voiceVideo: 25, customers: 503, newCustomers: 23, intention: 47, tasks: 22, followed: 111, appointments: 21 },
    { date: "11/26", active: 114, abnormal: 3, outbound: 202, calls: 274, connected: 142, valid: 118, minutes: 351, friends: 151, quickAdd: 49, accepted: 38, voiceVideo: 28, customers: 525, newCustomers: 22, intention: 52, tasks: 26, followed: 119, appointments: 23 }
  ];
  const periods = { today: "今日", yesterday: "昨日", week: "近7日" };
  const number = (value) => value.toLocaleString("zh-CN");
  const ratio = (whole, part) => whole ? (100 * part / whole).toFixed(1) + "%" : "—";
  const overviewMetricNames = ["设备总数", "通话总量", "微信联系好友量", "客户总数"];
  let visibleMetrics = new Set(overviewMetricNames);
  let settingsOpen = false;
  let selected = "today";
  let dates = { start: "", end: "" };
  let root;
  const calendarDate = (item) => "2026-" + item.date.replace("/", "-");

  function chart(title, unit, points, kind = "distribution") {
    const charts = window.workbenchStatisticsCharts;
    if (charts) return charts.render({ title, kind, points, unit });
    return '<section class="chart-card"><h3>' + html(title) + '</h3><table><tbody>' +
      points.map(([label, value]) => '<tr><th scope="row">' + html(label) + '</th><td>' +
        html(number(value) + " " + unit) + "</td></tr>").join("") + "</tbody></table></section>";
  }

  function block(title, contents) {
    return '<section class="overview-section"><h2>' + html(title) + '</h2><div class="chart-blocks">' + contents + "</div></section>";
  }

  function render(container) {
    root = container;
    root.onclick = (event) => {
      const period = event.target.closest("[data-overview-period]")?.dataset.overviewPeriod;
      if (!period) return;
      selected = period;
      dates = { start: "", end: "" };
      draw();
      root.querySelector('[data-overview-period="' + period + '"]').focus();
      announce("已切换为" + periods[period]);
    };
    root.onchange = (event) => {
      const metric = event.target.dataset.overviewMetric;
      if (!metric) return;
      const possible = new Set(visibleMetrics);
      if (event.target.checked) possible.add(metric);
      else possible.delete(metric);
      if (!possible.size) {
        event.target.checked = true;
        announce("至少保留一个指标。");
        return;
      }
      visibleMetrics = possible;
      settingsOpen = true;
      draw();
      root.querySelectorAll('[data-overview-metric]').forEach((input) => {
        if (input.dataset.overviewMetric === metric) input.focus();
      });
      announce("指标配置已更新。");
    };
    root.onsubmit = (event) => {
      if (event.target.id !== "overview-dates") return;
      event.preventDefault();
      const values = Object.fromEntries(new FormData(event.target));
      if (values.start && values.end && values.start > values.end) {
        const input = event.target.elements.end;
        input.setCustomValidity("结束日期须等于或晚于开始日期。");
        input.reportValidity();
        input.setCustomValidity("");
        return;
      }
      dates = values;
      selected = values.start || values.end ? "custom" : "today";
      draw();
      root.querySelector('#overview-dates button').focus();
      announce("统计日期已更新。");
    };
    draw();
  }

  function draw() {
    const fraction = scopeRatio();
    const scoped = daily.map(({ date, ...values }) => ({ date, ...Object.fromEntries(
      Object.entries(values).map(([key, value]) => [key, Math.round(value * fraction)])) }));
    const index = selected === "yesterday" ? scoped.length - 2 : scoped.length - 1;
    const periodRows = selected === "custom" ? scoped.filter((item) => (
      (!dates.start || calendarDate(item) >= dates.start) && (!dates.end || calendarDate(item) <= dates.end)
    )) : selected === "week" ? scoped.slice(-7) : [scoped[index]];
    const day = periodRows.at(-1);
    const trend = selected === "custom" ? periodRows : scoped.slice(index - 6, index + 1);
    const settings = '<details' + (settingsOpen ? " open" : "") + '><summary class="outline">指标配置</summary>' +
      '<fieldset class="org-checklist"><legend>显示指标</legend>' + overviewMetricNames.map((name) =>
        '<label><input type="checkbox" data-overview-metric="' + name + '"' +
        (visibleMetrics.has(name) ? " checked" : "") + ">" + name + "</label>").join("") + "</fieldset></details>";
    const rangeLabel = selected === "custom" ? (dates.start || "最早") + "–" + (dates.end || "最新") :
      selected === "week" ? "11/20–11/26" : day?.date || "";
    const range = '<form id="overview-dates" class="filter" aria-label="统计日期">' +
      '<label class="control"><span>开始日期</span><input name="start" type="date" aria-label="开始日期" value="' + html(dates.start) + '"></label>' +
      '<label class="control"><span>结束日期</span><input name="end" type="date" aria-label="结束日期" value="' + html(dates.end) + '"></label>' +
      '<div class="filter-actions"><button class="action" type="submit">查询</button></div></form>';
    const time = '<div class="overview-toolbar"><div><span>统计范围</span>' +
      Object.entries(periods).map(([key, label]) => '<button type="button" class="outline" aria-pressed="' + (key === selected) +
        '" data-overview-period="' + key + '">' + label + "</button>").join("") +
      '</div><span class="muted">' + html(rangeLabel) + " · 合成运营数据</span>" + settings + "</div>" + range;
    if (!day || fraction === 0) {
      showContent(time + '<section class="scenario-pane"><h2>当前范围无样例</h2><p>选择其它组织或日期后查询。</p></section>');
      return;
    }
    const sum = (key) => periodRows.reduce((total, item) => total + item[key], 0);
    const cards = [
      ["设备总数", Math.round(126 * fraction), [["激活", day.active], ["异常", day.abnormal]]],
      ["通话总量", sum("calls"), [["有效电话量", sum("valid")], ["外呼接通率", ratio(sum("outbound"), sum("connected"))]]],
      ["微信联系好友量", sum("friends"), [["加好友量", sum("accepted")], ["视频语音量", sum("voiceVideo")]]],
      ["客户总数", day.customers, [["新增", sum("newCustomers")], ["意向", day.intention]]]
    ];
    const displayCards = cards.filter(([label]) => visibleMetrics.has(label));
    const metrics = '<div class="overview-kpis">' + displayCards.map(([label, value, details]) => (
      '<section class="overview-kpi"><h2>' + label + '</h2><strong>' + number(value) + '</strong><div>' +
      details.map(([name, count]) => '<span>' + name + " <b>" + html(typeof count === "number" ? number(count) : count) + "</b></span>").join("") +
      "</div></section>"
    )).join("") + "</div>";
    const followUp = block("客户跟进", chart("跟进提醒执行情况", "人次", [
      ["已跟进客户", sum("followed")], ["新增客户", sum("newCustomers")], ["预约试驾", sum("appointments")]
    ]));
    const outbounds = sum("outbound");
    const morning = Math.round(outbounds * .31);
    const midday = Math.round(outbounds * .26);
    const connectRate = 100 * sum("connected") / Math.max(1, outbounds);
    const ranking = [["西区交付组", connectRate - 15], ["城西展厅", connectRate - 10], ["东区线索中心", connectRate - 5]]
      .map(([name, value]) => [name, Number(value.toFixed(1))]);
    const calls = block("电话沟通", chart("近7天团队外呼趋势", "通", trend.map((item) => [item.date, item.outbound]), "trend") +
      chart("通话时长", "分钟", trend.map((item) => [item.date, item.minutes]), "trend") +
      chart("外呼时段分布", "通", [["09:00–11:00", morning], ["11:00–15:00", midday], ["15:00–18:00", outbounds - morning - midday]]) +
      chart("外呼接通低位榜", "%", ranking, "ranking"));
    const added = sum("quickAdd");
    const accepted = sum("accepted");
    const wechat = block("微信沟通", chart("近7天沟通人数", "人", trend.map((item) => [item.date, item.friends]), "trend") +
      chart("好友增长", "人", trend.map((item) => [item.date, item.accepted]), "trend") +
      chart("主动加好友", "人 · 通过率 " + ratio(added, accepted),
        [["已通过", accepted], ["待通过或未通过", added - accepted]], "share"));
    const eastDevices = Math.round(day.active * .46);
    const westDevices = Math.round(day.active * .42);
    const devices = block("设备情况", chart("员工设备分布", "部", [["东区事业部", eastDevices],
      ["西区事业部", westDevices], ["系统支持组", day.active - eastDevices - westDevices]], "share") +
      chart("轨迹情况", "部", [["轨迹可查看", day.active - day.abnormal], ["待排查", day.abnormal]]));
    const trends = block("客户与任务增长", chart("客户增长量", "人", trend.map((item) => [item.date, item.newCustomers]), "trend") +
      chart("任务增长量", "项", trend.map((item) => [item.date, item.tasks]), "trend") +
      chart("任务完成增长量", "项", trend.map((item) => [item.date, Math.round(item.tasks * 0.71)]), "trend"));
    showContent(time + metrics + followUp + calls + wechat + devices + trends);
  }

  return { render, draw };
};
