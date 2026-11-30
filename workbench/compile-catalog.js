"use strict";

(() => {
  const topLevels = [
    ["首页", "/cms/home/statistics/1001"], ["客户", "/cms/customer/customerlist/1002"],
    ["沟通", "/cms/wechat/communication/index/1005"], ["AI分析", "/cms/ai/aiHub/1060"],
    ["AI外呼", "/cms/customer/aiList/1066"], ["微小助", "/cms/wechatAssistantModules/board/wxz/1014"],
    ["云小智"], ["营销"], ["设备"], ["设置"]
  ];
  const homeMenu = [
    "数据总览", "统计图表", "通话分析", "微信统计", "短信统计", "手机统计",
    "打卡统计", "客户分布", "人效分析", "广告线索分析", "广告平台分析"
  ];
  const observations = window.workbenchObservations.sections;
  const source = topLevels.map(([name, knownPath], index) => {
    const section = observations.find((item) => item.name === name);
    const path = section?.path || knownPath || "/cms/area-" + (index + 1);
    const pages = section?.pages || [];
    if (name === "首页" && !pages.some((page) => page.trail?.length > 1 && page.path?.startsWith("/cms/home/"))) {
      return { name, path, pages: homeMenu.map((title, position) => ({
        path: position === 0 ? path : "/cms/demo/home-" + (position + 1),
        title, trail: ["首页", "运营分析", title], status: "仅确认菜单"
      })) };
    }
    return { name, path, pages };
  });
  const enhancements = window.workbenchEnhancements;
  const scenarios = window.workbenchScenarios;
  const conversations = window.workbenchConversationFixtures;
  const { makeRows, filter, actions } = window.workbenchDemoData;
  const fieldDirectory = window.workbenchFields;
  const channels = ["电话", "微信聊天", "微信语音", "智能工牌", "现场录音", "企微聊天", "企微语音"];
  const knownLabels = new Map(Object.entries(fieldDirectory).map(([key, field]) => [field.label, key]));
  const slug = (value) => value.split("/").filter(Boolean).slice(1).join("-").toLowerCase().replace(/[^a-z0-9-]/g, "-");
  const basePath = (path) => path.replace(/\/\d+$/, "");
  function readStatus(page) {
    if (page.table?.length) return "observed";
    if (/核对/.test(page.status)) return "structure";
    return /菜单|入口/.test(page.status) ? "menu" : "pending";
  }
  const cloudSource = (path) => "https://crm2.yunkecn.com" + path;

  const keyAliases = {
    "员工姓名": "employee", "员工微信信息": "wechat", "企业微信账号": "wecom",
    "客户微信": "nickname", "手机号码": "phoneMasked", "手机号": "phoneMasked",
    "所属部门": "department", "手机/消息数": "phoneMessages", "企微消息数 (条）": "messageCount",
    "群信息": "groupName", "群成员数量": "groupSize", "通话录音": "callRecord",
    "外呼时长": "callDuration", "通话信息": "callAt", "当前状态": "state"
  };
  const pageIds = new Map();
  function uniqueId(value) {
    const count = (pageIds.get(value) || 0) + 1;
    pageIds.set(value, count);
    return count === 1 ? value : value + "--" + count;
  }

  const pageStates = [
    [/通话|电话记录/, ["已接通", "未接通", "已接通"]],
    [/任务/, ["进行中", "已完成", "已暂停"]],
    [/登录|设备/, ["在线", "离线", "在线"]],
    [/质检|敏感|问题/, ["待核对", "已核对", "已关闭"]],
    [/.*/, ["启用", "停用", "启用"]]
  ];

  function sampleField(label, row, index, title, path) {
    if (Object.hasOwn(row.displayFields || {}, label)) return row.displayFields[label];
    const scenarioValue = scenarios.tableFieldValue(label, row, index, path);
    if (scenarioValue !== undefined) return scenarioValue;
    if (/状态$/.test(label)) {
      const [, variants] = pageStates.find(([pattern]) => pattern.test(title));
      return variants[index % variants.length];
    }
    const alias = knownLabels.get(label) || keyAliases[label];
    if (alias && row[alias] !== undefined) return row[alias];
    if (label === "沟通方式") return channels[index % channels.length];
    if (label === "姓名") return /员工|成员|应用|部门|角色/.test(title) ? row.employee : row.customer;
    if (/客户问题/.test(label)) return ["如何预约试驾？", "到店后多久可体验？", "提供哪些金融方案？"][index % 3];
    if (/客户异议|客户痛点/.test(label)) return ["预约时间待安排", "仍在比较车型", "等进一步明确购车计划"][index % 3];
    if (/客户意向|AI意向度/.test(label)) return ["高", "中", "待判断"][index % 3];
    if (/沟通摘要/.test(label)) return ["已说明看车及预约试驾流程。", "客户回复可下周确认。", "顾问已介绍档期。"][index % 3];
    if (/流失风险/.test(label)) return ["低", "待核对", "中"][index % 3];
    if (/简称|标签/.test(label)) return ["预约", "试驾", "例行回访"][index % 3];
    if (/接通率|占比|百分比|及时回复/.test(label)) return row.connectedRate;
    if (/时间段|周期/.test(label)) return "09:00 – 18:00";
    if (/时间|更新|日期/.test(label)) return row.lastMessageAt;
    if (/数量|次数|条数|消息数|人数|成员数|沟通好友|好友数/.test(label)) return row.messageCount;
    if (/微信昵称/.test(label)) return row.wechat;
    if (/客户|外部联系人/.test(label)) return row.customer;
    if (/员工|内部联系人/.test(label)) return row.employee;
    if (/设备名称/.test(label)) return row.device;
    if (/设备imei|设备编号/i.test(label)) return "DEMO-DEVICE-" + (index + 1);
    if (/组织|企业|主体|部门/.test(label)) return row.department;
    if (/状态|有效/.test(label)) return ["待核对", "已核对", "已关闭"][index % 3];
    if (/类型|来源|分类|范围/.test(label)) return scenarios.fieldValue(label, row, index, title, path);
    if (/时长/.test(label)) return row.callDuration;
    if (/地区/.test(label)) return row.store;
    return scenarios.fieldValue(label, row, index, title, path);
  }

  function fieldKey(label) {
    if (knownLabels.has(label)) return knownLabels.get(label);
    const key = "observed-field-" + Object.keys(fieldDirectory).length;
    knownLabels.set(label, key);
    fieldDirectory[key] = {
      label,
      layout: /状态$/.test(label) ? "status" : /率$/.test(label) ? "rate" : undefined
    };
    return key;
  }

  const filterFields = {
    "客户微信": "nickname", "客户微信昵称": "nickname", "备注名": "remark", "备注手机号": "phoneMasked",
    "客户手机号": "phoneMasked", "手机号": "phoneMasked", "员工信息": "employee", "员工": "employee",
    "员工姓名": "employee", "企微名称": "wecom", "所属企业微信": "wecom", "员工企微昵称": "wecom",
    "客户企微昵称": "nickname", "企微手机号": "phoneMasked", "群名": "groupName", "群名称": "groupName",
    "员工微信昵称": "wechat", "标签": "tag", "好友来源": "friendSource", "好友类型": "friendType",
    "通话类型": "callType", "呼入/呼出状态": "direction", "在线/离线": "network",
    "AI分析状态": "analysisStatus", "录音状态": "recordingStatus", "转写状态": "transcriptionStatus",
    "任务状态": "state", "账号状态": "state", "企业微信账号状态": "state", "状态": "state"
  };
  const filterOptions = {
    "在线/离线": ["在线", "离线"], "呼入/呼出状态": ["呼入", "呼出"],
    "企微账号状态": ["已绑定", "未绑定", "已停用"], "员工账号状态": ["在职", "离职", "停用"],
    "意向度": ["高", "中", "低", "待判断"], "AI意向度": ["高", "中", "低", "待判断"],
    "解决状态": ["待核对", "已核对", "已关闭"], "确认状态": ["待确认", "已确认", "无需处理"],
    "沟通进度": ["待跟进", "已沟通", "已确认试驾预约", "报价后待回访"],
    "质检状态": ["待核对", "已核对", "已关闭"], "报表查看维度": ["按部门", "按员工"],
    "通话时长单位": ["分钟", "秒"], "数据统计时段": ["每日", "每周", "每月"],
    "是/否": ["是", "否"]
  };
  const observedDates = /^(开始|结束|起始|截止|截至|终止)(日期|时间)$/;
  const namedDates = {
    "日期": "date", "统计日期": "date", "通话时间": "callAt", "呼叫时间": "callAt",
    "创建时间": "createdAt", "客户创建时间": "createdAt", "操作时间": "operatedAt", "质检时间": "inspectedAt",
    "提交审批时间": "submittedAt", "提交时间": "submittedAt", "群创建时间": "createdAt", "添加时间": "addedAt",
    "发布时间": "sentAt", "发送时间": "sentAt", "更新时间": "lastMessageAt",
    "最新消息时间": "lastMessageAt", "最新消息时间段": "lastMessageAt", "通知时间": "sentAt"
  };
  const translatedFilters = { "qw.enterpriseWechatManage.enterYkUserName": "员工姓名" };
  const filterLabel = (label) => translatedFilters[label] || label
    .replace(/^(请输入|输入|请选择|选择|支持按|支持)(?:\s*)/, "")
    .replace(/查询$/, "").trim();

  function observedFilters(page, labels, dateField) {
    const observed = page.filterDescriptors || page.filterControls || [];
    const existing = page.filters || [];
    const untranslated = existing.filter((name) => Object.hasOwn(translatedFilters, name));
    const listed = observed.length ? [...observed, ...untranslated] : existing;
    const raw = listed.flatMap((value, index) => {
      if (typeof value === "string") return [{ label: value }];
      if (value.kind !== "dateRange") return [value];
      const rangeId = "observed-date-" + index;
      return [
        { ...value, rangeId, label: "开始日期", rangeLabel: value.label },
        { ...value, rangeId, label: "结束日期", placeholder: value.endPlaceholder || "结束日期", rangeLabel: value.label }
      ];
    });
    const byRange = new Map();
    let context = "";
    let lastDatePair = 0;
    const distinct = new Set();
    return raw.flatMap((detail, index) => {
      const text = (detail.label || detail.placeholder || "").trim();
      if (!text || /^(请输入搜索关键字|页码|每页条数)$/.test(text)) return [];
      const title = filterLabel(text) || "筛选值";
      const nextLabel = raw[index + 1]?.label || "";
      const isBoundary = observedDates.test(title);
      const after = /^(开始|起始)/.test(title);
      if (!isBoundary && /时间$|日期$|日期范围$/.test(title) && observedDates.test(nextLabel)) {
        context = title;
        return [];
      }
      if (isBoundary) {
        if (after || lastDatePair === 0) lastDatePair += 1;
        const range = detail.rangeId || context || String(lastDatePair);
        const position = byRange.get(range) || lastDatePair;
        byRange.set(range, position);
        const scopeLabel = detail.rangeLabel || context;
        const column = detail.field || (scopeLabel && labels.find((label) => label === scopeLabel));
        const field = column ? fieldKey(column) : namedDates[scopeLabel] || dateField;
        if (!observedDates.test(nextLabel)) context = "";
        const edge = after ? "start" : "end";
        return [{
          key: position === 1 ? edge : edge + "-" + position,
          label: title,
          placeholder: detail.placeholder || title,
          scopeLabel: scopeLabel && !/开始(?:日期|时间)\s*\//.test(scopeLabel) ? scopeLabel : "",
          type: detail.kind === "datetime" || detail.type === "datetime" ? "datetime-local" : "date",
          field,
          range,
          edge
        }];
      }
      const signature = text + "|" + (detail.field || "");
      if (distinct.has(signature)) return [];
      distinct.add(signature);
      if (/^(请输入)?(?:搜索)?(?:关键字|关键词)(?:搜索)?$/.test(text) && !detail.field) {
        if (!distinct.has("query")) {
          distinct.add("query");
          return [{ ...filter.query("关键词", text), type: "search", match: "global" }];
        }
        return [];
      }
      const exactField = detail.field || labels.find((label) => label === title);
      const requestedField = title === "企微账号状态" || title === "员工账号状态" ? null :
        (filterFields[title] || keyAliases[title]);
      const field = requestedField || (exactField ? fieldKey(exactField) : namedDates[title] || "filter-field-" + index);
      let values = detail.options?.map((item) => typeof item === "string" ? item : item.label)
        .filter((item) => typeof item === "string" && item.trim() && item !== "全部");
      if (!values?.length) values = filterOptions[title];
      const explicitType = detail.kind || detail.type;
      const inferredSelect = Boolean(values?.length) || /^请选择(?!时间|日期|数据统计时段)/.test(text) ||
        /^(?:状态|任务状态|类型|好友类型|好友来源|通话类型|所属企业微信|员工信息|统计范围|敏感词分类|质检规则|确认状态|风险预警|是否确认)$/.test(title);
      const type = explicitType || (inferredSelect ? "select" :
        /^(最小|最大)$/.test(title) ? "number" : (namedDates[title] || /^(日期|选择日期|时间|选择时间)$/.test(title)) ? "date" : "search");
      const key = requestedField && !distinct.has("field:" + field) ? field : "observed-filter-" + index;
      distinct.add("field:" + field);
      return [{
        key, field, label: title, placeholder: translatedFilters[text] || text, observedLabel: text,
        type, values, multiple: detail.multiple === true, advanced: detail.advanced === true, sampleLabel: title,
        match: /^(报表查看维度|通话时长单位|数据统计时段)$/.test(title) ? "display" :
          /^(select|radio)$/.test(type) ? "exact" : type === "date" ? "date" :
          type === "number" ? title === "最小" ? "min" : "max" :
          /^搜索|姓名.*手机号|客户名称.*微信号|手机号.*姓名/.test(title) ? "global" : "text"
      }];
    });
  }

  function fillFilterFields(row, controls, index, title, path) {
    const additions = {};
    for (const control of controls) {
      const { field, values, type, sampleLabel, match } = control;
      if (!field || Object.hasOwn(row, field) || Object.hasOwn(additions, field) || match === "global") continue;
      if (control.edge || type === "date" || type === "datetime-local") {
        const source = { createdAt: "addedAt", operatedAt: "sentAt", inspectedAt: "lastMessageAt", submittedAt: "sentAt" }[field];
        additions[field] = row[source] || row.date;
      } else if (values?.length) additions[field] = values[index % values.length];
      else if (type === "number") additions[field] = 12 + index * 7;
      else additions[field] = sampleField(sampleLabel, row, index, title, path);
    }
    return { ...row, ...additions };
  }

  function compileActions(page, enhanced, commands, hasOperations) {
    const observed = (page.rowActions || []).flatMap((action) =>
      typeof action === "string" ? [action] : action?.label ? [action.label] : []);
    if (observed.length) return [...new Set(observed)].map((label) => {
      const action = label.replace(/\s/g, "");
      if (/聊天记录|查看会话/.test(action)) return { id: "chat", label };
      if (/通话明细|查看通话|录音转写/.test(action)) return { id: "call", label };
      if (/编辑|修改/.test(action)) return { id: "mutation-edit", label };
      return { id: "details", label };
    });
    if (enhanced.actions?.length) return enhanced.actions;
    if (hasOperations && commands.some((command) => /^查看详情$/.test(command.replace(/\s/g, "")))) {
      return [{ id: "details", label: "查看详情" }];
    }
    return [actions.details];
  }

  function observedPage(section, page, index, tabId = "") {
    const path = page.path || "/cms/demo/" + slug(section.path) + "-" + (index + 1);
    const baseEnhancement = enhancements[path] || enhancements[basePath(path)] || {};
    const enhanced = baseEnhancement.tabs?.find((tab) => tab.id === tabId) || baseEnhancement;
    const status = readStatus(page);
    const title = page.trail?.at(-1) || page.title || section.name;
    const id = tabId || uniqueId(enhanced.id || slug(path));
    const tableLabels = (page.table || []).map((group) =>
      [...new Set(group.map((label) => label.trim()).filter(Boolean))]
    ).filter((group) => group.some((label) => label !== "操作"));
    const operationFlags = tableLabels.map((group) => group.at(-1) === "操作");
    const tableDataLabels = tableLabels.map((group, position) => operationFlags[position] ? group.slice(0, -1) : group);
    const columns = [...new Set(tableDataLabels.flat())];
    const fields = (tableDataLabels[0] || []).map(fieldKey);
    const supplementalFields = tableDataLabels.slice(1).map((group) => group.map(fieldKey));
    const fieldNotes = { ...enhanced.fieldNotes };
    for (const label of columns) {
      const note = fieldNotes[keyAliases[label]];
      if (note) fieldNotes[fieldKey(label)] = note;
    }

    const commands = (page.buttons || []).filter((item) => !/^(查询|重置|导出)$/.test(item.replace(/\s/g, "")));
    const labels = (page.headings || []).map((heading) => heading.replace(/\s+统计说明$/, ""));
    const chartGraphic = /统计|趋势|排行|分布|走势|数量|占比|漏斗|低位榜|拉低榜|总时长与平均/;
    const metricGraphic = /^(?:电话量|电话接通量|沟通人数|短信条数|微信条数|呼出\/呼入时长|呼出时长|呼入时长|通话时长|微信好友数|微信新增好友|平均发送\/接收微信条数|朋友圈互动次数|加好友次数)/;
    const chartTitles = labels.filter((label) => chartGraphic.test(label) ||
      (/(?:统计图表|通话分析|微信统计)/.test(title) && metricGraphic.test(label)));
    const chartSpecs = chartTitles.map((name) => [name, rowsizeFor(name)]);
    const sectionLabels = labels.filter((label) => !chartTitles.includes(label)).map((label) => label.replace(/\d+\s*项/g, "待核对项"));
    const supplementalNames = {
      "/cms/home/appstatistics": ["应用使用统计"],
      "/cms/home/workloadStatistics": ["部门工作量排行"],
      "/cms/settings/device/ipNameList": ["IP 名单"],
      "/cms/settings/camera-black-white": ["应用扫一扫设置"],
      "/cms/settings/pop-up-configuration": ["来电弹屏字段"]
    }[path] || [];
    const capabilities = [
      labels.length && "可见内容区：" + labels.join("、") + "。",
      page.filters?.length && "可见筛选：" + page.filters.join("、") + "。",
      page.buttons?.length && "可见按钮：" + page.buttons.map((item) => item.replace(/\s/g, "")).join("、") + "。",
      page.states?.length && "观察到的页面状态：" + page.states.join("、") + "。"
    ].filter(Boolean);
    const dateColumn = columns.find((label) => /通话时间|呼叫时间|通话信息/.test(label)) ||
      columns.find((label) => /添加时间|统计日期|发送时间/.test(label)) ||
      columns.find((label) => /时间|日期/.test(label));
    const dateField = enhanced.dateField || (dateColumn ? fieldKey(dateColumn) : "date");
    const selectTree = (page.filters || []).some((label) => label.trim() === "请输入搜索关键字") ||
      (page.filterDescriptors || []).some(({ label, placeholder }) => (label || placeholder || "").trim() === "请输入搜索关键字");
    const selects = observedFilters(page, columns, dateField);
    const hasFilterEvidence = (page.filterDescriptors || page.filters || []).length > 0;
    const configuredFilters = selects.length || hasFilterEvidence ? selects : enhanced.filters || [];
    const readonlyNotes = Object.entries(page.readonlyDetails || {}).map(([action, detail]) => {
      if (!detail.opened) return "本次未打开「" + action + "」。详情所需的列表记录、账号权限和正式字段仍待核实。";
      const observations = [
        detail.view,
        detail.filters?.length && "筛选项有 " + detail.filters.join("、"),
        detail.buttons?.length && "可见按钮有 " + detail.buttons.join("、"),
        detail.messageTimeVisible && "消息时间可见"
      ].filter(Boolean);
      return "已在本次核验中打开「" + action + "」。" + (observations.length ? observations.join("，") + "。" : "");
    });
    const rules = [...capabilities, ...readonlyNotes, ...(enhanced.rules || [])];
    const genericNote = "演示用合成记录。按此页面可见条件进行本地查询，后台开放字段与真实筛选口径以接口说明为准。";
    const normalizeTab = (name) => name.replace(/[（(]\s*[\d,]+\s*[）)]$/, "").trim();
    const tabNames = [...new Set((page.tabs || []).map(normalizeTab))];
    const recognizedTabs = Object.fromEntries(Object.entries(page.tabDetails || {}).map(([name, detail]) => [normalizeTab(name), detail]));
    const preview = scenarios.panels(path, title, tabId ? title : "", page);
    const advanced = scenarios.advancedFilters(path);
    const baseRows = (conversations.rowsFor(path, makeRows(12), title) || makeRows(12))
      .map((row, index) => scenarios.decorateAdvancedRow(path, row, index));
    const rows = fields.length ? baseRows.map((row, index) => ({
      ...row, ...Object.fromEntries(columns.map((label) => [fieldKey(label), sampleField(label, row, index, title, path)]))
    })) : (enhanced.rows || makeRows(chartSpecs.length ? 12 : preview?.rows.length || 0))
      .map((row, position) => {
        const scenario = preview?.rows[position];
        return scenario ? { ...row, previewIndex: position, previewText: scenario.join(" ") } : row;
      });
    const channelField = knownLabels.get("沟通方式");
    const compiledRows = rows.map((row, position) => fillFilterFields(row, configuredFilters, position, title, path));
    const visibleTabs = tabNames.map((tab, tabIndex) => {
      const old = enhanced.tabs?.find((item) => tab.startsWith(item.title));
      const id = old?.id || "tab-" + (tabIndex + 1);
      const details = recognizedTabs[tab];
      if (details) {
        const snapshot = { ...details, title: tab, path, trail: [tab], tabs: [] };
        return observedPage(section, snapshot, index, id);
      }
      if (tabIndex === 0) return { id, title: tab };
      if (columns.includes("沟通方式") && channels.includes(tab)) {
        return {
          id, title: tab, rows: compiledRows.filter((row) => row[channelField] === tab),
          note: "合成记录按沟通方式分组。当前页签的实际字段和计数口径待独立核实。"
        };
      }
      return old ? { ...old, title: tab, commands: [], chartSpecs: [], sectionLabels: [], supplementalFields: [], source: cloudSource(path) } : {
        id, title: tab, fields: [], rules: [], commands: [], chartSpecs: [], sectionLabels: [], supplementalFields: [],
        evidence: "menu", preview: scenarios.panels(path, title, tab, page),
        note: "已观察到该页签。该页签的专属列及状态定义待逐项核实。",
        description: ""
      };
    });
    return {
      ...enhanced,
      id,
      title,
      description: enhanced.description || "",
      source: /^\/cms\/(demo|area-)/.test(path) ? "" : cloudSource(path),
      evidence: !fields.length && enhanced.fields?.length && path !== "/cms/home/statistics" ? enhanced.evidence : status,
      datasetName: enhanced.datasetName || title + " · 数据样例",
      fields: fields.length ? fields : enhanced.fields || [],
      supplementalFields,
      hasOperationColumn: operationFlags[0],
      supplementalOperations: operationFlags.slice(1),
      supplementalNames,
      supplementalActions: operationFlags.slice(1).map((enabled) =>
        enabled && !operationFlags[0] ? compileActions(page, {}, commands, true) : [actions.details]),
      fieldNotes,
      filters: configuredFilters,
      advanced,
      organizationScope: selectTree,
      rows: compiledRows,
      preview,
      dateField,
      rules,
      tabs: visibleTabs.length ? visibleTabs : tabId ? [] : enhanced.tabs || [],
      chartSpecs,
      sectionLabels,
      commands,
      note: fields.length ? genericNote : labels.length || commands.length ? "" :
        "入口或页签已记录。字段、筛选和规则需要结合账号权限和产品配置继续核实。",
      actions: compileActions(page, enhanced, commands, operationFlags[0]),
      areas: capabilities
    };
  }

  function rowsizeFor(label) {
    if (/趋势/.test(label)) return "daily";
    if (/排行|分布/.test(label)) return "team";
    return "summary";
  }

  window.workbenchCatalog = source.map((section, index) => {
    const byGroup = new Map();
    const candidates = section.pages.length ? section.pages : [{
      path: section.path, title: section.name, trail: [section.name], status: "页面未呈现"
    }];
    for (const [index, page] of candidates.entries()) {
      const groupTitle = (page.trail || []).slice(1, -1).join(" / ") || section.name;
      if (!byGroup.has(groupTitle)) byGroup.set(groupTitle, []);
      byGroup.get(groupTitle).push(observedPage(section, page, index));
    }
    return {
      id: slug(basePath(section.path)) + "-" + (index + 1),
      title: section.name,
      groups: [...byGroup].map(([title, pages]) => ({ title, pages }))
    };
  });
})();
