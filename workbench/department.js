"use strict";

window.createDepartmentWorkbench = ({ escapeHtml: html, openInspector, closeInspector, downloadCsv, announce }) => {
  const initialDepartments = [
    { id: "headquarters", parent: "", name: "运营中心" },
    { id: "east", parent: "headquarters", name: "东区事业部" },
    { id: "east-sales", parent: "east", name: "城东展厅" },
    { id: "east-inbound", parent: "east", name: "东区线索中心" },
    { id: "west", parent: "headquarters", name: "西区事业部" },
    { id: "west-sales", parent: "west", name: "城西展厅" },
    { id: "west-delivery", parent: "west", name: "西区交付组" },
    { id: "support", parent: "headquarters", name: "系统支持组" }
  ];
  const companies = ["星原汽车服务", "星原交付服务"];
  const positions = ["区域经理", "门店经理", "销售顾问", "线索专员", "交付专员", "系统管理员"];
  const roles = ["普通员工", "部门管理员", "本机示例角色"];
  const roster = [
    ["林若宁", "headquarters", "区域经理", "女", 133, ["headquarters"]],
    ["程知远", "east", "区域经理", "男", 96, ["east", "east-sales", "east-inbound"]],
    ["方星澜", "east-sales", "门店经理", "女", 84, ["east-sales"]],
    ["许安禾", "east-sales", "销售顾问", "女", 61],
    ["何云川", "east-sales", "销售顾问", "男", 42],
    ["赵映竹", "east-sales", "销售顾问", "女", 37],
    ["季鸣远", "east-inbound", "线索专员", "男", 127],
    ["顾时雨", "east-inbound", "线索专员", "女", 106],
    ["周景舒", "west", "区域经理", "女", 110, ["west", "west-sales", "west-delivery"]],
    ["陆言舟", "west-sales", "门店经理", "男", 71, ["west-sales"]],
    ["夏雨青", "west-sales", "销售顾问", "女", 56],
    ["陈知航", "west-sales", "销售顾问", "男", 39],
    ["魏嘉南", "west-delivery", "交付专员", "男", 44],
    ["姜明雅", "west-delivery", "交付专员", "女", 33],
    ["杜千禾", "support", "系统管理员", "女", 0, ["support"]],
    ["罗以恒", "support", "系统管理员", "男", 0],
    ["沈昕然", "east-sales", "销售顾问", "女", 32, [], "2026-10-28 18:15"],
    ["卫景初", "west-delivery", "交付专员", "男", 27, [], "2026-11-06 17:10"],
    ["秦书言", "east-inbound", "线索专员", "女", 48, [], "2026-11-15 18:30"]
  ];
  const initialPeople = roster.map(([name, department, position, gender, customerCount, managed = [], departed = ""], index) => ({
    id: "EMP-" + (301 + index),
    name,
    department,
    position,
    gender,
    phone: "000****" + (6301 + index),
    email: "employee" + (301 + index) + "@example.invalid",
    customerCount,
    creator: index % 4 === 0 ? "系统支持组" : "运营中心",
    creation: index % 3 === 0 ? "批量导入" : "手动创建",
    created: "2026-0" + (2 + index % 7) + "-" + String(10 + index % 16) + " 09:30",
    lastLogin: "2026-11-" + String(26 - index % 6) + " " + (index % 2 ? "09:45" : "10:28"),
    managed,
    departed
  }));
  const storageKey = "workphone-demo-departments-v1";
  const defaultState = { departments: initialDepartments, people: initialPeople, nextPerson: 320, nextDepartment: 1 };
  let store = defaultState;
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved?.departments) && Array.isArray(saved?.people)) store = saved;
  } catch {
    // 允许直接打开本地 HTML。
  }

  let container;
  let mode = "members";
  let selectedDepartment = "headquarters";
  let page = 1;
  let limit = 10;
  let filters = {};
  let selected = new Set();
  let feedback = "";
  let departmentSearch = "";
  const openNodes = new Set(["headquarters", "east", "west"]);
  const columns = {
    members: [
      ["name", "姓名"], ["department", "所属部门"], ["role", "角色"], ["gender", "性别"], ["phone", "手机号"],
      ["email", "员工邮箱"], ["position", "职位"], ["customerCount", "客户数量"], ["creator", "创建人"],
      ["creation", "创建方式"], ["created", "创建时间"], ["lastLogin", "最后登录时间"]
    ],
    managers: [
      ["name", "姓名"], ["gender", "性别"], ["phone", "手机号"], ["email", "员工邮箱"], ["position", "职位"],
      ["department", "所属部门"], ["managed", "管理部门"]
    ],
    leaves: [["name", "离职员工"], ["phone", "离职账号"], ["departed", "离职时间"], ["department", "离职部门"]]
  };
  const tabModes = { 管理员列表: "managers", 离职员工列表: "leaves" };

  function persist() {
    try { localStorage.setItem(storageKey, JSON.stringify(store)); } catch {}
  }

  function getDepartment(id) {
    return store.departments.find((department) => department.id === id);
  }

  function departmentName(id) {
    return getDepartment(id)?.name || "未分配";
  }

  function descendants(id) {
    const children = store.departments.filter((item) => item.parent === id);
    return [id, ...children.flatMap((child) => descendants(child.id))];
  }

  function belongsTo(person, departmentIds) {
    return departmentIds.includes(person.department);
  }

  function activeInDepartment(id) {
    const ids = descendants(id);
    return store.people.filter((person) => !person.departed && belongsTo(person, ids));
  }

  function value(person, key) {
    if (key === "department") return departmentName(person.department);
    if (key === "role") return person.role || (person.managed.length ? "部门管理员" : "普通员工");
    if (key === "managed") return person.managed.map(departmentName).join("、");
    return person[key] ?? "";
  }

  function enterpriseValue(person) {
    return person.enterprise || (person.department === "west-delivery" ? companies[1] : companies[0]);
  }

  function matching() {
    const ids = descendants(selectedDepartment);
    const keyword = String(filters.keyword || "").trim().toLowerCase();
    return store.people.filter((person) => {
      if (!belongsTo(person, ids)) return false;
      if (mode === "leaves" ? !person.departed : person.departed) return false;
      if (mode === "managers" && !person.managed.length) return false;
      if (keyword && ![person.name, person.phone, person.id].join(" ").toLowerCase().includes(keyword)) return false;
      if (filters.position && person.position !== filters.position) return false;
      if (filters.enterprise && enterpriseValue(person) !== filters.enterprise) return false;
      const createdDay = person.created.slice(0, 10);
      return (!filters.start || createdDay >= filters.start) && (!filters.end || createdDay <= filters.end);
    });
  }

  function renderTree(parent = "") {
    const keyword = departmentSearch.trim().toLowerCase();
    const children = store.departments.filter((item) => item.parent === parent && (!keyword ||
      descendants(item.id).some((id) => departmentName(id).toLowerCase().includes(keyword))));
    if (!children.length) return parent ? "" : '<p class="org-tree-empty">没有匹配的部门。</p>';
    return '<ul class="org-tree-list">' + children.map((item) => {
      const hasChildren = store.departments.some((candidate) => candidate.parent === item.id);
      const expanded = openNodes.has(item.id) || Boolean(keyword);
      const expandButton = hasChildren ?
        '<button class="org-expand" data-org-action="expand" data-id="' + html(item.id) + '" aria-label="' +
        html((expanded ? "收起" : "展开") + item.name) + '" aria-expanded="' + expanded + '">' + (expanded ? "▾" : "▸") + "</button>" :
        '<span class="org-expand" aria-hidden="true"></span>';
      const more = '<details class="org-more"><summary aria-label="' + html(item.name + "更多操作") + '">···</summary><div>' +
        '<button data-org-action="new-department" data-id="' + html(item.id) + '">新建</button>' +
        '<button data-org-action="edit-department" data-id="' + html(item.id) + '">编辑</button></div></details>';
      return '<li><div class="org-tree-row">' + expandButton +
        '<button class="org-node" data-org-action="department" data-id="' + html(item.id) + '" aria-pressed="' +
        (item.id === selectedDepartment) + '"><span>' + html(item.name) + "</span><span>" + activeInDepartment(item.id).length +
        "</span></button>" + more + "</div>" + (hasChildren && expanded ? renderTree(item.id) : "") + "</li>";
    }).join("") + "</ul>";
  }

  function options(items, chosen = "") {
    return items.map(([key, label]) => '<option value="' + html(key) + '"' + (key === chosen ? " selected" : "") + ">" + html(label) + "</option>").join("");
  }

  function renderFilters() {
    const memberFields = '<label class="control"><span>职位</span><select name="position"><option value="">全部职位</option>' +
      options(positions.map((name) => [name, name]), filters.position) + '</select></label>' +
      ['start', 'end'].map((key, index) => '<label class="control"><span>' +
        (index ? "结束日期" : "开始日期") + '</span><input type="date" name="' + key + '" value="' + html(filters[key]) +
        '"></label>').join("") +
      '<label class="control"><span>所属企微企业</span><select name="enterprise"><option value="">全部企业</option>' +
      options(companies.map((name) => [name, name]), filters.enterprise) + '</select></label>';
    return '<form class="filter org-filter" id="org-search"><label class="control"><span>' +
      (mode === "leaves" ? "离职员工" : "员工") +
      '</span><input name="keyword" type="search" placeholder="' + (mode === "leaves" ? "支持手机员工账号、姓名搜索" : "搜索员工") + '" value="' + html(filters.keyword) +
      '" autocomplete="off"></label>' + (mode === "members" ? memberFields : "") +
      '<div class="filter-actions"><button class="action" type="submit">' + (mode === "leaves" ? "查询" : "搜索") +
      '</button><button class="quiet" type="reset">重置</button></div></form>';
  }

  function draw() {
    const rows = matching();
    const pages = Math.max(1, Math.ceil(rows.length / limit));
    page = Math.min(page, pages);
    const offset = (page - 1) * limit;
    const visible = rows.slice(offset, offset + limit);
    const headings = columns[mode];
    const actionLabel = { members: "编辑", managers: "数据管理权限", leaves: "查看离职记录" }[mode];
    const modeLabel = { members: "成员列表", managers: "管理员列表", leaves: "离职员工列表" }[mode];
    const toolbar = mode === "members" ?
      '<div class="org-actions"><button class="outline" data-org-action="sync">同步企微组织架构</button><button class="outline" data-org-action="assign">设置管理员</button>' +
      '<button class="outline" data-org-action="import">导入员工</button><button class="outline" data-org-action="export">导出员工</button>' +
      '<button class="outline" data-org-action="application">用户申请</button><button class="action" data-org-action="create">新建员工</button></div>' : "";
    const anySelected = visible.length && visible.every((person) => selected.has(person.id));
    const selectAll = '<th scope="col"><input type="checkbox" data-org-select-all aria-label="选择当前页员工"' +
      (anySelected ? " checked" : "") + (visible.length ? "" : " disabled") + '></th>';
    const body = visible.map((person) => {
      const check = '<td><input type="checkbox" data-org-select="' + html(person.id) + '" aria-label="选择' + html(person.name) + '"' +
        (selected.has(person.id) ? " checked" : "") + '></td>';
      const cells = headings.map(([key]) => {
        const display = value(person, key);
        return '<td title="' + html(display) + '">' + html(display === "" ? "—" : display) +
          (key === "name" ? '<small class="org-work-id">' + html(person.id) + "</small>" : "") + "</td>";
      }).join("");
      return "<tr>" + (mode === "members" ? check : "") + cells +
        '<td><button type="button" class="row-action" data-org-action="record" data-id="' + html(person.id) +
        '">' + actionLabel + "</button>" + (mode === "members" ?
          '<button type="button" class="row-action departure-action" data-org-action="leave" data-id="' +
          html(person.id) + '">离职处理</button>' : "") + "</td></tr>";
    }).join("");
    const emptyRow = '<tr class="empty-row"><td colspan="' + (headings.length + (mode === "members" ? 2 : 1)) +
      '">当前部门和筛选条件下没有' + modeLabel.replace("列表", "") + '记录。<button class="row-action" data-org-action="clear">清除筛选</button></td></tr>';
    const selectionLabel = selected.size ? " · 已选 " + selected.size + " 人" : "";
    container.innerHTML = '<section class="org-layout"><aside class="org-panel" aria-label="部门列表">' +
      '<header class="org-panel-header"><h2>组织架构</h2></header>' +
      '<div class="org-search"><input type="search" id="department-search" placeholder="请输入搜索关键字" aria-label="搜索部门" value="' +
      html(departmentSearch) + '"></div><div id="department-tree">' + renderTree() + "</div></aside>" +
      '<div class="org-main"><div class="org-context"><div><h2>' + html(departmentName(selectedDepartment)) +
      "</h2><span>" + activeInDepartment(selectedDepartment).length + " 名在职成员 · 含下级部门</span></div>" + toolbar +
      "</div>" + (feedback ? '<p class="org-feedback" role="status">' + html(feedback) + "</p>" : "") +
      renderFilters() + '<section class="table-panel"><div class="table-caption"><h2>' + modeLabel +
      "<span>共 " + rows.length + " 条" + selectionLabel + '</span></h2></div><div class="table-wrap org-table" tabindex="0">' +
      "<table><thead><tr>" + (mode === "members" ? selectAll : "") +
      headings.map(([, label]) => '<th scope="col">' + label + "</th>").join("") + '<th scope="col">操作</th></tr></thead><tbody>' +
      (body || emptyRow) + '</tbody></table></div><div class="pagination"><span>第 ' + page + " 页 / 共 " + pages +
      ' 页</span><div><button class="page-step" data-org-action="prev"' + (page === 1 ? " disabled" : "") + '>上一页</button>' +
      '<button class="page-step" data-org-action="next"' + (page === pages ? " disabled" : "") + '>下一页</button>' +
      '<label class="page-step">每页 <select id="org-page-size" aria-label="每页条数">' +
      options([5, 10, 20].map((size) => [String(size), String(size)]), String(limit)) + "</select></label></div></div></section></div></section>";
    container.oninput = (event) => {
      if (event.target.id !== "department-search") return;
      departmentSearch = event.target.value;
      container.querySelector("#department-tree").innerHTML = renderTree();
    };
    container.onchange = change;
    container.onclick = click;
    container.onsubmit = search;
    container.onreset = reset;
  }

  function reset(event) {
    if (event.target.id !== "org-search") return;
    event.preventDefault();
    filters = {};
    page = 1;
    draw();
    container.querySelector('[type="reset"]').focus();
  }

  function search(event) {
    if (event.target.id !== "org-search") return;
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.target));
    if (values.start && values.end && values.start > values.end) {
      errorField(event.target.elements.end, "结束日期须等于或晚于开始日期。");
      return;
    }
    filters = values;
    page = 1;
    draw();
    container.querySelector('[type="submit"]').focus();
    announce("查询完成，共 " + matching().length + " 条记录。");
  }

  function change(event) {
    const input = event.target;
    if (input.id === "org-page-size") {
      limit = Number(input.value);
      page = 1;
    } else if (input.hasAttribute("data-org-select-all")) {
      matching().slice((page - 1) * limit, page * limit).forEach((person) => setSelected(person.id, input.checked));
    } else if (input.dataset.orgSelect) {
      setSelected(input.dataset.orgSelect, input.checked);
    } else {
      return;
    }
    draw();
    if (input.id) container.querySelector("#" + input.id)?.focus();
  }

  function setSelected(id, checked) {
    if (checked) selected.add(id);
    else selected.delete(id);
  }

  function click(event) {
    const button = event.target.closest("[data-org-action]");
    if (!button) return;
    const { orgAction: command, id } = button.dataset;
    const employee = store.people.find((person) => person.id === id);
    if (command === "expand") {
      if (openNodes.has(id)) openNodes.delete(id);
      else openNodes.add(id);
    } else if (command === "department") {
      selectedDepartment = id;
      selected.clear();
      page = 1;
      feedback = "";
    } else if (command === "prev" || command === "next") {
      page += command === "prev" ? -1 : 1;
    } else if (command === "clear") {
      filters = {};
    } else {
      return trigger(command, button, employee);
    }
    draw();
  }

  function trigger(command, button, employee) {
    if (command === "application") application(button);
    if (command === "sync") syncEnterprise(button);
    if (command === "leave") leaveEmployee(button, employee);
    if (command === "record") {
      if (mode === "managers") manageAccess(button, employee);
      else if (mode === "leaves") showDeparted(button, employee);
      else openEmployee(button, employee);
    }
    if (command === "create") openEmployee(button);
    if (command === "assign") manageAccess(button);
    if (command === "import") importPeople(button);
    if (command === "export") exportPeople();
    if (command === "new-department" || command === "edit-department") {
      const departmentId = button.dataset.id || selectedDepartment;
      editDepartment(button, command === "edit-department" ? getDepartment(departmentId) : null, departmentId);
    }
  }

  function field(label, name, content, type = "text", required = false, attributes = "") {
    return '<label class="control"><span>' + label + '</span><input type="' + type + '" name="' + name + '" value="' +
      html(content) + '"' + (required ? " required" : "") + attributes + "></label>";
  }

  function selectField(label, name, choices, value, first = "", required = true) {
    return '<label class="control"><span>' + label + '</span><select name="' + name + '"' + (required ? " required" : "") + ">" + first +
      options(choices, value) + "</select></label>";
  }

  function dialogForm(title, trigger, markup, submitLabel = "保存") {
    openInspector(title, "部门管理 · 本地样例", '<form id="org-editor" class="org-editor">' + markup +
      '<div class="org-editor-actions"><button type="button" class="quiet" data-close-org>取消</button>' +
      '<button type="submit" class="action">' + html(submitLabel) + '</button></div></form>', trigger);
    const form = document.getElementById("org-editor");
    form.querySelector("[data-close-org]").addEventListener("click", closeInspector);
    return form;
  }

  function errorField(input, text) {
    input.setCustomValidity(text);
    input.reportValidity();
    input.setCustomValidity("");
  }

  function saved(text) {
    persist();
    closeInspector();
    feedback = text;
    page = 1;
    draw();
    announce(text);
  }

  function getDeptChoices() {
    return store.departments.map(({ id, name }) => [id, name]);
  }

  function openEmployee(trigger, employee = {}) {
    const departments = getDeptChoices();
    const isEdit = Boolean(employee.id);
    const prompt = '<option value="">请选择</option>';
    const currentRole = isEdit ? value(employee, "role") : "";
    const roleOptions = [...new Set([...roles, ...(currentRole ? [currentRole] : [])])].map((name) => [name, name]);
    const sms = '<fieldset class="mutation-radio"><legend>短信通知</legend><div class="org-radio-options">' +
      '<label><input type="radio" name="smsNotice" value="发送短信通知" checked> 发送短信通知</label>' +
      '<label><input type="radio" name="smsNotice" value="不发送短信通知"> 不发送短信通知</label></div>' +
      '<small>仅演示保存通知选项。</small></fieldset>';
    const form = dialogForm(isEdit ? "编辑员工" : "新建员工", trigger,
      field("员工姓名", "name", employee.name, "text", true, ' placeholder="请输入员工姓名"') +
      field("手机号码", "phone", employee.phone, "tel", true, ' maxlength="11" placeholder="请输入手机号码"') +
      field("员工邮箱", "email", employee.email, "email", false, ' placeholder="请输入员工邮箱"') +
      selectField("性别", "gender", [["女", "女"], ["男", "男"]], employee.gender, prompt, false) +
      selectField("职位", "position", positions.map((name) => [name, name]), employee.position, prompt, false) +
      (isEdit ? "" : selectField("所属部门", "department", departments, selectedDepartment)) +
      selectField("角色", "role", roleOptions, currentRole, prompt) +
      (isEdit ? "" : sms), "确定");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      const name = data.name.trim();
      const phone = data.phone.trim();
      if (!name || !phone) return errorField(form.elements[!name ? "name" : "phone"], "请填写必填字段。");
      if (phone !== employee.phone && !/^1\d{10}$/.test(phone)) {
        return errorField(form.elements.phone, "请输入 11 位手机号码。");
      }
      if (store.people.some((person) => person.phone === phone && person.id !== employee.id)) {
        return errorField(form.elements.phone, "该手机号已被使用。");
      }
      if (employee.id) {
        store = { ...store, people: store.people.map((person) => person.id === employee.id ?
          { ...person, ...data, name, phone } : person) };
      } else {
        store = { ...store, nextPerson: store.nextPerson + 1, people: [{
          id: "EMP-" + store.nextPerson, ...data, name, phone, customerCount: 0, creator: "本地演示账号",
          creation: "手动创建", created: timestamp(), lastLogin: "", managed: [], departed: ""
        }, ...store.people] };
      }
      selectedDepartment = data.department || employee.department || selectedDepartment;
      filters = {};
      const parent = getDepartment(selectedDepartment)?.parent;
      if (parent) openNodes.add(parent);
      saved((employee.id ? "已保存员工 " : "已新建员工 ") + name);
    });
  }

  function editDepartment(trigger, department, parentId) {
    const exists = Boolean(department);
    const form = dialogForm(exists ? "编辑部门" : "新建部门", trigger,
      field("部门名称", "name", department?.name, "text", true));
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const parent = department?.parent ?? parentId;
      if (!name || store.departments.some((item) => item.parent === parent && item.name === name && item.id !== department?.id)) {
        return errorField(form.elements.name, "请输入当前上级部门下唯一的部门名称。");
      }
      const id = department?.id || "local-department-" + store.nextDepartment;
      const record = { id, parent, name };
      store = exists ? { ...store, departments: store.departments.map((item) => item.id === id ? record : item) } :
        { ...store, nextDepartment: store.nextDepartment + 1, departments: [...store.departments, record] };
      openNodes.add(parent);
      selectedDepartment = id;
      filters = {};
      saved((exists ? "已保存部门 " : "已新建部门 ") + name);
    });
  }

  function manageAccess(trigger, employee) {
    const preselected = store.people.filter((person) => selected.has(person.id) && !person.departed);
    const candidates = activeInDepartment(selectedDepartment);
    const picked = employee ? [employee] : preselected;
    const people = employee ? '<p>员工 ' + html(employee.name) + "</p>" :
      selectField("指定员工", "person", candidates.map(({ id, name }) => [id, name]),
        picked[0]?.id, '<option value="">请选择员工</option>');
    const checklist = '<fieldset class="org-checklist"><legend>可管理部门</legend>' +
      getDeptChoices().map(([id, name]) => '<label><input type="checkbox" name="managed" value="' + html(id) + '"' +
        (picked[0]?.managed.includes(id) || (!picked[0] && id === selectedDepartment) ? " checked" : "") +
        ">" + html(name) + "</label>").join("") + "</fieldset>";
    const form = dialogForm(employee ? "数据管理权限" : "设置管理员", trigger, people + checklist);
    if (!employee) {
      form.elements.person.addEventListener("change", () => {
        const person = store.people.find((item) => item.id === form.elements.person.value);
        form.querySelectorAll('[name="managed"]').forEach((checkbox) => {
          checkbox.checked = person?.managed.length ? person.managed.includes(checkbox.value) : checkbox.value === selectedDepartment;
        });
      });
    }
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const personId = employee?.id || data.get("person");
      const managed = data.getAll("managed");
      const current = store.people.find((person) => person.id === personId);
      if (!current) return;
      store = { ...store, people: store.people.map((person) => person.id === personId ? { ...person, managed } : person) };
      selected.clear();
      saved("已更新 " + current.name + " 的管理权限");
    });
  }

  function showDeparted(trigger, employee) {
    openInspector("查看离职记录", "部门管理 · 本地样例",
      '<dl class="data-pairs">' + columns.leaves.map(([key, label]) => "<dt>" + label + "</dt><dd>" +
        html(value(employee, key)) + "</dd>").join("") + "</dl>", trigger);
  }

  function leaveEmployee(trigger, employee) {
    const form = dialogForm("离职处理", trigger,
      "<p>" + html(employee.name) + " 将移入离职员工列表，其原所属部门及账号保留以便查询。</p>" +
      field("离职日期", "departure", timestamp().slice(0, 10), "date", true));
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const date = form.elements.departure.value;
      if (!date) return;
      store = { ...store, people: store.people.map((person) => person.id === employee.id ?
        { ...person, departed: date + " 18:00", managed: [] } : person) };
      selected.delete(employee.id);
      saved("已处理 " + employee.name + " 的离职记录");
    });
  }

  function exportPeople() {
    const rows = matching().filter((person) => !selected.size || selected.has(person.id));
    downloadCsv("部门管理-" + departmentName(selectedDepartment) + "-合成员工", columns[mode].map(([, label]) => label),
      rows.map((person) => columns[mode].map(([key]) => value(person, key))));
  }

  function timestamp() {
    return new Date().toLocaleString("sv-SE").slice(0, 16);
  }

  function parseCsv(source) {
    return source.replace(/^\uFEFF/, "").trim().split(/\r?\n/).map((line) => {
      const cells = [];
      let content = "";
      let quoted = false;
      for (let index = 0; index < line.length; index += 1) {
        const char = line[index];
        if (char === '"' && quoted && line[index + 1] === '"') {
          content += char;
          index += 1;
        } else if (char === '"') {
          quoted = !quoted;
        } else if (char === "," && !quoted) {
          cells.push(content.trim());
          content = "";
        } else {
          content += char;
        }
      }
      if (quoted) throw new Error("CSV 引号不闭合，请使用导入模板。");
      cells.push(content.trim());
      return cells;
    });
  }

  function importPeople(trigger) {
    const headers = ["姓名", "所属部门", "手机号", "员工邮箱", "职位"];
    const form = dialogForm("导入员工", trigger,
      '<p>CSV 首行需包含姓名、所属部门、手机号、员工邮箱、职位。</p>' +
      '<p><button class="outline" type="button" id="org-template">下载样例模板</button></p>' +
      '<label class="control">选择 CSV <input name="file" type="file" accept=".csv,text/csv" required></label>' +
      '<p class="org-error" role="status"></p>');
    form.querySelector("#org-template").addEventListener("click", () => downloadCsv("员工导入样例", headers,
      [["叶安澄", departmentName(selectedDepartment), "000****9916", "employee9916@example.invalid", "销售顾问"]]));
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const file = form.elements.file.files[0];
      if (!file) return;
      try {
        if (file.size > 1024 * 1024) throw new Error("文件超过 1 MB，请拆分后导入。");
        const [header, ...data] = parseCsv(await file.text());
        if (!data.length || !headers.every((item) => header.includes(item))) throw new Error("请检查模板字段及记录。");
        const phones = new Set(store.people.map((person) => person.phone));
        const values = data.map((row, index) => {
          const [name, dept, phone, email, position] = headers.map((label) => row[header.indexOf(label)]);
          const department = store.departments.find((item) => item.name === dept);
          if (!name || !department || !phone || !positions.includes(position) || phones.has(phone)) {
            throw new Error("第 " + (index + 2) + " 行有必填项缺失、未知部门/职位或手机号重复。");
          }
          phones.add(phone);
          return {
            id: "EMP-" + (store.nextPerson + index), name, department: department.id, phone, email, position,
            gender: "未设置", customerCount: 0, creator: "本地演示账号", creation: "批量导入",
            created: timestamp(), lastLogin: "", managed: [], departed: ""
          };
        });
        store = { ...store, nextPerson: store.nextPerson + values.length, people: [...store.people, ...values] };
        filters = {};
        selected.clear();
        saved("已导入 " + values.length + " 名员工");
      } catch (error) {
        form.querySelector(".org-error").textContent = error.message;
      }
    });
  }

  function syncEnterprise(trigger) {
    const form = dialogForm("同步企微组织架构", trigger,
      '<p>待同步的合成部门为「城北服务组」，归属东区事业部。</p>');
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!getDepartment("east-service")) {
        store = { ...store, departments: [...store.departments, { id: "east-service", parent: "east", name: "城北服务组" }] };
      }
      openNodes.add("east");
      saved("已同步合成部门 城北服务组");
    });
  }

  function application(trigger) {
    const applied = store.applicantStatus || "";
    const form = dialogForm("用户申请", trigger,
      '<dl class="data-pairs"><dt>申请人员</dt><dd>韩沐晨</dd><dt>申请部门</dt><dd>城东展厅</dd><dt>申请职位</dt>' +
      '<dd>销售顾问</dd><dt>申请状态</dt><dd>' + html(applied || "待处理") + "</dd></dl>" +
      (!applied ? '<label class="control">处理结果<select name="result"><option>同意</option><option>驳回</option></select></label>' : ""));
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (applied) return closeInspector();
      const result = form.elements.result.value;
      store = { ...store, applicantStatus: result };
      if (result === "同意") {
        store = { ...store, nextPerson: store.nextPerson + 1, people: [...store.people, {
          id: "EMP-" + store.nextPerson, name: "韩沐晨", department: "east-sales", position: "销售顾问", gender: "未设置",
          phone: "000****9920", email: "applicant9920@example.invalid", customerCount: 0, creator: "本地演示账号",
          creation: "申请加入", created: timestamp(), lastLogin: "", managed: [], departed: ""
        }] };
      }
      saved("用户申请已" + result);
    });
  }

  function render(root, tabTitle) {
    container = root;
    mode = tabModes[tabTitle] || "members";
    filters = {};
    page = 1;
    selected.clear();
    feedback = "";
    draw();
  }

  return { render };
};
