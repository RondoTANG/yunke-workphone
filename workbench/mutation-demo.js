"use strict";

window.createMutationWorkbench = ({ escapeHtml: html, fieldLabel, openInspector, closeInspector, announce }) => {
  const storageKey = "workphone-demo-changes-v1";
  const createVerb = /^(?:复用并创建|立即创建|新增|新建|新加|创建|添加|录入|写入)/;
  const editVerb = /^(?:编辑|修改|更改|更新|变更|调整)|编辑删除/;
  const ignored = /^(?:新增好友量|新增好友数|新增客户数|新增好友统计|创建时间|新建时间|添加时间)$/;
  const configVerb = /^(?:去配置|编辑配置|编辑定义|设置目标|配置(?:端点|规则|策略)|设置(?:免划入|默认|数据管理权限))|^数据管理权限$/;
  const smsRoute = "/cms/settings/sensitiveWords";
  const smsFields = [
    { key: "category", label: "敏感词分类", type: "text", required: true, placeholder: "请输入敏感词分类" },
    { key: "terms", label: "敏感词列表", type: "tags", required: true, placeholder: "输入敏感词", help: "输入敏感词后按回车继续添加。" }
  ];
  const smsSchema = { fields: smsFields, uniqueField: "category", submitLabel: "确定", source: "已核对原后台的分类和多词录入字段。保存更新本地样例。" };
  const smsExamples = [
    ["不实承诺", "包过审批、百分百中奖、保证最低价"],
    ["收款风险", "私人收款码、转入个人账户"],
    ["隐私索取", "银行验证码、账户密码"],
    ["诱导推广", "转发领现金、拉群返现"],
    ["不当表达", "辱骂、侮辱性称谓"]
  ];
  let local = {};
  try {
    local = JSON.parse(localStorage.getItem(storageKey)) || {};
  } catch {
    // 存储不可用时，表单在当前页面内继续运行。
  }

  const clean = (label) => String(label ?? "").replace(/[＋+→\s]/g, "");
  function routeFor(page) {
    try {
      const path = new URL(page.source, location.href).pathname;
      if (window.workbenchMutationSchemas?.[path] || observations.some((entry) => entry.path === path)) return path;
      return path.replace(/\/\d+$/, "");
    }
    catch { return page.id; }
  }

  const observations = window.workbenchObservations.sections.flatMap((section) => section.pages);
  const observedFor = (page) => observations.find((entry) => entry.path === routeFor(page));
  const pageKey = ({ page, tab }) => page.id + (tab ? "/" + tab.id : "");
  const savedFor = (ctx) => Array.isArray(local[pageKey(ctx)]) ? local[pageKey(ctx)] : [];

  function persist(ctx, records) {
    local = { ...local, [pageKey(ctx)]: records };
    try { localStorage.setItem(storageKey, JSON.stringify(local)); } catch { /* 当前页面仍可编辑。 */ }
  }

  function registryFor(ctx) {
    const route = routeFor(ctx.page);
    if (route === smsRoute) return {
      新增短信敏感词: { ...smsSchema, mode: "create", evidence: "ui" },
      编辑: { ...smsSchema, mode: "edit", source: "按列表现有分类和关键词预填，保存后更新本地样例。" }
    };
    return window.workbenchMutationSchemas?.[route] || {};
  }

  function predefined(label, ctx) {
    const commands = registryFor(ctx);
    const exact = commands[label] || Object.entries(commands).find(([key]) => clean(key) === clean(label))?.[1] ||
      Object.values(commands).find((schema) => clean(schema.title) === clean(label));
    if (exact?.byTab) return exact.byTab[ctx.tab?.title] || exact;
    return exact;
  }

  function actionMode(label, ctx) {
    const defined = predefined(label, ctx);
    if (defined) return defined.mode;
    const action = clean(label);
    if (ignored.test(action)) return "";
    if (configVerb.test(action)) return "settings";
    if (createVerb.test(action)) return "create";
    return editVerb.test(action) ? "edit" : "";
  }

  function inferField(label, index) {
    const name = clean(label);
    let type = "text";
    if (/内容|说明|描述|备注|敏感词列表|话术/.test(name)) type = "textarea";
    else if (/手机号|联系电话/.test(name)) type = "tel";
    else if (/日期/.test(name)) type = "date";
    else if (/时长|数量|金额|次数|阈值|目标值/.test(name)) type = "number";
    return { key: "field-" + index, label, listKey: label, type, required: index === 0, ...(type === "number" && { min: 0 }) };
  }

  function fallbackFields(label, table, mode) {
    const columns = (table.fields || []).map(fieldLabel).filter((name) => (
      name && !/^(?:序号|排名|操作|创建人|创建时间|更新时间|统计日期|数据更新时间|最近登录时间|最后一次登录|页数|照片)$/.test(name)
    ));
    if (columns.length) return columns.slice(0, 7).map(inferField);
    if (mode === "settings") return [inferField("设置值", 0), inferField("说明", 1)];
    const action = clean(label).replace(createVerb, "").replace(editVerb, "");
    const primary = /词|关键词/.test(action) ? "关键词" : /任务/.test(action) ? "任务名称" :
      /标签/.test(action) ? "标签名称" : /模板/.test(action) ? "模板名称" : /通知|消息/.test(action) ? "通知内容" : "名称";
    return [inferField(primary, 0), inferField("说明", 1)];
  }

  function specFor(label, table, ctx, row) {
    const mode = actionMode(label, ctx);
    if (!mode) return null;
    const definition = predefined(label, ctx);
    const scope = definition?.scope || ((!table.fields?.length || (mode === "settings" && !row)) ? "separate" : "rows");
    return {
      title: label,
      actionKey: label,
      mode,
      scope,
      evidence: "demo",
      source: "表单使用页面字段和本地样例规则。",
      fields: fallbackFields(label, table, mode),
      ...definition
    };
  }

  function keyFor(field, table) {
    return (table.fields || []).find((key) => key === field.listKey || fieldLabel(key) === (field.listKey || field.label));
  }

  function readSource(row, fields, table, values) {
    return Object.fromEntries(fields.map((field) => {
      const key = keyFor(field, table);
      const value = values?.[field.key] ?? row?.[key] ?? field.default ?? "";
      return [field.key, value];
    }));
  }

  const splitTags = (value) => [...new Set(String(value || "").split(/[\n,，、；;]+/).map((part) => part.trim()).filter(Boolean))];

  function chips(tags) {
    return tags.map((tag) => '<button class="mutation-tag" type="button" data-remove-tag="' + html(tag) +
      '" aria-label="移除 ' + html(tag) + '">' + html(tag) + ' <span aria-hidden="true">×</span></button>').join("");
  }

  function setTags(control, tags) {
    control.querySelector('input[type="hidden"]').value = tags.join("、");
    control.querySelector("[data-tags-list]").innerHTML = chips(tags);
  }

  function addTags(control) {
    const input = control.querySelector("[data-tags-input]");
    const stored = control.querySelector('input[type="hidden"]');
    setTags(control, [...new Set([...splitTags(stored.value), ...splitTags(input.value)])]);
    input.value = "";
  }

  function control(field, raw) {
    const id = "mutation-" + field.key;
    let value = raw ?? "";
    if (field.type === "date") value = String(value).slice(0, 10);
    if (field.type === "datetime-local") value = String(value).slice(0, 16).replace(" ", "T");
    if (field.type === "number" && value !== "" && !Number.isFinite(Number(value))) value = Number.parseFloat(String(value).replace(/,/g, ""));
    if (typeof value === "number" && Number.isNaN(value)) value = "";
    const required = field.required ? " required" : "";
    const readOnly = field.readOnly ? " readonly" : "";
    const name = ' id="' + html(id) + '" name="' + html(field.key) + '"';
    const placeholder = field.placeholder ? ' placeholder="' + html(field.placeholder) + '"' : "";
    const bounds = ["min", "max", "maxLength"].filter((key) => field[key] !== undefined)
      .map((key) => " " + key.toLowerCase() + '="' + html(field[key]) + '"').join("");
    let pattern = field.pattern;
    if (pattern && /[*•]/.test(String(value))) {
      const unchanged = String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      pattern = "(?:" + pattern + "|" + unchanged + ")";
    }
    const attributes = bounds + (pattern ? ' pattern="' + html(pattern) + '"' : "") +
      (field.type === "number" ? ' step="' + html(field.step ?? "any") + '"' : "");
    let input;
    if (field.type === "radio") {
      const options = (field.options || []).map((option) => typeof option === "object" ? option : { value: option, label: option });
      return '<fieldset class="mutation-field mutation-radio"><legend>' + html(field.label) +
        (field.required ? '<b aria-hidden="true">*</b>' : "") + '</legend><div class="mutation-radio-options">' +
        options.map((option, index) => (
          '<label><input type="radio" id="' + html(index ? id + "-" + index : id) + '" name="' + html(field.key) +
          '" value="' + html(option.value) + '"' + required + (String(option.value) === String(value) ? " checked" : "") +
          '> <span>' + html(option.label) + '</span></label>'
        )).join("") + '</div>' + (field.help ? '<small>' + html(field.help) + '</small>' : "") + '</fieldset>';
    }
    if (field.type === "checklist") {
      const selected = splitTags(value);
      return '<fieldset class="mutation-field mutation-radio"><legend>' + html(field.label) +
        (field.required ? '<b aria-hidden="true">*</b>' : "") + '</legend><div class="mutation-radio-options">' +
        (field.options || []).map((option, index) => (
          '<label><input type="checkbox" id="' + html(index ? id + "-" + index : id) + '" name="' + html(field.key) +
          '" value="' + html(option.value) + '"' + (selected.includes(String(option.value)) ? " checked" : "") +
          '> <span>' + html(option.label) + '</span></label>'
        )).join("") + '</div></fieldset>';
    }
    if (field.type === "tags") {
      const tags = splitTags(value);
      input = '<div class="mutation-tag-control" data-tag-control><div data-tags-list>' + chips(tags) +
        '</div><input type="hidden" name="' + html(field.key) + '" value="' + html(tags.join("、")) +
        '"><input type="text" id="' + html(id) + '" data-tags-input autocapitalize="off"' + placeholder + '></div>';
    } else if (field.type === "textarea") {
      input = "<textarea" + name + required + readOnly + placeholder + attributes + ' rows="3">' + html(value) + "</textarea>";
    } else if (field.type === "file") {
      input = '<input type="file"' + name + (field.required && !value ? required : "") +
        (field.accept ? ' accept="' + html(field.accept) + '"' : "") + ">" +
        (value ? "<small>已保存文件名：" + html(value) + "</small>" : "") + "<small>本机只保存文件名。</small>";
    } else if (field.type === "select" || field.type === "multiselect") {
      const isMulti = field.type === "multiselect";
      const selected = isMulti ? splitTags(value) : [String(value)];
      const options = (field.options || []).map((option) => typeof option === "object" ? option : { value: option, label: option });
      for (const choice of selected) {
        if (choice && !options.some((option) => String(option.value) === choice)) options.unshift({ value: choice, label: choice });
      }
      input = "<select" + name + required + (isMulti ? ' multiple size="4">' : '><option value="">请选择</option>') + options.map((choice) => {
        return '<option value="' + html(choice.value) + '"' + (selected.includes(String(choice.value)) ? " selected" : "") + ">" + html(choice.label) + "</option>";
      }).join("") + "</select>";
    } else if (field.type === "checkbox") {
      input = '<input type="checkbox"' + name + (value === true || value === "true" || value === "on" ? " checked" : "") + required + ">";
    } else {
      input = '<input type="' + html(field.type || "text") + '"' + name + ' value="' + html(value) + '"' + required + readOnly + placeholder + attributes + ">";
    }
    return '<label class="mutation-field" for="' + html(id) + '"><span>' + html(field.label) +
      (field.required ? '<b aria-hidden="true">*</b>' : "") + "</span>" + input +
      (field.help ? "<small>" + html(field.help) + "</small>" : "") + "</label>";
  }

  const renderFields = (fields, values) => fields.map((field) => (
    '<div class="mutation-field-slot" data-mutation-field="' + html(field.key) + '">' + control(field, values[field.key]) + '</div>'
  )).join("");

  function valuesFrom(form, fields, startingValues) {
    const entries = new FormData(form);
    return Object.fromEntries(fields.map((field) => {
      if (field.type === "checkbox") return [field.key, entries.has(field.key)];
      if (field.type === "multiselect" || field.type === "checklist") return [field.key, entries.getAll(field.key).join("、")];
      if (field.type === "file") return [field.key, entries.get(field.key)?.name || startingValues[field.key] || ""];
      const value = String(entries.get(field.key) ?? "").trim();
      return [field.key, field.type === "tags" ? splitTags(value).join("、") : value];
    }));
  }

  function channelKey() {
    return "local-" + (globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2));
  }

  function separateMarkup(records) {
    if (!records.length) return "";
    return '<section class="mutation-records" aria-label="本地保存记录"><h2>本地保存记录</h2><ul>' + records.map((record) => (
      '<li><div><strong>' + html(record.title) + '</strong><span>' + html(record.summary) + '</span></div>' +
      '<button class="outline" type="button" data-mutation-record="' + html(record.id) + '">编辑</button></li>'
    )).join("") + "</ul></section>";
  }

  function show(spec, table, ctx, trigger, row, record) {
    const records = savedFor(ctx);
    const byId = (id) => (table.rows || []).find((item) => String(item.id) === String(id));
    let chosen = row;
    const choosesRow = spec.scope === "rows" && spec.mode === "edit" && !row && table.rows?.length;
    if (choosesRow) chosen = table.rows[0];
    const configId = "setting-" + clean(spec.title);
    const rowRecord = (current) => current && records.find((entry) => entry.scope === "rows" && entry.id === String(current.id));
    let prior = record || (spec.mode === "settings" ? records.find((entry) => entry.id === configId) :
      spec.mode === "edit" ? rowRecord(chosen) : null);
    let startingValues = readSource(chosen, spec.fields, table, prior?.values);
    const identity = spec.evidence === "ui" ? "已核对原表单 · 本地演示" : "本地演示表单";
    const options = choosesRow ? '<label class="mutation-field"><span>选择记录</span><select id="mutation-row-choice">' +
      table.rows.map((item) => '<option value="' + html(item.id) + '">' + html(item[table.fields?.[0]] || item.id) + "</option>").join("") +
      "</select></label>" : "";
    openInspector(spec.title, (ctx.tab?.title || ctx.page.title) + " · " + identity,
      '<form id="mutation-editor" class="mutation-form">' +
      (spec.source ? '<p class="mutation-hint">' + html(spec.source) + "</p>" : "") + options +
      '<div class="mutation-fields">' + renderFields(spec.fields, startingValues) + '</div>' +
      '<p class="mutation-error" role="alert" hidden></p><div class="mutation-actions"><button class="quiet" type="button" data-mutation-cancel>取消</button><button class="action" type="submit">' +
      html(spec.submitLabel || "保存") + "</button></div></form>", trigger);
    const form = document.getElementById("mutation-editor");
    function updateConditions() {
      const values = valuesFrom(form, spec.fields, startingValues);
      for (const field of spec.fields) {
        if (!field.showWhen) continue;
        const group = [...form.querySelectorAll("[data-mutation-field]")].find((item) => item.dataset.mutationField === field.key);
        if (!group) continue;
        const visible = values[field.showWhen.key] === field.showWhen.equals;
        group.hidden = !visible;
        group.querySelectorAll("input, select, textarea").forEach((control) => { control.disabled = !visible; });
      }
    }
    form.querySelector("[data-mutation-cancel]").addEventListener("click", closeInspector);
    form.addEventListener("change", updateConditions);
    updateConditions();
    form.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" || event.isComposing || !event.target.matches("[data-tags-input]")) return;
      event.preventDefault();
      addTags(event.target.closest("[data-tag-control]"));
    });
    form.addEventListener("click", (event) => {
      const button = event.target.closest("[data-remove-tag]");
      if (!button) return;
      const control = button.closest("[data-tag-control]");
      const tags = splitTags(control.querySelector('input[type="hidden"]').value);
      setTags(control, tags.filter((tag) => tag !== button.dataset.removeTag));
      control.querySelector("[data-tags-input]").focus();
    });
    form.querySelector("#mutation-row-choice")?.addEventListener("change", (event) => {
      chosen = byId(event.target.value);
      prior = rowRecord(chosen);
      startingValues = readSource(chosen, spec.fields, table, prior?.values);
      form.querySelector(".mutation-fields").innerHTML = renderFields(spec.fields, startingValues);
      updateConditions();
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      form.querySelectorAll("[data-tag-control]").forEach(addTags);
      const values = valuesFrom(form, spec.fields, startingValues);
      const rejection = spec.fields.find((field) => field.required && !values[field.key] &&
        (!field.showWhen || values[field.showWhen.key] === field.showWhen.equals));
      const invalidVariable = spec.fields.find((field) => field.allowedVariables?.length &&
        [...String(values[field.key] || "").matchAll(/\{([^{}]+)\}/g)].some(([, name]) => !field.allowedVariables.includes(name)));
      const scope = spec.scope === "rows" && (!choosesRow || chosen) && (spec.mode !== "edit" || chosen) ? "rows" : "separate";
      const cols = Object.fromEntries(spec.fields.flatMap((field) => {
        const key = field && keyFor(field, table);
        return key ? [[key, values[field.key]]] : [];
      }));
      const duplicate = spec.uniqueField && (table.rows || []).some((item) => {
        const field = spec.fields.find((field) => field.key === spec.uniqueField);
        const key = keyFor(field, table);
        return item.id !== chosen?.id && key && clean(item[key]).toLocaleLowerCase() === clean(values[field.key]).toLocaleLowerCase();
      });
      if (rejection || invalidVariable || duplicate) {
        const error = form.querySelector(".mutation-error");
        error.textContent = rejection ? "请填写" + rejection.label + "。" : invalidVariable ?
          invalidVariable.label + "包含未支持的变量。" : "已存在同名记录，请更换名称。";
        error.hidden = false;
        document.getElementById("mutation-" + (rejection?.key || invalidVariable?.key || spec.uniqueField))?.focus();
        return;
      }
      const id = prior?.id || (scope === "rows" && chosen ? String(chosen.id) : (spec.mode === "settings" ? configId : channelKey()));
      const base = records.find((entry) => entry.id === id);
      const summary = spec.fields.slice(0, 3).map((field) => field.label + " " + String(values[field.key] ?? "—")).join(" · ");
      const patch = { id, action: prior?.action || spec.actionKey || spec.title, title: spec.title, scope,
        values: { ...base?.values, ...values }, cols: { ...base?.cols, ...cols }, summary };
      persist(ctx, [patch, ...records.filter((entry) => entry.id !== id)]);
      closeInspector();
      ctx.render();
      announce("已保存本地样例。");
    });
  }

  function beforeRender(table, ctx) {
    const records = savedFor(ctx);
    const patches = new Map(records.filter((entry) => entry.scope === "rows").map((entry) => [entry.id, entry.cols]));
    const smsSeeds = routeFor(ctx.page) === smsRoute ? smsExamples.map(([category, terms], index) => ({
      id: "sms-demo-" + (index + 1), [keyFor(smsFields[0], table)]: category, [keyFor(smsFields[1], table)]: terms
    })) : null;
    const rows = (smsSeeds || table.rows || []).map((row) => {
      const delta = patches.get(String(row.id));
      patches.delete(String(row.id));
      return delta ? { ...row, ...delta } : row;
    });
    table.rows = [...patches].map(([id, cols]) => ({ id, ...cols })).concat(rows);
    if (!table.fields?.length) return;
    const observed = observedFor(ctx.page);
    const details = observed?.tabDetails?.[ctx.tab?.title];
    const controls = details?.buttons || observed?.buttons || [];
    const editor = Object.values(registryFor(ctx)).some((schema) => schema.mode === "edit" && schema.scope !== "separate");
    const actions = table.actions || [{ id: "details", label: "查看明细" }];
    if ((editor || controls.some((label) => actionMode(label, ctx) === "edit")) && !actions.some((action) => action.id === "mutation-edit")) {
      table.actions = [...actions, { id: "mutation-edit", label: "编辑" }];
    }
  }

  function onCommand(command, trigger, table, ctx) {
    const spec = specFor(command, table, ctx);
    if (!spec) return false;
    show(spec, table, ctx, trigger);
    return true;
  }

  function onRowAction(trigger, row, table, ctx) {
    const label = trigger.dataset.action === "mutation-edit" ? "编辑" : trigger.textContent.trim();
    const spec = specFor(label, table, ctx, row);
    if (!spec) return false;
    show(spec, table, ctx, trigger, row);
    return true;
  }

  function onRecord(trigger, table, ctx) {
    const record = savedFor(ctx).find((entry) => entry.id === trigger.dataset.mutationRecord);
    if (!record) return false;
    const spec = specFor(record.action, table, ctx);
    if (!spec) return false;
    show({ ...spec, mode: "edit", scope: "separate", title: "编辑本地记录" }, table, ctx, trigger, null, record);
    return true;
  }

  return { beforeRender, onCommand, onRowAction, onRecord, renderRecords: (ctx) => separateMarkup(savedFor(ctx).filter((entry) => entry.scope === "separate")) };
};
