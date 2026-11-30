"use strict";

const catalog = window.workbenchCatalog;
const element = (id) => document.getElementById(id);
const pages = new Map();
const areaList = catalog.map((area) => {
  const items = area.groups.flatMap((group) => group.pages.map((page) => {
    const record = { ...page, area, group };
    pages.set(page.id, record);
    return record;
  }));
  return { ...area, items };
});
const defaultPage = areaList[0].items[0];
let active = defaultPage;
let activeTab = null;
let table = null;
let lastDialogTrigger = null;
let departmentWorkbench;
let operationsOverview;
let mutationWorkbench;
const pagination = { index: 1, limit: 5 };
const organization = { page: "", department: "", employee: "", query: "", expanded: new Set() };
let advancedInlineOpen = false;
const inspector = element("inspector");
const navSearch = element("nav-search");
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));
const searchText = (value) => String(value ?? "").trim().toLowerCase();
const linkTo = (id, tab) => "#" + id + (tab ? "/" + tab : "");
const dateOnly = (value) => String(value ?? "").slice(0, 10);
const evidence = {
  observed: ["已核实页面", ""],
  structure: ["页面已核实", ""],
  menu: ["入口已核实", "caution"],
  history: ["既有生产后台观察", "caution"],
  pending: ["待核实页面", "caution"]
};

function announce(text) {
  element("live").textContent = text;
}

function paintMenu() {
  element("areas").innerHTML = areaList.map((area) => (
    '<a class="area-link" href="' + linkTo(area.items[0].id) + '"' +
    (area.id === active.area.id ? ' aria-current="true"' : "") + '>' + escapeHtml(area.title) + "</a>"
  )).join("");

  const query = searchText(navSearch.value);
  const visibleAreas = query ? areaList : areaList.filter((area) => area.id === active.area.id);
  const links = visibleAreas.flatMap((area) => area.groups.map((group) => {
    const matches = group.pages.filter((page) => (
      searchText([area.title, group.title, page.title, ...((page.tabs || []).map((tab) => tab.title))].join(" ")).includes(query)
    ));
    if (matches.length === 0) return "";
    const groupName = query ? area.title + " / " + group.title : group.title;
    return '<details class="menu-set" open><summary>' + escapeHtml(groupName) + "</summary>" +
      matches.map((page) => (
        '<a class="menu-link" href="' + linkTo(page.id) + '"' +
        (page.id === active.id ? ' aria-current="page"' : "") + '>' + escapeHtml(page.title) + "</a>"
      )).join("") + "</details>";
  }));

  element("groups").innerHTML = links.some(Boolean)
    ? links.join("")
    : '<p class="muted">没有匹配的模块。</p>';
}

function fieldByKey(key) {
  return window.workbenchFields[key];
}

function fieldLabel(key) {
  return fieldByKey(key)?.label || key;
}

function getSelection() {
  const pathParts = location.hash.slice(1).split("/");
  const page = pages.get(pathParts[0]) || defaultPage;
  const tab = (page.tabs || []).find((item) => item.id === pathParts[1]) || (page.tabs || [])[0];
  return [page, tab];
}

function mutationContext() {
  return { page: active, tab: activeTab, render: refreshTable };
}

function refreshTable() {
  const filters = table?.filterValues || {};
  table = { ...active, ...activeTab, filterValues: filters };
  mutationWorkbench.beforeRender(table, mutationContext());
  pagination.index = 1;
  renderTable();
}

function renderPage() {
  [active, activeTab] = getSelection();
  if (organization.page !== active.id) {
    Object.assign(organization, { page: active.id, department: "", employee: "", query: "", expanded: new Set() });
    advancedInlineOpen = false;
  }
  table = { ...active, ...activeTab };
  pagination.index = 1;
  table.filterValues = {};
  if (inspector.open) inspector.close();

  const [label, modifier] = evidence[table.evidence || "menu"];
  element("evidence").innerHTML = '<span class="badge ' + modifier + '">' + label + "</span>";
  element("breadcrumb").innerHTML = [active.area.title, active.group.title, active.title]
    .filter((crumb, index, all) => all.indexOf(crumb) === index)
    .map(escapeHtml).join('<span class="crumb-divider" aria-hidden="true">/</span>');
  element("page-title").textContent = active.title;
  element("page-description").textContent = table.description || "";
  document.title = active.title + " · 工作手机数据工作台";
  element("tabs").innerHTML = (active.tabs || []).map((tab) => (
    '<a class="tab" href="' + linkTo(active.id, tab.id) + '"' +
    (tab.id === activeTab.id ? ' aria-current="page"' : "") + ">" + escapeHtml(tab.title) + "</a>"
  )).join("");
  paintMenu();
  const container = element("body");
  container.onclick = null;
  container.oninput = null;
  container.onchange = null;
  container.onsubmit = null;
  container.onreset = null;
  if (active.source?.endsWith("/cms/settings/department")) {
    departmentWorkbench.render(container, activeTab?.title);
    return;
  }
  if (active.source?.endsWith("/cms/home/statistics")) {
    table.organizationScope = true;
    operationsOverview.render(container);
    return;
  }
  mutationWorkbench.beforeRender(table, mutationContext());
  renderTable();
}

function controlValues(filter) {
  if (filter.values?.length) return filter.values;
  const field = filter.field || filter.key;
  return [...new Set((table.rows || []).map((row) => row[field]).filter((value) => value !== "" && value != null))]
    .map(String);
}

function controlMarkup(filter) {
  const current = table.filterValues[filter.key];
  const selected = new Set(Array.isArray(current) ? current.map(String) : [String(current || "")]);
  const value = escapeHtml(current || "");
  const caption = escapeHtml(filter.label);
  const fieldName = escapeHtml(filter.key);
  const values = filter.type === "select" || filter.type === "radio" || filter.values?.length || filter.key === "state"
    ? controlValues(filter) : null;
  if (filter.type === "radio") {
    return '<fieldset class="control filter-options"><legend>' + caption + '</legend><div>' +
      ["", ...values].map((option) => {
        const label = escapeHtml(option);
        return '<label><input type="radio" name="' + fieldName + '" value="' + label + '"' +
          (label === value ? " checked" : "") + '>' + (label || "全部") + "</label>";
      }).join("") + "</div></fieldset>";
  }
  const original = filter.observedLabel ? ' data-observed-label="' + escapeHtml(filter.observedLabel) + '"' : "";
  const accessible = ' aria-label="' + escapeHtml(filter.placeholder || filter.label) + '"';
  const choices = values ? '<select name="' + fieldName + '"' + accessible + original + (filter.multiple ? " multiple" : "") + ">" +
    (!filter.multiple ? '<option value="">全部</option>' : "") +
    values.map((option) => {
      const label = escapeHtml(option);
      return '<option value="' + label + '"' + (selected.has(String(option)) ? " selected" : "") + ">" + label + "</option>";
    }).join("") + "</select>" : "";
  const input = '<input type="' + (filter.type || "search") + '" name="' + fieldName +
    '" value="' + value + '" placeholder="' + escapeHtml(filter.placeholder || "") + '"' + original + ' autocomplete="off">';
  return '<label class="control"><span>' + caption + "</span>" + (choices || input) + "</label>";
}

function scalarSearch(row) {
  return searchText(Object.values(row).filter((value) => typeof value === "string" || typeof value === "number").join(" "));
}

function matchesFilter(row, filter, value) {
  if (Array.isArray(value)) return !value.length || value.some((option) => matchesFilter(row, filter, option));
  if (!value) return true;
  if (filter.match === "display") return true;
  if (filter.match === "global" || filter.key === "query") return scalarSearch(row).includes(searchText(value));
  const raw = row[filter.field || filter.key];
  if (filter.edge || filter.key === "start" || filter.key === "end") {
    const date = dateOnly(raw ?? row[table.dateField]);
    const start = (filter.edge || filter.key) === "start";
    return Boolean(date) && (start ? date >= dateOnly(value) : date <= dateOnly(value));
  }
  const difference = Number.parseFloat(raw) - Number.parseFloat(value);
  if (filter.match === "min") return difference >= 0;
  if (filter.match === "max") return difference <= 0;
  if (filter.match === "date") return dateOnly(raw) === dateOnly(value);
  if (filter.match === "exact" || filter.values) return String(raw ?? "") === value;
  return searchText(raw).includes(searchText(value));
}

function currentFilters() {
  return [...(table.filters || []), ...(table.advanced?.fields || [])];
}

function matchingRows() {
  const filters = currentFilters().filter((filter) => table.filterValues[filter.key]);
  return (table.rows || []).filter((row) => {
    if (table.organizationScope && organization.department && organizationUnit(row) !== organization.department) return false;
    if (table.organizationScope && organization.employee && row.employee !== organization.employee) return false;
    return filters.every((filter) => matchesFilter(row, filter, table.filterValues[filter.key]));
  });
}

function invalidDateRange(values, filters) {
  const byRange = new Map();
  for (const filter of filters) {
    const edge = filter.edge || (filter.key === "start" || filter.key === "end" ? filter.key : "");
    if (!edge) continue;
    const scope = filter.range || "default";
    const pair = byRange.get(scope) || {};
    pair[edge] = filter.key;
    byRange.set(scope, pair);
  }
  for (const pair of byRange.values()) {
    if (values[pair.start] && values[pair.end] && values[pair.start] > values[pair.end]) return pair.end;
  }
  return "";
}

function cellMarkup(row, field) {
  const value = escapeHtml(row[field] ?? "—");
  const layout = fieldByKey(field)?.layout;
  if (layout === "status") {
    const modifiers = /异常|未接|离线|关闭|禁用|失效|失败|未绑定/.test(value)
      ? " warn" : /待|停用|未送达|未核/.test(value) ? " neutral" : "";
    return '<span class="pill' + modifiers + '">' + value + "</span>";
  }
  if (layout === "rate") {
    const proportion = Math.max(0, Math.min(100, Number.parseFloat(value) || 0));
    return '<div class="long-value"><span class="bar" style="--portion:' + proportion + '%"></span>' + value + "</div>";
  }
  return value;
}

function renderMetrics(rows) {
  if (!table.metrics?.length) return "";
  return '<div class="metrics" aria-label="样例数据汇总">' + table.metrics.map((metric) => (
    '<div class="metric"><span>' + escapeHtml(metric.label) + "</span><strong>" +
    escapeHtml(metric.value(rows)) + "</strong></div>"
  )).join("") + "</div>";
}

function renderFilters(filters = table.filters || [], advanced = false) {
  const groups = new Map();
  const markup = filters.map((filter) => {
    if (!filter.range || !filter.scopeLabel) return controlMarkup(filter);
    const siblings = groups.get(filter.range);
    if (siblings) {
      siblings.push(filter);
      return "";
    }
    const scope = [filter];
    groups.set(filter.range, scope);
    return scope;
  }).map((item) => Array.isArray(item) ?
    '<fieldset class="filter-range"><legend>' + escapeHtml(item[0].scopeLabel) + '</legend><div>' +
    item.map(controlMarkup).join("") + "</div></fieldset>" : item).join("");
  const formName = advanced ? "advanced-filters" : "filters";
  const label = advanced ? "高级筛选条件" : "列表筛选";
  return markup ? '<form id="' + formName + '" class="filter' + (advanced ? " advanced-filter" : "") +
    '" aria-label="' + label + '">' + markup +
    '<div class="filter-actions"><button class="action" type="submit">查询</button>' +
    '<button class="quiet" type="reset">重置</button></div></form>' : "";
}

function renderCommands() {
  if (!table.commands?.length) return "";
  return '<div class="command-bar" aria-label="后台功能观察"><span class="command-label">可见功能</span>' +
    table.commands.map((command) => '<button type="button" class="outline command-button" data-command="' +
      escapeHtml(command) + '">' + escapeHtml(command.replace(/\s/g, "")) + "</button>").join("") + "</div>";
}

function renderAdvancedInline() {
  if (!advancedInlineOpen || table.advanced?.mode !== "inline") return "";
  return '<section class="advanced-panel"><h2>高级筛选</h2>' +
    '<p>选项与结果来自合成记录。云客生产取值需另行核对。</p>' + renderFilters(table.advanced.fields, true) + "</section>";
}

function filterInputValues(form, filters, clear = false) {
  const data = new FormData(form);
  const combined = { ...table.filterValues };
  for (const filter of filters) {
    delete combined[filter.key];
    if (!clear) combined[filter.key] = filter.multiple ? data.getAll(filter.key) : (data.get(filter.key) || "");
  }
  return combined;
}

function submitFilters(event, filters, close = false) {
  event.preventDefault();
  const form = event.target;
  const values = filterInputValues(form, filters);
  const invalid = invalidDateRange(values, filters);
  if (invalid) {
    const end = form.elements[invalid];
    end.setCustomValidity("结束日期须等于或晚于开始日期。");
    end.reportValidity();
    end.setCustomValidity("");
    return;
  }
  table.filterValues = values;
  pagination.index = 1;
  if (close) inspector.close();
  renderTable();
  if (!close) element(form.id)?.querySelector('[type="submit"]')?.focus();
  announce("查询完成，共 " + matchingRows().length + " 条记录。");
}

function resetFilters(event, filters, close = false) {
  event.preventDefault();
  const form = event.target;
  table.filterValues = filterInputValues(form, filters, true);
  pagination.index = 1;
  if (close) inspector.close();
  renderTable();
  if (!close) element(form.id)?.querySelector('[type="reset"]')?.focus();
  announce("已重置筛选。");
}

function showAdvancedSearch(trigger) {
  if (table.advanced.mode === "inline") {
    advancedInlineOpen = !advancedInlineOpen;
    renderTable();
    const focus = advancedInlineOpen ? '#advanced-filters input, #advanced-filters select' :
      '[data-command="高级筛选"]';
    element("body").querySelector(focus)?.focus();
    return;
  }
  const controls = table.advanced.fields;
  openInspector("高级搜索", active.title + " · 合成筛选条件",
    '<p class="footer-note">选项与结果来自合成记录。云客生产取值需另行核对。</p>' + renderFilters(controls, true), trigger);
  const form = element("advanced-filters");
  form.addEventListener("submit", (event) => submitFilters(event, controls, true));
  form.addEventListener("reset", (event) => resetFilters(event, controls, true));
}

function renderCharts(rows) {
  const charts = window.workbenchStatisticsCharts;
  const profiles = window.workbenchChartProfiles;
  const context = { pageTitle: active.title, tabTitle: activeTab?.title,
    path: new URL(table.source || active.source || location.href, location.href).pathname };
  const verifiedTitles = profiles.titlesFor(context);
  const specs = Array.isArray(verifiedTitles) ? verifiedTitles.map((title) => [title, ""]) : table.chartSpecs || [];
  if (!specs.length) return "";
  return '<div class="chart-blocks">' + specs.map(([title, type]) => {
    const request = { ...context, title, rows };
    const profile = profiles.find(request);
    if (profile) return charts.render({ title, ...profile, points: profiles.pointsFor(request) });
    const kind = charts.kindFor({ title, pageTitle: active.title, legacyType: type });
    if (kind === "funnel") {
      const stages = ["线索数", "初步沟通", "确认需求", "邀约", "到店", "试驾", "大定", "成交"];
      const fractions = [1, .85, .66, .52, .4, .28, .19, .12];
      const points = rows.length ? stages.map((stage, index) => [stage, Math.floor(rows.length * fractions[index])]) : [];
      return charts.render({ title, kind, points, unit: "条" });
    }
    const grouped = new Map();
    const volumes = new Map();
    const duration = new Map();
    const regions = ["广东", "上海", "四川", "浙江", "安徽", "北京", "山东", "江苏", "湖北", "河南"];
    let unit = "";
    rows.forEach((row, index) => {
      let key;
      if (kind === "trend") key = dateOnly(row.date || row[table.dateField]).slice(5);
      else if (kind === "geography") key = regions[index % regions.length];
      else if (/线索意向分布/.test(title)) key = ["高意向", "中意向", "低意向", "待确认"][index % 4];
      else if (/广告平台统计/.test(title)) key = ["抖音", "百度", "视频号", "其他"][index % 4];
      else if (kind === "distribution" && /时段|频次|时间段/.test(title)) {
        const hour = Number.parseInt(String(row.callAt || row.lastMessageAt || "").slice(11, 13), 10);
        const bucket = Number.isFinite(hour) ? Math.floor(hour / 3) * 3 : 9 + (index % 4) * 3;
        key = String(bucket).padStart(2, "0") + ":00–" + String(bucket + 3).padStart(2, "0") + ":00";
      } else if (kind === "ranking") key = row.employee || row.department;
      else if (kind === "distribution") key = row.department || row.team || row.employee;
      else key = row.state || row.department || row.team;
      if (!key) return;
      let [label, amount] = window.workbenchScenarios.chartMetric(title, row);
      if (kind === "geography") [label, amount] = ["人", Math.max(1, Number(row.communicationCount) || 1)];
      if (/量与接通率趋势/.test(title)) [label, amount] = ["通", row.callCount];
      if (/线索意向分布|广告平台统计/.test(title)) [label, amount] = ["条", 1];
      unit = label;
      grouped.set(key, (grouped.get(key) || 0) + (Number(amount) || 0));
      if (/量与接通率趋势/.test(title)) volumes.set(key, (volumes.get(key) || 0) + (Number(row.connected) || 0));
      if (/总时长与平均/.test(title)) duration.set(key, (duration.get(key) || 0) + (Number(row.connected) || 1));
    });
    let points = [...grouped];
    if (kind === "trend" || kind === "distribution") points.sort(([left], [right]) => left.localeCompare(right));
    if (volumes.size) points = points.map(([label, value]) => [label, value, value ? (volumes.get(label) || 0) * 100 / value : 0]);
    if (duration.size) points = points.map(([label, value]) => [label, value, value / (duration.get(label) || 1)]);
    const rankLimit = /低位|拉低|后\s*\d/.test(title) ? 5 : 10;
    if (kind === "ranking") points.sort((left, right) => rankLimit === 5 ? left[1] - right[1] : right[1] - left[1]);
    const secondaryLabel = volumes.size ? "接通率" : duration.size ? "平均通话时长" : "";
    const secondaryUnit = volumes.size ? "%" : duration.size ? "分钟" : "";
    return charts.render({ title, kind, points: points.slice(0, rankLimit), unit, secondaryLabel, secondaryUnit,
      order: rankLimit === 5 ? "asc" : "desc" });
  }).join("") + "</div>";
}

function renderContentSections() {
  if (!table.sectionLabels?.length) return "";
  return '<section class="section-list" aria-label="后台可见内容">' + table.sectionLabels.map((label) =>
    '<div>' + escapeHtml(label) + "</div>"
  ).join("") + "</section>";
}

function renderScenario(matches) {
  const preview = table.preview;
  if (!preview?.rows.length) return "";
  const hasFilter = (table.organizationScope && organization.department) ||
    Object.values(table.filterValues || {}).some((value) => Array.isArray(value) ? value.length : Boolean(value));
  const positions = new Set(matches.map((row) => row.previewIndex));
  const visible = preview.rows.map(([name, value], index) => ({ name, value, index }))
    .filter((item) => !hasFilter || positions.has(item.index));
  return '<section class="scenario-pane"><h2>' + escapeHtml(preview.title) + '</h2>' +
    (visible.length ? "<ul>" + visible.map(({ name, value, index }) => '<li><button type="button" data-scenario-index="' +
      index + '"><span><strong>' + escapeHtml(name) + '</strong><small>' + escapeHtml(value) +
      '</small></span><span aria-hidden="true">›</span></button></li>').join("") + "</ul>" :
      '<p class="muted">当前条件没有匹配的演示记录。</p>') + "</section>";
}

function rowButton(row, action, supplemental, content = "") {
  const name = escapeHtml(action.label);
  const tableIndex = supplemental == null ? "" : ' data-supplemental="' + supplemental + '"';
  return '<button type="button" class="row-action" data-row="' + escapeHtml(row.id) +
    '" data-action="' + escapeHtml(action.id) + '" data-action-label="' + name + '"' + tableIndex +
    (content ? ' aria-label="' + name + " " + escapeHtml(row.id) + '"' : "") +
    ">" + (content || name) + "</button>";
}

function listTable(fields, rows, hasActions, actions, supplemental, name) {
  const columns = fields.map((field) => '<th scope="col">' + escapeHtml(fieldLabel(field)) + "</th>").join("");
  const filled = rows.map((row) => {
    const cells = fields.map((field, index) => {
      let cell = cellMarkup(row, field);
      if (index === 0 && !hasActions && actions.length) {
        cell = rowButton(row, actions[0], supplemental, cell) +
          (actions.length > 1 ? '<span class="cell-actions">' +
            actions.slice(1).map((action) => rowButton(row, action, supplemental)).join("") + "</span>" : "");
      }
      return "<td>" + cell + "</td>";
    }).join("");
    const extra = hasActions ? '<td><div class="row-actions">' +
      actions.map((action) => rowButton(row, action, supplemental)).join("") + "</div></td>" : "";
    return "<tr>" + cells + extra + "</tr>";
  }).join("");
  const count = fields.length + Number(hasActions);
  const empty = '<tr class="empty-row"><td colspan="' + count + '">当前条件没有匹配的演示记录。</td></tr>';
  return '<div class="table-wrap" tabindex="0" aria-label="' + escapeHtml(name) +
    '"><table><thead><tr>' + columns + (hasActions ? '<th scope="col">操作</th>' : "") +
    "</tr></thead><tbody>" + (filled || empty) + "</tbody></table></div>";
}

function renderSupplementalTables(rows) {
  if (!table.supplementalFields?.length) return "";
  return table.supplementalFields.map((fields, index) => {
    const name = table.supplementalNames?.[index] || fieldLabel(fields[0]) + "明细";
    return '<section class="table-panel next-table"><div class="table-caption"><h2>' + escapeHtml(name) +
      '<span>共 ' + rows.length + ' 条</span></h2></div>' +
      listTable(fields, rows, Boolean(table.supplementalOperations?.[index]),
        table.supplementalActions?.[index] || [{ id: "details", label: "查看明细" }], index, name) +
      "</section>";
  }).join("");
}

function organizationUnit(row) {
  return row.department || row.team || row.store || "";
}

function scopeAction(label, department, employee, pressed) {
  return '<button type="button" class="scope-item" data-scope-department="' + escapeHtml(department) +
    '" data-scope-employee="' + escapeHtml(employee) + '" aria-pressed="' + pressed + '">' + escapeHtml(label) + "</button>";
}

function renderScopeBranches() {
  const teams = new Map();
  for (const row of table.rows || []) {
    const team = organizationUnit(row);
    if (!team) continue;
    if (!teams.has(team)) teams.set(team, new Set());
    if (row.employee) teams.get(team).add(row.employee);
  }
  const term = searchText(organization.query);
  const branches = [...teams.entries()].flatMap(([team, employees]) => {
    const teamMatches = !term || searchText(team).includes(term);
    const names = [...employees].filter((name) => teamMatches || searchText(name).includes(term));
    if (!teamMatches && !names.length) return [];
    const opened = Boolean(term || organization.expanded.has(team));
    const staff = names.map((name) => '<li>' +
      scopeAction(name, team, name, organization.department === team && organization.employee === name) + "</li>").join("");
    return '<li><div class="scope-branch">' + (names.length ? '<button type="button" class="scope-toggle" aria-label="' +
      escapeHtml((opened ? "收起" : "展开") + team) + '" data-scope-toggle="' + escapeHtml(team) +
      '" aria-expanded="' + opened + '">' + (opened ? "▾" : "▸") + "</button>" : "") +
      scopeAction(team, team, "", organization.department === team && !organization.employee) + "</div>" +
      (opened && staff ? '<ul class="scope-staff">' + staff + "</ul>" : "") + "</li>";
  });
  return '<ul class="scope-tree"><li>' + scopeAction("全部组织", "", "", !organization.department && !organization.employee) +
    "</li>" + branches.join("") + "</ul>" + (branches.length ? "" : '<p class="muted scope-empty">没有匹配的部门或员工。</p>');
}

function renderScopedContent(content) {
  const container = element("body");
  if (!table.organizationScope) {
    container.innerHTML = content;
    return;
  }
  container.innerHTML = '<div class="scope-layout"><aside class="scope-panel" aria-label="组织范围"><h2>组织范围</h2>' +
    '<label class="scope-search"><span>查找部门或员工</span><input type="search" id="scope-search" placeholder="请输入搜索关键字" value="' +
    escapeHtml(organization.query) + '"></label><nav id="scope-branches" aria-label="组织及员工">' + renderScopeBranches() +
    '</nav></aside><div class="scope-content">' + content + "</div></div>";
}

function renderTable() {
  const rows = matchingRows();
  const commands = renderCommands() + renderAdvancedInline();
  const charts = renderCharts(rows);
  const sections = renderContentSections();
  const filterMarkup = table.filters?.length ? renderFilters() : "";
  const changes = mutationWorkbench.renderRecords(mutationContext());
  if (!table.fields?.length) {
    const note = table.note || (!charts && !sections ? "已记录原后台可见功能。页面的字段和规则需要结合产品配置继续核实。" : "");
    renderScopedContent(filterMarkup + commands + charts + renderScenario(rows) + sections + (note ? '<section class="note"><h2>' +
      (table.evidence === "observed" ? "页面信息" : "页面规则待核实") +
      "</h2><p>" + escapeHtml(note) + "</p></section>" : "") + changes);
    return;
  }

  const totalPages = Math.max(1, Math.ceil(rows.length / pagination.limit));
  pagination.index = Math.min(pagination.index, totalPages);
  const offset = (pagination.index - 1) * pagination.limit;
  const visible = rows.slice(offset, offset + pagination.limit);
  const actions = table.actions || [{ id: "details", label: "详情" }];
  const datasetName = table.datasetName || "数据列表";
  const notes = table.note ? '<p class="footer-note">' + escapeHtml(table.note) + "</p>" : "";
  renderScopedContent(renderMetrics(rows) + filterMarkup + commands + charts + sections +
    '<section class="table-panel" aria-labelledby="table-title"><div class="table-caption">' +
    '<h2 id="table-title">' + escapeHtml(datasetName) + '<span>共 ' + rows.length + ' 条</span></h2>' +
    '<button class="outline" id="export-list" type="button"' + (rows.length ? "" : " disabled") + '>导出样例 CSV</button></div>' +
    listTable(table.fields, visible, table.hasOperationColumn !== false, actions, null, datasetName) +
    '<div class="pagination"><span>第 ' + pagination.index + " 页 / 共 " + totalPages + ' 页</span><div>' +
    '<button type="button" class="page-step" data-step="-1"' + (pagination.index === 1 ? " disabled" : "") + '>上一页</button>' +
    '<button type="button" class="page-step" data-step="1"' + (pagination.index === totalPages ? " disabled" : "") + '>下一页</button>' +
    '<label class="page-step">每页 <select id="page-size" aria-label="每页条数">' +
    [5, 10, 20].map((size) => '<option' + (pagination.limit === size ? " selected" : "") + ">" + size + "</option>").join("") +
    "</select></label></div></div></section>" + renderSupplementalTables(rows) + changes + notes);
}

function openInspector(title, eyebrow, content, trigger) {
  lastDialogTrigger = trigger;
  element("dialog-title").textContent = title;
  element("dialog-eyebrow").textContent = eyebrow;
  element("dialog-body").innerHTML = content;
  inspector.showModal();
}

function showRules(trigger) {
  const [label] = evidence[table.evidence || "menu"];
  const rules = (table.rules || []).map((rule) => "<li>" + escapeHtml(rule) + "</li>").join("");
  const allFields = [...new Set([...(table.fields || []), ...(table.supplementalFields || []).flat()])];
  const fields = allFields.map((key) => (
    "<dt>" + escapeHtml(fieldLabel(key)) + "</dt><dd>" +
    escapeHtml(table.fieldNotes?.[key] || "样例列，接口字段以云客契约为准。") + "</dd>"
  )).join("");
  const source = table.source ? '<p class="footer-note"><a target="_blank" rel="noopener noreferrer" href="https://crm2.yunkecn.com/">打开云客后台</a></p>' : "";
  openInspector("页面规则", active.title + " · " + label,
    (rules ? "<h3>已观察信息与核对点</h3><ul>" + rules + "</ul>" :
      '<p class="note">规则细节待从原后台核实。</p>') +
    (fields ? '<h3>列表字段</h3><dl class="data-pairs">' + fields + "</dl>" : "") + source, trigger);
}

function showChat(row, label, trigger) {
  const day = dateOnly(row[table.dateField]) || "2026-11-12";
  const fallbackMessages = [
    { side: "outgoing", speaker: row.employee || "顾问 E-021", date: day + " 10:08", body: "您上次关注的车型周六有试驾车，方便到店体验吗？" },
    { side: "incoming", speaker: row.customer || "潜客 A17", date: day + " 10:23", body: "周六上午可以，十点有空吗？" },
    { side: "outgoing", speaker: row.employee || "顾问 E-021", date: day + " 10:26", body: "可以，十点为您预留，稍后发门店地址。" }
  ];
  const messages = Array.isArray(row.chatMessages) ? row.chatMessages : fallbackMessages;
  const chatSearch = '<form class="filter" id="chat-filters"><label class="control">开始日期<input type="date" name="chatStart"></label>' +
    '<label class="control">结束日期<input type="date" name="chatEnd"></label>' +
    '<label class="control">关键词<input type="search" name="keyword"></label>' +
    '<button class="action" type="submit">查询</button><button class="quiet" type="reset">重置</button></form>';
  const chatExport = '<button id="chat-export" type="button" class="outline">导出会话样例 CSV</button>';
  openInspector(label, "合成私聊 · " + (row.customer || "会话样例"), chatSearch + chatExport +
    '<div class="chat" id="chat-list"></div>', trigger);
  const form = element("chat-filters");
  const exportButton = element("chat-export");
  let selected = messages;
  const renderMessages = (start, end, keyword) => {
    selected = messages.filter((message) => {
      const day = dateOnly(message.date);
      return (!start || day >= start) && (!end || day <= end) &&
        searchText([message.body, message.voiceText].filter(Boolean).join(" ")).includes(searchText(keyword));
    });
    exportButton.disabled = selected.length === 0;
    element("chat-list").innerHTML = selected.length
      ? selected.map((message) => (
        '<article class="chat-line ' + message.side + '"><time>' + escapeHtml(message.date + " · " + message.speaker) +
        "</time>" + escapeHtml(message.body) + (message.voiceText ? '<small class="voice-text">' +
          escapeHtml("语音转写 · " + message.voiceText) + "</small>" : "") + "</article>"
      )).join("")
      : '<p class="muted">没有匹配的聊天记录样例。</p>';
  };
  renderMessages("", "", "");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const filters = new FormData(form);
    renderMessages(filters.get("chatStart"), filters.get("chatEnd"), filters.get("keyword"));
  });
  form.addEventListener("reset", () => renderMessages("", "", ""));
  exportButton.addEventListener("click", () => {
    downloadCsv("客户列表-会话样例", ["时间", "发送方", "消息", "语音转写"],
      selected.map((message) => [message.date, message.speaker, message.body, message.voiceText || ""]));
  });
}

function callDetailMarkup(detail) {
  if (!detail) return '<h3>录音与转写</h3><p class="note">当前样例没有录音或转写信息。</p>';
  const model = [
    ["呼入/呼出", detail.direction], ["通话方式", detail.callType], ["录音状态", detail.recordingStatus],
    ["转写状态", detail.transcriptionStatus], ["通话时长", detail.durationSeconds + " 秒"],
    ["摘要", detail.summary], ["结果", detail.result], ["标签", detail.tags], ["沟通进度", detail.progress], ["备注", detail.remark]
  ];
  const audio = detail.recordingUrl?.startsWith("data:audio/wav;base64,") ?
    '<p class="footer-note">' + escapeHtml(detail.recordingLabel) + '</p><audio controls preload="none" src="' +
      escapeHtml(detail.recordingUrl) + '"></audio>' : "";
  const transcript = (detail.transcript || []).map(({ speaker, text, offsetSeconds }) =>
    '<li><span class="muted">' + offsetSeconds + "s </span><strong>" +
    escapeHtml(speaker) + "</strong> " + escapeHtml(text) + "</li>"
  ).join("");
  return '<h3>录音与转写</h3><dl class="data-pairs">' + model.map(([label, value]) =>
    "<dt>" + label + "</dt><dd>" + escapeHtml(value || "—") + "</dd>").join("") +
    "</dl>" + audio + (transcript ? '<ul class="transcript">' + transcript + "</ul>" : "");
}

function inspectRow(button) {
  const row = table.rows.find((candidate) => String(candidate.id) === button.dataset.row);
  if (!row) return;
  if (mutationWorkbench.onRowAction(button, row, table, mutationContext())) return;
  const actionLabel = button.dataset.actionLabel || button.textContent;
  if (button.dataset.action === "chat") {
    showChat(row, actionLabel, button);
    return;
  }
  const fields = button.dataset.supplemental == null ? table.fields : table.supplementalFields[Number(button.dataset.supplemental)];
  const details = fields.map((key) => (
    "<dt>" + escapeHtml(fieldLabel(key)) + "</dt><dd>" + escapeHtml(row[key] ?? "—") + "</dd>"
  )).join("");
  const detail = button.dataset.action === "call" ? callDetailMarkup(row.callDetail) : "";
  openInspector(actionLabel, "合成数据 · " + row.id,
    '<dl class="data-pairs">' + details + "</dl>" + detail, button);
}

function downloadCsv(name, headings, rows) {
  const csvCell = (value) => {
    const raw = String(value ?? "");
    const safe = /^[=+@\-\t\r]/.test(raw) ? "'" + raw : raw;
    return '"' + safe.replace(/"/g, '""') + '"';
  };
  const lines = [headings, ...rows].map((line) => line.map(csvCell).join(","));
  const csvUrl = URL.createObjectURL(new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = csvUrl;
  link.download = name + ".csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(csvUrl), 1000);
  announce("已导出 " + rows.length + " 条样例记录。");
}

function exportRows() {
  const name = active.title + (activeTab ? "-" + activeTab.title : "") + "-合成数据";
  downloadCsv(name, table.fields.map(fieldLabel), matchingRows().map((row) => table.fields.map((key) => row[key])));
}

function setMobileMenu(isOpen) {
  element("sidebar").classList.toggle("open", isOpen);
  element("menu-toggle").setAttribute("aria-expanded", String(isOpen));
}
element("menu-toggle").addEventListener("click", () => {
  setMobileMenu(!element("sidebar").classList.contains("open"));
});
element("groups").addEventListener("click", (event) => {
  if (!event.target.closest(".menu-link")) return;
  if (navSearch.value) {
    navSearch.value = "";
    if (event.target.matches('[aria-current="page"]')) paintMenu();
  }
  setMobileMenu(false);
});
element("areas").addEventListener("click", () => { navSearch.value = ""; });
navSearch.addEventListener("input", paintMenu);
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !event.target.closest("input, select, textarea") && !inspector.open) {
    event.preventDefault();
    setMobileMenu(true);
    navSearch.focus();
  }
});
element("open-rules").addEventListener("click", (event) => showRules(event.currentTarget));
inspector.addEventListener("close", () => lastDialogTrigger?.focus());
inspector.addEventListener("click", (event) => {
  if (event.target === inspector && event.clientX < inspector.getBoundingClientRect().left) inspector.close();
});
element("body").addEventListener("submit", (event) => {
  if (event.target.id === "filters") submitFilters(event, table.filters || []);
  if (event.target.id === "advanced-filters" && table.advanced?.mode === "inline") submitFilters(event, table.advanced.fields);
});
element("body").addEventListener("reset", (event) => {
  if (event.target.id === "filters") resetFilters(event, table.filters || []);
  if (event.target.id === "advanced-filters" && table.advanced?.mode === "inline") resetFilters(event, table.advanced.fields);
});
element("body").addEventListener("change", (event) => {
  if (event.target.id !== "page-size") return;
  pagination.limit = Number(event.target.value);
  pagination.index = 1;
  renderTable();
  element("page-size").focus();
});
element("body").addEventListener("input", (event) => {
  if (event.target.id !== "scope-search") return;
  organization.query = event.target.value;
  element("scope-branches").innerHTML = renderScopeBranches();
});

element("body").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.scopeToggle !== undefined) {
    const group = button.dataset.scopeToggle;
    if (organization.expanded.has(group)) organization.expanded.delete(group);
    else organization.expanded.add(group);
    element("scope-branches").innerHTML = renderScopeBranches();
    [...element("scope-branches").querySelectorAll("[data-scope-toggle]")]
      .find((item) => item.dataset.scopeToggle === group)?.focus();
    return;
  }
  if (button.dataset.scopeDepartment !== undefined) {
    organization.department = button.dataset.scopeDepartment;
    organization.employee = button.dataset.scopeEmployee || "";
    if (organization.department) organization.expanded.add(organization.department);
    pagination.index = 1;
    if (active.source?.endsWith("/cms/home/statistics")) operationsOverview.draw();
    else renderTable();
    element("scope-branches").querySelector('[aria-pressed="true"]')?.focus();
    announce("组织范围已切换至" + (organization.employee || organization.department || "全部组织") +
      "，共 " + matchingRows().length + " 条样例。");
    return;
  }
  if (button.dataset.mutationRecord && mutationWorkbench.onRecord(button, table, mutationContext())) return;
  if (button.id === "export-list") exportRows();
  if (button.dataset.scenarioIndex !== undefined) {
    const record = table.preview?.rows[Number(button.dataset.scenarioIndex)];
    if (record) openInspector(record[0], active.title + " · 合成业务记录",
      '<p class="note">' + escapeHtml(record[1]) + '</p><p class="footer-note">可在页面规则中查看原后台已核实的字段或操作。</p>', button);
  }
  if (button.dataset.command) {
    const rawCommand = button.dataset.command;
    if (mutationWorkbench.onCommand(rawCommand, button, table, mutationContext())) return;
    const command = rawCommand.replace(/\s/g, "");
    if (command === table.advanced?.command) {
      showAdvancedSearch(button);
      return;
    }
    if (/^(高级筛选|高级搜索)$/.test(command) && element("filters")) {
      element("filters").querySelector("input,select")?.focus();
      announce("已定位当前页面的查询条件。");
      return;
    }
    if (/导出/.test(command) && !/聊天|录音|语音/.test(command) && table.fields?.length && matchingRows().length) {
      exportRows();
    } else {
      const source = table.source ? '<p><a target="_blank" rel="noopener noreferrer" href="https://crm2.yunkecn.com/">打开云客后台</a></p>' : "";
      openInspector(command, active.title + " · 已观察入口",
        '<p class="note">此处展示后台可见操作。权限条件、选中范围和处理结果待在原后台核实。</p>' + source, button);
    }
  }
  if (button.dataset.step) {
    pagination.index += Number(button.dataset.step);
    renderTable();
    const selector = '[data-step="' + button.dataset.step + '"]:enabled, #page-size';
    element("body").querySelector(selector).focus();
    announce("已切换至第 " + pagination.index + " 页。");
  }
  if (button.dataset.row) inspectRow(button);
});
operationsOverview = window.createOperationsOverview({
  escapeHtml, announce, showContent: renderScopedContent,
  scopeRatio: () => organization.department || organization.employee ? matchingRows().length / Math.max(1, table.rows.length) : 1,
});

mutationWorkbench = window.createMutationWorkbench({
  escapeHtml, fieldLabel, openInspector, announce,
  closeInspector: () => inspector.close()
});

departmentWorkbench = window.createDepartmentWorkbench({
  escapeHtml, openInspector, downloadCsv, announce,
  closeInspector: () => inspector.close()
});

window.addEventListener("hashchange", () => {
  renderPage();
  document.documentElement.scrollTop = 0;
});
renderPage();
