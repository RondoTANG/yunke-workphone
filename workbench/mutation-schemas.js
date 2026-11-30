"use strict";

(() => {
  // 操作名沿用已采集文案。用于本机表单的补充别名在同一页面下维护。
  const field = (key, label, type = "text", options = {}) => ({ key, label, type, ...options });
  const choices = (...labels) => labels.map((label) => ({ value: label, label }));
  const list = (key, label, options = {}) => field(key, label, "text", { listKey: label, ...options });
  const select = (key, label, options, settings = {}) => field(key, label, "select", { options, ...settings });
  const textArea = (key, label, options = {}) => field(key, label, "textarea", options);
  const radios = (key, label, options, settings = {}) => field(key, label, "radio", { options: choices(...options), ...settings });
  const multi = (key, label, options, settings = {}) => field(key, label, "multiselect", { options, ...settings });
  const flag = (key, label, value = false, listKey) => field(key, label, "checkbox", { default: value, ...(listKey ? { listKey } : {}) });
  const number = (key, label, options = {}) => field(key, label, "number", options);
  const telephone = (key, label, settings = {}) => field(key, label, "tel", {
    pattern: "1[0-9]{10}",
    maxLength: 11,
    ...settings
  });
  const demo = (title, mode, source, fields, scope) => ({
    title, mode, evidence: "demo", source, fields, ...(scope ? { scope } : {})
  });
  const observed = (title, mode, source, fields, submitLabel, scope) => ({
    title, mode, evidence: "ui", source, fields, submitLabel, ...(scope ? { scope } : {})
  });
  const api = (title, mode, source, fields, scope) => ({
    title, mode, evidence: "api", source, fields, ...(scope ? { scope } : {})
  });

  const glossaryFields = [
    list("category", "敏感词分类", { required: true, maxLength: 20, placeholder: "请输入敏感词分类" }),
    field("words", "敏感词", "tags", { listKey: "敏感词列表", required: true, placeholder: "输入敏感词", help: "输入后按回车添加，或连续输入多个词。" })
  ];
  const enterpriseCategoryFields = [
    list("category", "敏感词分类", { required: true, placeholder: "请输入分类名称" }),
    field("words", "敏感词", "tags", { listKey: "敏感词列表", required: true, placeholder: "输入敏感词" }),
    field("range", "统计范围", "radio", {
      required: true,
      options: choices("只统计员工", "只统计客户", "统计员工+客户")
    })
  ];
  const qualityFields = [
    select("scene", "质检场景", choices("电话记录", "个人微信聊天", "个人微信群聊", "个人微信语音", "企业微信私聊", "企业微信群聊", "工牌录音"), { required: true }),
    field("category", "敏感词分类", "text", { required: true, maxLength: 50 }),
    flag("enabled", "启用规则", true)
  ];
  const roleFields = [
    list("roleName", "角色名称", { listKey: "角色", required: true, maxLength: 20, placeholder: "请输入角色名称" }),
    field("description", "角色描述", "text", { required: true, maxLength: 20, placeholder: "请输入角色描述" }),
    select("types", "角色类型", [
      { value: "0", label: "普通用户" },
      { value: "2", label: "部门管理员" }
    ], { required: true })
  ];
  const permissionFields = [
    field("roleName", "角色名称", "text", { required: true, maxLength: 20 }),
    field("menuName", "菜单或功能", "text", { required: true, maxLength: 60 }),
    flag("value", "授予查看权限", true),
    flag("operation", "授予操作权限")
  ];
  const employeeFields = [
    field("userId", "员工 ID", "text", { required: true, maxLength: 64 }),
    list("name", "姓名", { required: true }),
    telephone("phone", "手机号", { required: true, listKey: "手机号" }),
    list("department", "所属部门"),
    list("position", "职位"),
    list("email", "员工邮箱", { pattern: "[^@\\s]+@[^@\\s]+\\.[^@\\s]+" })
  ];
  const staffChoices = choices("演示顾问 A", "演示顾问 B", "演示主管");
  const groupChoices = choices("试驾意向组", "到店回访组", "日常运营组");
  const customerIdentity = [
    list("name", "姓名", { required: true, placeholder: "请输入姓名" }),
    telephone("phone", "手机号", { required: true, listKey: "手机号", placeholder: "请输入手机号" }),
    field("email", "邮箱", "email", { placeholder: "请输入邮箱" }),
    field("qq", "QQ", "text", { placeholder: "请输入QQ" }),
    field("wechat", "微信", "text", { placeholder: "请输入微信" }),
    field("position", "职位", "text", { placeholder: "请输入职位" }),
    field("birthday", "生日", "date"),
    select("gender", "性别", choices("男", "女")),
    textArea("vehicleModel", "车型", { maxLength: 1000, placeholder: "请输入车型" }),
    ...[
      ["companyName", "企业名称"], ["companyCode", "统一社会信用代码"], ["address", "办公地址"],
      ["ownership", "企业性质"], ["scopeOfBusiness", "经营范围"], ["capital", "注册资本"],
      ["representative", "企业法人"], ["staffSize", "人员规模"], ["landline", "企业座机"],
      ["enterpriseType", "企业类型"], ["industry", "行业分类"], ["products", "主营产品"], ["introduction", "公司简介"]
    ].map(([key, label]) => field(key, label, "text", { placeholder: "请输入" + label }))
  ];
  const customerFields = [
    select("owner", "跟进人", staffChoices, { required: true, listKey: "跟进人" }),
    select("group", "设置分组", groupChoices),
    multi("collaborators", "协作人", staffChoices, { listKey: "协作人" }),
    select("progress", "沟通进度", choices("初步沟通", "确认需求", "报价", "面谈", "成交"), { listKey: "沟通阶段" }),
    textArea("remark", "客户备注", { listKey: "客户备注", placeholder: "请输入客户备注" }),
    ...customerIdentity
  ];
  const publicCustomerFields = [
    select("pool", "公海名称", choices("演示公海", "门店待分配公海"), { required: true }),
    ...customerIdentity
  ];
  const deviceLabelFields = [
    field("name", "标签名称", "text", { required: true, maxLength: 50 }),
    textArea("description", "标签描述", { maxLength: 200 }),
    flag("enabled", "启用标签", true)
  ];
  const messageNoticeFields = [
    list("name", "姓名", { required: true }),
    telephone("phone", "员工手机号", { listKey: "员工手机号" }),
    list("email", "员工邮箱", { pattern: "[^@\\s]+@[^@\\s]+\\.[^@\\s]+" }),
    list("department", "所属部门")
  ];
  const tagFields = [
    list("name", "标签内容", { required: true, maxLength: 50 }),
    flag("visible", "显示标签", true, "显示")
  ];
  const sampleRoles = {
    "新建角色": observed("新建角色", "create", "已核对新建角色弹窗。名称、描述及角色类型均为必填，本机只保存示例角色。", roleFields, "确定", "separate"),
    "编辑角色": api("编辑角色", "edit", "编辑角色接口给出名称、描述与角色类型。本机使用所选记录定位。", roleFields, "separate"),
    "编辑": observed("编辑成员角色", "edit", "已核对成员行内编辑窗，员工姓名会带入。角色和分管部门用本机选项演示。", [
      list("employee", "员工姓名", { listKey: "姓名", readOnly: true }),
      select("roleName", "变更角色", choices("普通用户", "部门管理员", "本机示例角色"), { listKey: "角色" }),
      field("managementDepartment", "分管部门", "tags", { listKey: "管理部门", placeholder: "输入示例部门后按回车" })
    ], "提交"),
    "编辑权限": api("编辑功能权限", "settings", "角色分配权限接口按菜单项授予查看与操作权限。此处用单项表单演示原理。", permissionFields, "separate"),
    "管理": demo("工作台权限", "settings", "已观察工作台权限入口和功能、操作权限标题。按本机单项配置演示。", permissionFields, "separate")
  };

  const enterpriseCategory = observed("敏感词设置", "create", "已核对新增弹窗的分类、敏感词及统计范围，三项为必填。", enterpriseCategoryFields, "确认");
  const enterpriseCategoryEdit = demo("编辑企微敏感词分类", "edit", "根据已核对的新增字段及列表列名预填；原后台没有可核对的编辑行。", enterpriseCategoryFields);
  const glossaryCategory = observed("新建敏感词", "create", "已核对敏感词库的新增弹窗，分类最多 20 字，支持录入多个词。", glossaryFields, "保存");
  const glossaryCategoryEdit = demo("编辑敏感词分类", "edit", "根据已核对的新增字段和列表列名预填；编辑弹窗待核实。", glossaryFields);
  const qualitySettings = demo("设置敏感词质检规则", "settings", "已观察质检场景选择入口。场景、分类与启用状态按本机演示。", qualityFields, "separate");
  const customerCreate = observed("新建客户", "create", "已核对跟进人、姓名和手机号必填。员工、分组及沟通进度下拉为本机选项。", customerFields, "提交");
  const publicCustomerCreate = observed("新建客户", "create", "已核对公海名称、姓名及手机号必填。公海下拉为本机选项。", publicCustomerFields, "提交");
  const customerEdit = api("编辑客户", "edit", "更新客户接口及客户列表列名。原后台行内编辑待单独核实，本机沿用新增字段。", customerFields);
  const publicCustomerEdit = api("编辑客户", "edit", "更新客户接口及公海客户列表列名。原后台编辑待核实，本机沿用公海新增字段。", publicCustomerFields);
  const customerRange = demo("保存常用客户范围", "settings", "已观察保存范围入口。范围名称和筛选条件为本机演示配置。", [
    field("name", "范围名称", "text", { required: true, maxLength: 50 }),
    field("owner", "跟进人"),
    field("source", "数据来源")
  ], "separate");
  const deviceTag = demo("设备标签设置", "settings", "手机设备管理页已观察设备信息列。设备标签作为独立本机演示配置。", deviceLabelFields, "separate");
  const observedList = "表单依据已观察的入口与列表列名设计，字段约束为本机演示规则。";
  const requiredList = (key, label) => list(key, label, { required: true });
  const textList = (key, label, required = false) => textArea(key, label, { listKey: label, required, maxLength: 2000 });
  const dateTimeList = (key, label) => field(key, label, "datetime-local", { listKey: label });
  const saveFromList = (title, fields, scope) => demo(title, "create", observedList, fields, scope);
  const editFromList = (title, fields, scope) => demo(title, "edit", observedList, fields, scope);
  const createEdit = (createAction, editTitle, fields, scope) => ({
    [createAction]: saveFromList(createAction, fields, scope),
    "编辑": editFromList(editTitle, fields, scope)
  });
  const groupFields = [field("name", "分组名称", "text", { required: true, maxLength: 50 })];
  const labelForm = [
    field("category", "所属分类", "text", { default: "示例标签分类" }),
    list("name", "标签内容", { required: true, maxLength: 10 })
  ];
  const labelDisplayFields = [
    list("systemName", "系统名称", { listKey: "标签内容", readOnly: true }),
    list("displayName", "显示名称", { listKey: "标签内容", maxLength: 5, required: true })
  ];
  const widgetFields = [
    radios("implementation", "工作手机实现方式", ["小组件"], { default: "小组件" }),
    list("title", "应用小组件名称", { listKey: "标题", required: true, placeholder: "请输入小组件名称" }),
    radios("metricSource", "数据指标来源", ["应用外数据", "应用内数据"], { required: true, default: "应用内数据" }),
    multi("metric", "统计维度", choices("员工企微消息量", "通话量", "新增好友量", "有效沟通量"), { listKey: "展示指标内容" }),
    radios("dataRange", "数据统计范围", ["用户本人数据", "用户管理的团队数据"], { required: true, default: "用户管理的团队数据" }),
    select("font", "字号", choices("12", "14", "16", "20")),
    field("color", "字色", "color", { default: "#223834" }),
    flag("bold", "加粗"),
    field("background", "背景图", "file", { accept: "image/*" }),
    radios("audience", "小组件生效对象", ["全部演示人员", "指定示例角色"], { default: "全部演示人员", listKey: "生效对象" }),
    multi("roles", "生效角色", choices("普通员工", "部门管理员", "本机示例角色"), {
      showWhen: { key: "audience", equals: "指定示例角色" }
    })
  ];
  const geofenceFields = [
    requiredList("name", "围栏名称"),
    field("weekdays", "时间", "checklist", {
      listKey: "生效星期天数", required: true, default: "周一、周二、周三、周四、周五",
      options: choices("周一", "周二", "周三", "周四", "周五", "周六", "周日")
    }),
    field("startTime", "生效开始时间", "time", { listKey: "生效开始时间" }),
    field("endTime", "生效结束时间", "time", { listKey: "生效结束时间" }),
    list("location", "地点", { required: true, listKey: "地点名" }),
    radios("shape", "围栏信息", ["圆形", "多边形"], { listKey: "类型", default: "多边形", required: true }),
    number("longitude", "围栏中心经度", { min: -180, max: 180, listKey: "经度", showWhen: { key: "shape", equals: "圆形" } }),
    number("latitude", "围栏中心纬度", { min: -90, max: 90, listKey: "纬度", showWhen: { key: "shape", equals: "圆形" } }),
    textArea("polygon", "多边形坐标", { placeholder: "每行填写一组本机样例经度、纬度", showWhen: { key: "shape", equals: "多边形" } }),
    radios("enabledArea", "生效区域", ["区域内生效", "区域外生效"], { required: true, listKey: "生效区域" }),
    radios("deviceRule", "设备规则", ["允许使用设备", "禁止使用设备"], { required: true, listKey: "设备管控开关" }),
    radios("callRule", "通讯限制", ["禁止外呼", "允许外呼"], { required: true, listKey: "外呼限制开关" }),
    textArea("remark", "备注", { maxLength: 150, listKey: "备注" })
  ];
  const aiTaskFields = [
    list("name", "任务名称", { required: true, maxLength: 50, placeholder: "请输入任务名称" }),
    radios("numberSource", "导入/手写", ["导入", "手写"], { default: "导入" }),
    field("numberFile", "导入号码", "file", {
      accept: ".csv,.xls,.xlsx", required: true, showWhen: { key: "numberSource", equals: "导入" }
    }),
    textArea("manualNumbers", "手写号码", {
      required: true, placeholder: "每行输入一个本机演示号码", showWhen: { key: "numberSource", equals: "手写" }
    }),
    flag("checkNumber", "启用手机号格式校验"),
    multi("employees", "选择员工", staffChoices, { required: true, listKey: "执行人" }),
    flag("scheduled", "启用定时执行"),
    flag("transfer", "启用线索流转"),
    flag("notify", "意向客户推送通知"),
    flag("retry", "未接通号码自动重拨")
  ];
  const settingSmsFields = [
    list("name", "模板名称", { required: true, maxLength: 20, placeholder: "请输入模板名称" }),
    list("signature", "模版签名", { listKey: "签名", required: true, maxLength: 20, placeholder: "请输入模板签名" }),
    textArea("content", "模版内容", { listKey: "内容", required: true, placeholder: "请输入模板内容" }),
    field("staff", "使用人员", "tags", { placeholder: "输入本机示例人员后按回车", help: "可留空。人员字段仅用于演示保存。" })
  ];
  const sidebarFields = [
    requiredList("name", "侧边栏名称"),
    list("url", "侧边栏地址", { required: true, pattern: "https?://.+" }),
    flag("enabled", "启用侧边栏", true, "状态")
  ];
  const applicationFields = [
    requiredList("name", "应用名称"),
    list("packageName", "应用包名", { required: true, pattern: "[A-Za-z_][A-Za-z0-9_]*(?:\\.[A-Za-z_][A-Za-z0-9_]*)+" })
  ];
  const smsApplyFields = [
    select("channel", "渠道", choices("本机演示渠道 A", "本机演示渠道 B"), { listKey: "渠道", required: true }),
    list("title", "模板标题", { required: true, placeholder: "请输入模板标题" }),
    textArea("content", "模板内容", {
      listKey: "模板内容", required: true, allowedVariables: ["员工姓名", "客户姓名", "客户姓氏"],
      help: "仅支持 {员工姓名}、{客户姓名}、{客户姓氏} 三个变量。"
    })
  ];
  const groupTask = (name, extra, employeeLabel = "执行人员") => [
    list("name", "任务名称", { required: true, maxLength: 80, placeholder: name }),
    requiredList("assignees", employeeLabel),
    ...extra
  ];
  const messagingExtra = () => [textList("content", "群发内容", true), list("audience", "群发范围"), list("validPeriod", "任务有效期")];
  const friendExtra = () => [
    number("quantity", "添加总量", { listKey: "添加总量", required: true, min: 1 }),
    list("completeChannel", "任务完成渠道"),
    list("validPeriod", "任务有效期")
  ];
  const shortVideoExtra = () => [
    textList("caption", "视频文案", true),
    list("topic", "视频话题"),
    dateTimeList("publishTime", "发布时间")
  ];

  const schemas = {
    "/cms/wechat/qw/settingSensitive": {
      "新 增": enterpriseCategory,
      "新增": enterpriseCategory,
      "编辑": enterpriseCategoryEdit
    },
    "/cms/ai/qualityInspection/glossary": {
      "新建敏感词": glossaryCategory,
      "新增": glossaryCategory,
      "编辑": glossaryCategoryEdit
    },
    "/cms/ai/qualityInspection/setting": {
      "设置敏感词质检规则": qualitySettings,
      "去设置": qualitySettings
    },
    "/cms/ai/qualityInspection/setting/wechat": {
      "设置敏感词质检规则": qualitySettings,
      "去设置": qualitySettings
    },
    "/cms/settings/roles": sampleRoles,
    "/cms/settings/department": {
      "新建员工": api("新建员工", "create", "新增用户文档给出员工 ID、手机号、姓名、部门、职位及邮箱。", employeeFields),
      "编辑": api("编辑员工", "edit", "编辑用户文档按员工 ID 定位更新，本机从选中列表行定位。", employeeFields.slice(1)),
      "设置管理员": api("设置部门管理员", "settings", "跨部门设置数据管理权限接口按员工与部门配置。本机仅保存这两个值。", [
        field("userId", "员工 ID", "text", { required: true }),
        field("departmentId", "管理部门 ID", "text", { required: true })
      ], "separate")
    },
    "/cms/customer/customerlist": { "新建客户": customerCreate, "编辑": customerEdit, "保存常用客户范围": customerRange },
    "/cms/customer/highSeas": { "新建客户": publicCustomerCreate, "编辑": publicCustomerEdit, "保存常用客户范围": customerRange },
    "/cms/settings/labelManagement": {
      "新增": observed("新增/编辑标签", "create", "已核对所属分类预填、标签内容最多 10 字。分类使用本机值。", labelForm, "确定"),
      "编辑": {
        ...demo("编辑标签", "edit", "其他标签页按可见列表字段演示。", tagFields),
        byTab: {
          "意向标签": observed("编辑字段", "edit", "已核对系统名称、显示名称和 5 字上限。", labelDisplayFields, "确定")
        }
      },
      "保存标签组": demo("保存标签组", "settings", "已观察保存标签组入口。按本机标签组记录保存。", [
        field("name", "标签组名称", "text", { required: true, maxLength: 50 }),
        flag("visible", "显示标签组", true)
      ], "separate")
    },
    "/cms/settings/device/deviceSetup": {
      "设备标签": deviceTag,
      "设备标签设置": deviceTag
    },
    "/cms/settings/camera-black-white": createEdit("配置应用", "编辑相机白名单应用", applicationFields),
    "/cms/settings/address-book-control": createEdit("配置应用", "编辑通讯录管控应用", applicationFields),
    "/cms/settings/messageSettings": {
      "新增消息通知人": observed("选择通知人员", "create", "已核对原后台人员选择窗。这里的候选人仅是本机样例。", [
        multi("people", "选择通知人员", staffChoices, { listKey: "姓名", required: true })
      ], "确定"),
      "编辑": demo("编辑消息通知人", "edit", "根据通知设置列表字段演示本机编辑。", messageNoticeFields)
    },
    "/cms/settings/workingGroup": {
      "新增": demo("新建工作组", "create", "已观察工作组名称与工作时间。时间段填写为本机演示规则。", [
        list("name", "工作组名称", { required: true }),
        list("workingHours", "工作时间", { required: true, placeholder: "例如 周一至周五 09:00-18:00" })
      ]),
      "编辑": demo("编辑工作组", "edit", "按已观察的工作组列表名称与时间演示编辑。", [
        list("name", "工作组名称", { required: true }),
        list("workingHours", "工作时间", { required: true, placeholder: "例如 周一至周五 09:00-18:00" })
      ])
    },
    "/cms/settings/validCallDurationSetting": {
      "增加": demo("增加有效电话时长规则", "create", "已观察增加入口。有效通话阈值与适用范围按本机演示。", [
        field("scope", "适用范围", "text", { required: true, default: "全体员工" }),
        number("seconds", "最短通话时长（秒）", { required: true, min: 1, default: 30 })
      ], "separate")
    },
    "/cms/settings/duplicateCheckSettings": {
      "保存": demo("保存客户查重设置", "settings", "已观察查重设置与剔除手机号国际区号页签。设置组合为本机演示规则。", [
        flag("enabled", "启用客户查重", true),
        flag("removeCountryCode", "剔除手机号国际区号", true)
      ], "separate")
    },
    "/cms/wechat/setting/automatictagging": {
      "新增": demo("新增聊天标签", "create", "列表显示标签名称、关键词、有效时间段与状态。", [
        list("tagName", "标签名称", { required: true }),
        textArea("keywords", "关键词", { listKey: "关键词", required: true, placeholder: "用换行或逗号分隔" }),
        list("timeRange", "有效时间段"),
        flag("enabled", "启用", true, "状态")
      ]),
      "编辑": demo("编辑聊天标签", "edit", "按已观察的聊天标签列表演示编辑。", [
        list("tagName", "标签名称", { required: true }),
        textArea("keywords", "关键词", { listKey: "关键词", required: true, placeholder: "用换行或逗号分隔" }),
        list("timeRange", "有效时间段"),
        flag("enabled", "启用", true, "状态")
      ])
    },
    "/cms/wechat/qw/archiveDashboard": {
      "会话周期设置": demo("会话周期设置", "settings", "已观察会话周期设置入口。周期值按本机规则预览。", [
        number("periodDays", "会话周期（天）", { required: true, min: 1, default: 7 }),
        flag("enabled", "启用周期设置", true)
      ], "separate")
    },
    "/cms/wechat/qw/enterprisemanage": {
      "跟进及有效沟通设置": demo("跟进及有效沟通设置", "settings", "已观察企微跟进及有效沟通设置入口。以下门槛为演示值。", [
        number("minimumMessages", "有效沟通最少员工消息数", { required: true, min: 1, default: 1 }),
        flag("requireCustomerReply", "要求客户回复", true)
      ], "separate")
    },
    "/cms/customer/aiList/prompt": {
      "新建提示词": api("新建员工提示词", "create", "设置员工提示词接口给出员工 ID 列表与提示词。页面展示员工姓名和提示词。", [
        field("userId", "员工 ID", "text", { required: true }),
        list("employeeName", "员工姓名"),
        textArea("prompt", "提示词", { listKey: "提示词", required: true })
      ]),
      "编辑": api("编辑员工提示词", "edit", "按设置员工提示词文档与已观察列表字段演示。", [
        list("employeeName", "员工姓名"),
        textArea("prompt", "提示词", { listKey: "提示词", required: true })
      ])
    },
    "/cms/settings/settingMsg": {
      "新建短信模板": observed("新建短信模板", "create", "已核对名称、签名、内容和可选使用人员，提交保存本机记录。", settingSmsFields, "提交"),
      "编辑": editFromList("编辑短信模板", settingSmsFields)
    },
    "/cms/customer/smsTemplateApply": {
      "新建短信模板": observed("新建短信模板", "create", "已核对渠道、模板标题和模板内容均为必填。渠道选项使用本机样例。", smsApplyFields, "确定"),
      "编辑": editFromList("编辑短信模板申请", smsApplyFields)
    },
    "/cms/customer/clueAccess": createEdit("新建规则", "编辑线索接入规则", [
      requiredList("name", "规则名称"),
      requiredList("platform", "广告平台"),
      list("source", "数据来源"),
      textList("description", "描述"),
      flag("enabled", "启用规则", true, "状态")
    ]),
    "/cms/customer/internalOrderApprove": createEdit("创建审批流", "编辑审批流", [
      requiredList("initiator", "发起人"),
      textList("approvalNodes", "审批节点", true),
      flag("allowDelegate", "允许代审批", false, "代审批设置")
    ]),
    "/cms/customer/internalOrderProduct": createEdit("新建商品", "编辑商品", [
      requiredList("name", "商品名称"),
      number("cost", "成本价", { required: true, listKey: "成本价", min: 0 })
    ]),
    "/cms/customer/internalOrderFieldlist": createEdit("新建字段", "编辑字段", [
      requiredList("name", "字段名称"),
      select("fieldType", "字段类型", choices("文本", "数字", "单选", "日期"), { required: true, default: "文本" }),
      flag("enabled", "启用", true, "启用"),
      flag("required", "必填", false, "必填"),
      flag("showOnMobile", "手机端展示字段", true, "手机端展示字段")
    ]),
    "/cms/settings/settingPublicSea": Object.fromEntries([["新建部门公海", "create"], ["编辑", "edit"]].map(([action, mode]) => [
      action, observed(mode === "create" ? "新建部门公海" : "编辑部门公海", mode,
        "新增与编辑入口均显示公海名称、管理员和成员。人员用本机选项演示。",
        [
          requiredList("name", "部门公海名称"),
          multi("admins", "部门公海管理员", staffChoices, { listKey: "部门公海管理员" }),
          multi("members", "部门公海成员", staffChoices, { listKey: "部门公海成员" })
        ], "确定")
    ])),
    "/cms/settings/reportSettings": {
      "保存": demo("保存客户报备设置", "settings", "已观察客户报备设置页面。报备开关与适用范围为本机演示规则。", [
        flag("enabled", "启用客户报备", true),
        field("department", "适用部门")
      ], "separate")
    },
    "/cms/settings/socialControlSwitchSettings": {
      "编辑": editFromList("编辑沟通数据上传设置", [
        requiredList("deviceMemoryRange", "设备内存区间"),
        requiredList("uploadInterval", "系统预估上传周期")
      ])
    },
    "/cms/settings/simBindingSetup": {
      "设置通知人": saveFromList("设置机卡绑定通知人", [
        requiredList("name", "通知人姓名"), telephone("phone", "手机号", { listKey: "手机号" }),
        list("department", "所属部门"), list("email", "邮箱")
      ])
    },
    "/cms/device/geofencingsetup": createEdit("新增通知人", "编辑围栏通知人", [
      requiredList("name", "姓名"), telephone("phone", "手机号", { listKey: "手机号" }),
      list("department", "所属部门"), list("email", "邮箱")
    ]),
    "/cms/device/geofencing": {
      "新建围栏": observed("新建围栏", "create", "已核对围栏新建页及星期、区域、设备与通讯规则。地图操作以本机坐标录入演示。", geofenceFields, "保存"),
      "编辑": editFromList("编辑围栏", geofenceFields)
    },
    "/cms/settings/widgetConfig": {
      "新增小组件": observed("新增小组件", "create", "已核对小组件名称、指标来源、统计范围和样式字段。指标、人员及角色下拉使用本机选项。", widgetFields, "保存"),
      "编辑": editFromList("编辑小组件", widgetFields)
    },
    "/cms/settings/unbundling": {
      "复用并创建员工": api("复用并创建员工", "create", "离职账号复用接口根据离职账号建立员工关系。本机新员工保存在独立列表。", employeeFields, "separate")
    },
    "/cms/chatworkbench/bindChannels": createEdit("新增接入", "编辑消息接入", [
      requiredList("account", "终端账号"), requiredList("channel", "消息来源"),
      list("department", "部门信息"), textList("initialReply", "初始化回复配置")
    ]),
    "/cms/chatworkbench/sidebarList": createEdit("新增侧边栏", "编辑侧边栏", sidebarFields),
    "/cms/ai/aiHub": {
      "新建对话": saveFromList("新建分析对话", [
        field("name", "对话标题", "text", { required: true }),
        textArea("question", "首条问题")
      ], "separate")
    },
    "/cms/ai/dataConfiguration": {
      "编辑": editFromList("编辑竞品配置", [requiredList("name", "竞品名"), textList("aliases", "竞品别名")])
    },
    "/cms/ai/sopRules": createEdit("新建规则", "编辑 SOP 规则", [
      requiredList("name", "规则名称"),
      requiredList("scoringMode", "评分模式"),
      list("resultLevel", "结果评级"),
      flag("deduct", "启用扣分", false, "是否启用扣分"),
      flag("enabled", "启用规则", true, "启用状态")
    ]),
    "/cms/ai/sopQualityInspectionTasks": createEdit("新建任务", "编辑质检任务", [
      requiredList("name", "任务名称"), requiredList("rule", "质检规则"),
      list("dimension", "质检维度"), list("stage", "质检阶段"), list("employeeRange", "员工范围")
    ]),
    "/cms/ai/aiRealtimeAssist": createEdit("新 增", "编辑实时沟通辅助", [requiredList("employee", "员工")]),
    "/cms/ai/analysis/knowledgeBase": createEdit("新建知识库", "编辑知识库", [
      field("name", "知识库名称", "text", { required: true }),
      textArea("description", "说明")
    ], "separate"),
    "/cms/ai/analysis/aiAgents": {
      "创建新的智能体 配置专属 AI 助手": saveFromList("创建智能体", [
        field("name", "智能体名称", "text", { required: true }),
        textArea("instructions", "助手说明")
      ], "separate")
    },
    "/cms/customer/aiList": {
      "新建AI 任务": observed("新建AI手机任务", "create", "已核对任务名称、导入/手写、选择员工与各开关。导入只保存本机文件名。", aiTaskFields, "任务保存"),
      "编辑": editFromList("编辑 AI 外呼任务", aiTaskFields)
    },
    "/cms/customer/sipOutboundTask": createEdit("+ 新建任务", "编辑 SIP 外呼任务", [
      requiredList("name", "任务名称"), requiredList("script", "话术名称"), list("source", "线索来源")
    ]),
    "/cms/customer/pacSmsTask": createEdit("+ 新建任务", "编辑群发短信任务", [
      requiredList("name", "任务名称"), requiredList("template", "短信模板"), list("source", "线索来源")
    ]),
    "/cms/customer/aiList/companyPrompt": {
      "新建": saveFromList("新建企业话术", [requiredList("filename", "文件名"), textArea("script", "话术内容", { required: true })]),
      "立即创建": saveFromList("创建企业话术", [requiredList("filename", "文件名"), textArea("script", "话术内容", { required: true })])
    },
    "/cms/customer/aiSeatList": createEdit("新建话术", "编辑 SIP 话术", [
      requiredList("name", "话术名称"), list("model", "使用模型"), list("callType", "呼叫类型"),
      textArea("script", "话术内容", { required: true })
    ]),
    "/cms/customer/OutboundBusinessConfig": {
      "编辑": demo("编辑外呼充值配置", "settings", "已观察编辑入口。本机演示仅保留预算参数。", [
        number("limit", "单月预算上限（元）", { min: 0, required: true }),
        flag("notice", "预算不足通知", true)
      ], "separate")
    },
    "/cms/wechat/livecode": createEdit("新建活码", "编辑微信活码", [
      requiredList("name", "名称"), list("assignment", "分配规则")
    ]),
    "/cms/wechatAssistantModules/welcomeLanguageSetting": createEdit("新建模版", "编辑打招呼模版", [
      requiredList("name", "模版名称"), textList("content", "内容", true), flag("enabled", "启用模版", true, "状态")
    ]),
    "/cms/wechatAssistantModules/script-library": {
      "新建分组": observed("新建素材分组", "create", "已核对分组名称必填且最多 6 字。", [
        field("name", "分组名称", "text", { required: true, maxLength: 6, placeholder: "请输入分组名称" })
      ], "确定", "separate"),
      "新建素材": observed("新建素材", "create", "已核对新建素材页，标题最多 13 字、回复内容、所属分组必填。", [
        list("title", "素材标题", { required: true, maxLength: 13, placeholder: "请输入素材标题" }),
        textArea("content", "回复内容", { required: true }),
        field("keywords", "关键词", "tags", { listKey: "关键词", placeholder: "按回车添加" }),
        select("group", "所属分组", groupChoices, { required: true, listKey: "所属分组" }),
        flag("hasValidity", "素材有效时间"),
        dateTimeList("expire", "有效期")
      ], "保存"),
      "编辑": editFromList("编辑素材", [
        list("title", "素材标题", { required: true, maxLength: 13 }),
        textArea("content", "回复内容", { required: true }),
        field("keywords", "关键词", "tags", { listKey: "关键词" }),
        select("group", "所属分组", groupChoices, { required: true, listKey: "所属分组" })
      ])
    },
    "/cms/wechatAssistantModules/auxiliaryMarketing": createEdit("新建素材", "编辑营销素材", [
      requiredList("category", "素材分类"), textList("content", "素材内容", true), list("tags", "素材标签")
    ]),
    "/cms/wechatAssistantModules/fastReply": { "新建分组": saveFromList("新建回复分组", groupFields, "separate") },
    "/cms/wechatAssistantModules/materialIndex": createEdit("新建素材", "编辑营销素材组", [
      requiredList("groupName", "素材组名称"), textList("content", "素材内容", true), list("tags", "标签")
    ]),
    "/cms/wechatAssistantModules/combinedMaterials": { "新建分组": saveFromList("新建素材中心分组", groupFields, "separate") },
    "/cms/wechatAssistantModules/article": createEdit("新建文章", "编辑文章", [
      requiredList("title", "文章标题"), textArea("content", "文章正文", { required: true })
    ])
  };

  const assistantTasks = [
    ["groupFriends", "发圈", () => [list("category", "素材分类"), textList("content", "群发内容", true), list("validPeriod", "任务有效期")]],
    ["sendMessage", "群发好友", messagingExtra],
    ["groupwechat", "群发群组", () => [requiredList("materialGroup", "素材组名称"), list("groups", "群发哪些群"), list("validPeriod", "任务有效期")]],
    ["addFriendsBatchTasks", "批量加好友", friendExtra],
    ["addFriendsBatch", "批量加客户", friendExtra],
    ["waaddfriendAbroad", "WhatsApp 批量加好友", friendExtra],
    ["wasendmsgAbroad", "WhatsApp 群发好友", messagingExtra],
    ["shortVideoTasks/1", "笔记发布", shortVideoExtra],
    ["shortVideoTasks/2", "短视频发布", shortVideoExtra],
    ["shortVideoTasks/3", "视频号发布", shortVideoExtra],
    ["tiktokContentPublish/4", "TikTok 短视频", shortVideoExtra],
    ["customerWakeup", "客户唤醒", () => [textList("content", "唤醒内容", true), list("audience", "唤醒客户条件"), list("validPeriod", "任务有效期")]],
    ["enterpriseWechatTask", "企微群发客户", () => [textList("content", "群发内容", true), list("validPeriod", "任务有效期")]],
    ["enterpriseWechatGroup", "企微群发客户群", messagingExtra],
    ["groupMember", "群成员", () => [requiredList("taskType", "任务类型"), list("validPeriod", "任务有效期")], "执行员工"],
    ["groupInformation", "群信息变更", () => [requiredList("taskType", "任务类型"), list("validPeriod", "任务有效期")], "执行员工"],
    ["groupSettings", "群设置", () => [list("validPeriod", "任务有效期")], "执行员工"],
    ["groupChat", "新建群聊", () => [requiredList("mode", "创建模式"), textList("message", "入群通知话术"), list("validPeriod", "任务有效期")], "执行员工"],
    ["customerExpansion/4", "抖音运营", () => [requiredList("industry", "拓客行业"), list("validPeriod", "任务有效期")]],
    ["customerExpansion/5", "小红书运营", () => [requiredList("industry", "拓客行业"), list("validPeriod", "任务有效期")]],
    ["socialMediaInteractionTasks/dianping", "大众点评互动", () => [list("platform", "任务平台", { default: "大众点评" })]],
    ["socialMediaInteractionTasks/bilibili", "哔哩哔哩互动", () => [list("platform", "任务平台", { default: "哔哩哔哩" })]]
  ];

  for (const [path, title, extra, assignees] of assistantTasks) {
    schemas["/cms/wechatAssistantModules/" + path] = createEdit("新建任务", "编辑" + title + "任务", groupTask(title, extra(), assignees));
  }

  window.workbenchMutationSchemas = schemas;
})();
