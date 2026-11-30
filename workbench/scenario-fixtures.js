"use strict";

(() => {
  const scenarioSamples = {
    "home/adPlatformAnalysis": [["抖音广告", "38 条线索 · 19 条已跟进"], ["微信广告", "24 条线索 · 15 条已跟进"], ["搜索推广", "16 条线索 · 9 条已跟进"]],
    "home/marketAdPlatformAnalysis": [["试驾周末场", "抖音广告 · 28 条线索 · 12 条到店意向"], ["城市车展", "微信广告 · 18 条线索 · 9 条到店意向"]],
    "customer/adMarketingPlatform": [["抖音广告", "品牌推广 · 已连接 · 11/26 09:20 同步"], ["微信广告", "试驾活动 · 连接待确认"]],
    "customer/groupCall": [["周末试驾邀约", "城东展厅 · 计划联系 36 人 · 进行中"], ["报价后回访", "城西展厅 · 计划联系 24 人 · 待开始"]],
    "customer/salesRecording": [["展厅接待", "城东展厅 · 客户关注后备箱空间 · 8 分 18 秒"], ["试驾前说明", "城西展厅 · 介绍安全辅助 · 5 分 37 秒"]],
    "customer/commonCall": [["SIP 外呼", "城东展厅 · 3 条使用中线路"], ["双向外呼", "东区线索中心 · 2 条使用中线路"]],
    "customer/numberCleaning": [["试驾名单", "待检测 42 个 · 历史批次 D-16"], ["车展名单", "已检测 31 个 · 坏号 3 个"]],
    "anitComplaint": [["外呼集中度", "同一客户单日 2 次回访提醒"], ["主动退出联系", "客户表示无需联系后停止营销外呼"]],
    "customer/numberAuthentication": [["运营服务外呼", "号码尾号 0612 · 已提交"], ["门店交付热线", "号码尾号 1726 · 可使用"]],
    "customer/dataCompletion": [["试驾线索回补", "客户标签及来源字段 · 26 条待确认"], ["车展名单校对", "所属门店字段 · 15 条已补齐"]],
    "customer/flashMessage": [["试驾到店提醒", "模板内容包括预约门店、时段和取消入口"], ["预约确认提醒", "模板使用在顾问确认客户预约后"]],
    "customer/internalOrderStatistics": [["东区事业部", "32 笔下单 · 24 笔成交"], ["西区事业部", "25 笔下单 · 19 笔成交"]],
    "settings/customCustomers": [["试驾意向", "选项 · 未确认 / 有意向 / 已预约"], ["预约到店时间", "日期时间 · 由负责顾问填写"]],
    "settings/duplicateCheckSettings": [["统一手机号格式", "同一区号下的手机号统一比较"], ["重复线索处理", "保留已分配的负责顾问"]],
    "settings/settingTeam": [["客户协作", "协作人可写跟进记录"], ["重复导入", "待确认记录交给部门主管复查"]],
    "settings/customerDealSetting": [["成交认定", "运营示例采用已确认订单状态"], ["成交后跟进", "向门店交付组提供接待信息"]],
    "wechat/communication/index": [["企业微信联系", "可查看好友、群聊以及语音入口"], ["个人微信联系", "可查看好友增长与语音统计"], ["电话沟通", "可查通话和摘要归属"]],
    "wechat/dataRetention/index": [["国内 APP 同步", "企业微信私聊 · 归档样例可查"], ["海外 APP 同步", "归档服务待配置"], ["邮箱留存", "已绑定示例企业邮箱"]],
    "ai/qualityInspection/setting/wechat": [["夸大承诺", "金融审批承诺、未确认交车时间"], ["不当用语", "按企微聊天及微信语音分别检查"]],
    "settings/duplicateFriendAlert": [["同客户多顾问接待", "提示已有跟进人"], ["客户重新添加", "在原顾问信息可见时展示负责部门"]],
    "settings/wechatAutoRefSetting": [["企微客户自动关联", "优先使用绑定的客户标识"], ["匹配结果核对", "手机号一致时作为人工复核候选"]],
    "ai/aiHub": [["最近问答 · 周末试驾", "城东门店邀约回复率较高，客户更常问上午档期"], ["复盘 · 顾问沟通", "典型分歧是报价有效期和到店交通"]],
    "ai/aiDashboard": [["沟通分析量", "本周 183 条 · 较上周增加 16%"], ["试驾相关问题", "27 条 · 主要是时间、驾照和门店地址"], ["质检复核", "4 条待人工复核"]],
    "ai/salesScripts": [["邀约时间确认", "可以为您预留周六上午或日下午。您看哪个时段方便？"], ["报价澄清", "我先帮您确认车型、金融方案和优惠适用条件。"]],
    "ai/customerDimensionResult": [["客户 C-712 · 试驾待确认", "意向中高 · 关注儿童座椅空间"], ["客户 C-735 · 已反馈报价", "意向中 · 关注车贷首付和月供"]],
    "ai/aiSettings": [["电话录音 AI 分析", "开启 · 运营部"], ["企微聊天 AI 分析", "开启 · 城东展厅、城西展厅"], ["现场录音 AI 分析", "待分配质检组"]],
    "ai/qualityInspection/setting": [["身份与授权", "个人信息披露 · 需人工确认"], ["邀约质量", "试驾时间窗口、门店地址和取消方式"]],
    "ai/analysis/knowledgeBase": [["试驾服务知识", "32 篇 · 最近更新 11/25"], ["车型配置与报价", "48 篇 · 最近更新 11/24"]],
    "ai/analysis/aiAgents": [["试驾运营助手", "回答档期、车型和到店预约问题"], ["质检复核助手", "定位摘要中的承诺、疑问和待确认项"]],
    "customer/takeOver": [["东区线索中心", "EMP-329 · 未接通场景待接管"], ["城西展厅", "EMP-314 · 试驾预约待坐席确认"]],
    "customer/pushConfig": [["试驾进度通知", "模板通知 · 等待公众号绑定"], ["回访结果通知", "已启用 · 仅发给负责运营人员"]],
    "customer/OutboundBusinessConfig": [["东区外呼部门", "余额可用 · 剩余 248 分钟"], ["西区交付回访", "余量提醒 · 剩余 36 分钟"]],
    "wechatAssistantModules/board/wxz": [["群发好友", "本周触达 62 人 · 回复 21 人"], ["批量加好友", "发起 43 人 · 通过 28 人"], ["发圈", "已发送 6 条 · 3 个员工账号"]],
    "wechatAssistantModules/board/qywx": [["企微好友触达", "本周触达 87 人 · 回复 36 人"], ["群消息任务", "完成 4 批 · 2 批待执行"]],
    "wechatAssistantModules/functionPermission": [["精准人脉", "授权东区与西区门店"], ["AI 辅助", "授权质检组与运营中心"]],
    "wechatAssistantModules/operatingFrequency": [["主动加好友", "每日 15 次 · 同一员工"], ["群发消息", "上午与下午各 1 批"], ["AI 辅助点数", "每员工每日 50 点"]],
    "wechatAssistantModules/employeeComparison": [["托管员工", "城东展厅 · 销售顾问"], ["生效窗口", "09:00–18:00 · 低峰期启动"], ["渠道优先级", "企微私聊 → 个微"]],
    "ai/knowledgeBase": [["车型与试驾知识库", "28 篇 · 门店客服场景"], ["交付常见问题", "16 篇 · 交付专员场景"]],
    "settings/device/deviceManagement": [["数据保护", "文件外传控制 · 开启"], ["网络与连接控制", "蓝牙传输 · 待审批"], ["通讯管理", "未接来电提醒 · 开启"]],
    "settings/device/phoneManagement": [["企业微信", "允许使用 · 企业必备"], ["手机相册", "受控使用 · 上传需授权"]],
    "settings/watermarkCamera": [["展厅接待拍照", "添加拍摄时间与部门水印"], ["交车资料拍照", "仅允许图片随交付记录上传"]],
    "settings/workbench-startup": [["城东门店启动页", "面向销售顾问 · 预约与接待提醒"], ["交付工作台", "面向交付专员 · 检查单和到店时段"]],
    "settings/device/outboundAdd": [["工作时段", "09:00–18:30 · 允许外呼"], ["连续拨打提醒", "同号码短时间内多次拨打提醒"]],
    "settings/device/preventTitle": [["发送节奏", "分批触达，避开高峰期"], ["账户异常提醒", "通知所属部门管理员复核"]],
    "settings/device/phoneSetup": [["关联可见性", "员工可以看自己负责的客户状态"], ["客户时间轴", "门店主管可看本部门轨迹"]],
    "settings/device/mobileRiskControl": [["通话记录上传", "开启 · 直属门店"], ["短信记录上传", "开启 · 仅保存脱敏摘要"], ["系统拨号盘", "设备管理员按部门配置"]],
    "wechatAssistantModules/device/appContraband": [["审批包过", "金融承诺 · 已启用"], ["保证当天提车", "交付承诺 · 待管理员复核"]],
    "wechatAssistantModules/device/appBehaviorSettings": [["客户数据外传", "禁止 · 所有工作设备"], ["设备解绑", "需设备管理员确认"]],
    "settings/productList": [["企业沟通留存", "运营中心 · 已开通"], ["语音转写", "试点门店 · 使用条件待确认"]],
    "settings/reportSettings": [["试驾报备", "提交预约门店和预约时间"], ["重复报备", "补充上一次跟进记录"]],
    "settings/validCallDurationSetting": [["有效呼入", "演示按 30 秒统计"], ["有效呼出", "演示按 30 秒统计"]],
    "settings/security": [["后台登录", "需要二次验证"], ["客户信息", "门店列表显示脱敏手机号"]],
    "settings/openApplication": [["通话同步", "只读范围 · 测试凭据待申请"], ["员工组织同步", "只读范围 · 样例参数 owner=tenant"]],
    "settings/device/infoDesensitizationConfig": [["员工手机号", "列表显示 000****6301"], ["客户手机号", "导出时保留尾号和客户键"]],
    "chatworkbench/rpaIntelligentAssistant": [["顾问跟进助手", "提醒本周未回复的试驾邀约"], ["交付提醒助手", "汇总今日到店和待确认档期"]]
  };

  const acquisitionSamples = {
    "通用搜索": [["星原汽车生活馆", "汽车服务 · 城东商圈 · 待联系"], ["澄川新能源体验厅", "整车销售 · 西区商圈 · 线索待核对"]],
    "高级筛选": [["城东 · 汽车销售", "门店 8 家 · 已排除重复线索 2 条"], ["城西 · 交付服务", "售后服务点 5 家 · 1 家待人工核实"]],
    "精准获客": [["车展试驾意向", "合作来源 · 权属待确认 · 17 条"], ["交付咨询转介", "活动渠道 · 9 条待分配"]],
    "地图获客": [["城东汽车城", "展厅 6 家 · 样例半径 3 公里"], ["西区服务聚集点", "服务站 4 家 · 样例半径 5 公里"]],
    "批量查询": [["十一月活动名单", "查询 24 家 · 成功 22 家 · 2 家待核对"], ["门店联系人复查", "查询 15 家 · 11 家已更新"]]
  };

  function tabFocus(tab, title) {
    if (!tab || tab === title) return "";
    if (/离线|异常|禁用|过期|删除/.test(tab)) return "检查对象、最近状态及归属人";
    if (/待|未|沉默/.test(tab)) return "检查待跟进对象与下次处理时间";
    if (/新增|导入|接收/.test(tab)) return "检查新增来源、发生时间与归属部门";
    if (/权限|设置|规则/.test(tab)) return "检查配置范围、负责人和启用状态";
    if (/量|时长|率|统计|汇总/.test(tab)) return "比较有效日期内的分组结果";
    return "查看当前分类下的业务记录";
  }

  function panels(path, title, tab = "", context = {}) {
    const key = path.replace(/^\/cms\//, "");
    const preset = scenarioSamples[key] || acquisitionSamples[title];
    const focus = tabFocus(tab, title);
    if (preset) return {
      title: tab && tab !== title ? tab + " · 场景样例" : title + " · 场景样例",
      rows: focus ? [[tab, focus], ...preset] : preset
    };
    const label = tab || title;
    const headings = (context.headings || []).slice(0, 3);
    return {
      title: label + " · 场景样例",
      rows: [[label, focus || "查看关联部门、员工或业务对象"], ...headings.map((heading, index) => [
        heading.replace(/\d+\s*项/g, "待核对项"), ["东区事业部 · 计划复查 3 条", "城西展厅 · 顾问已处理 7 条", "运营中心 · 下一次复查 11/28"][index]
      ]), ["城东展厅", "顾问已跟进 · 试驾安排待客户确认"], ["城西展厅", "主管已核对 · 等待交付时段更新"]].slice(0, 4)
    };
  }

  const choices = [
    [/类型|分类/, ["重点联系", "试驾预约", "交付跟进"]],
    [/渠道|平台|来源/, ["企微私聊", "电话回访", "门店活动", "工作手机"]],
    [/角色/, ["销售顾问", "部门管理员", "运营专员"]],
    [/地域|地区|省份|城市/, ["城东片区", "城西片区", "中心商圈"]],
    [/岗位|职位|职务/, ["销售顾问", "线索专员", "交付专员", "门店主管"]],
    [/性别/, ["女", "男", "未设置"]],
    [/邮箱/, ["employee6401@example.invalid", "employee6402@example.invalid", "employee6403@example.invalid"]],
    [/结果|进度|阶段/, ["已确认试驾预约", "报价后待回访", "已分配跟进人", "接待环节待核对"]],
    [/提问|问题|需求|意向/, ["希望预约周末试驾", "希望了解金融方案", "想比较车型及续航"]],
    [/备注|描述|内容|详情/, ["客户已查看试驾时间", "顾问需补发门店地址", "主管已记录复核情况"]],
    [/版本/, ["v2.4.1", "v2.4.0", "v2.3.8"]],
    [/标签|关键词|敏感词/, ["试驾预约", "报价复核", "门店接待"]],
    [/角色|权限|范围/, ["全部工作组", "本部门", "直属门店"]],
    [/配置|参数|规则|策略/, ["按门店配置", "员工账号验证", "最近七日有效"]],
    [/是|开关|启用/, ["开启", "关闭", "开启"]],
    [/原因|理由/, ["等待客户确认时间", "负责顾问需要复核", "客户请求稍后回访"]]
  ];

  const workApps = ["企业微信", "微信", "电话", "工作手机", "企业邮箱", "相机", "地图导航", "文件管理"];
  const ips = ["192.0.2.", "198.51.100.", "203.0.113."];
  const domains = ["crm", "archive", "workbench", "support", "call", "reports"];

  function tableFieldValue(label, row, index, path) {
    const app = workApps[index % workApps.length];
    const appUsers = 6 + index * 7 % 32;
    const averageMinutes = 12 + index * 3 % 42;
    const direct = {
      "IP": () => ips[index % ips.length] + (12 + index),
      "域名": () => domains[index % domains.length] + "-demo.example.invalid",
      "应用名称": () => app,
      "应用包名": () => "invalid.example.workapp" + (index + 1),
      "应用使用人数": () => appUsers,
      "应用平均使用时长": () => averageMinutes + " 分钟",
      "应用累计使用时长": () => averageMinutes * appUsers + " 分钟",
      "是否支持扫一扫功能": () => index % 4 === 0 ? "是" : "否",
      "总呼出电话量/时长": () => Math.ceil(row.callCount * .72) + " 通 / " + row.callDuration,
      "总呼入电话量/时长": () => Math.floor(row.callCount * .28) + " 通 / " + (5 + index * 2) + " 分钟",
      "未接来电": () => 1 + index % 4,
      "操作": () => ["新建订单", "变更订单状态", "导出订单列表"][index % 3]
    }[label];
    if (direct) return direct();
    if (/\/settings\/device\/ipNameList/.test(path) && label === "名称") {
      return ["访问网关", "通话存档入口", "设备运维服务", "数据看板入口"][index % 4] + (index >= 4 ? " " + Math.floor(index / 4 + 1) : "");
    }
    if (/\/home\/workloadStatistics/.test(path)) {
      if (label === "部门人数") return 6 + index * 2;
      if (label === "排名") return index + 1;
      if (label === "数值") return Math.max(18, 127 - index * 7);
      if (label === "平均完成率") return Math.max(60, 96 - index * 2.7).toFixed(1) + "%";
    }
    return undefined;
  }

  function fieldValue(label, row, index, title, path) {
    if (/金额|价格|费用|余额/.test(label)) return "¥" + (Math.round(1900 + index * 23) / 10).toFixed(2);
    if (/文件|链接|附件|包名/.test(label)) return "工作记录-" + String(31 + index) + (/链接/.test(label) ? "（内网示例）" : ".csv");
    if (/批次|编号|序列|(^|[^a-z])id$/i.test(label)) return (path.includes("/device/") ? "DEV-" : "REC-") + (740 + index);
    if (/成功|失败|未呼|已呼|总量|人次|总数|总计|触达|数量|小计|部门人数/.test(label)) return 6 + index * 3 % 34;
    if (/名称|标题|任务|项目|套餐|产品|方案|类别/.test(label)) {
      const prefixes = /设备|手机|应用/.test(title) ? ["城东终端", "外呼工作机", "交付终端"] :
        /外呼|通话/.test(title) ? ["试驾邀约", "报价回访", "车展线索回拨"] :
          /知识|助手|素材|话术/.test(title) ? ["周末试驾问答", "门店接待指引", "交付提醒"] :
            ["门店接待", "试驾跟进", "交付协作"];
      return prefixes[index % prefixes.length] + (index >= prefixes.length ? " · " + (Math.floor(index / prefixes.length) + 1) + " 组" : "");
    }
    const match = choices.find(([pattern]) => pattern.test(label));
    if (match) return match[1][index % match[1].length];
    if (/有效|完成|实时|当前/.test(label)) return ["生效中", "待复核", "已确认"][index % 3];
    return [row.department + "已登记", row.store + "跟进中", "运营组待复核"][index % 3];
  }

  function chartMetric(title, row) {
    if (/时长/.test(title)) return ["分钟", parseInt(row.callDuration, 10) || 0];
    if (/接通/.test(title)) return ["通", row.connected];
    if (/电话|外呼|呼入|通话量/.test(title)) return ["通", row.callCount];
    if (/好友|新增客户|线索/.test(title)) return ["人次", row.friendCount];
    if (/客户|跟进|员工|沟通|咨询/.test(title)) return ["人次", row.communicationCount];
    if (/设备|应用|绘制/.test(title)) return ["部", row.network === "在线" ? 1 : 0];
    if (/风险|敏感/.test(title)) return ["次", row.seq % 5 + 1];
    return ["条", row.messageCount];
  }

  const desktopSearch = {
    "/cms/customer/customerlist": {
      command: "高级筛选", mode: "inline", fields: [
        ["搜索字段", "customerSearch", "text"], ["创建人", "recordCreator"], ["沟通阶段", "communicationStage"],
        ["号码清洗状态", "cleaningStatus"], ["修改人", "recordEditor"], ["协作人", "cooperator"],
        ["修改时间", "updatedAt", "range"], ["电话结果", "phoneResult"], ["生日", "birthDay", "date"],
        ["创建时间", "createdAt", "range"], ["最后一次沟通时间", "lastMessageAt", "range"],
        ["跟进人", "employee"], ["数据来源", "customerSource"], ["拨打状态", "dialState"], ["号码归属地", "phoneRegion"],
        ["通话时长", "callLength"], ["有效外呼次数", "outboundTimes"], ["累计拨打次数", "dialTimes"],
        ["电话联系情况", "phoneContact"], ["变更时间", "updatedAt", "range"], ["分配时间", "assignedAt", "range"],
        ["第一次打电话时间", "firstCallAt", "range"], ["客户备注", "remark", "text"], ["电话备注", "callRemark", "text"],
        ["下次沟通时间", "nextContact", "range"], ["微信添加状态", "wechatAdded"], ["企微添加状态", "wecomAdded"],
        ["分配电话任务状态", "taskAssigned"], ["所属部门", "department"], ["未跟进天数", "daysWithout"],
        ["客户标签", "customerTag"], ["跟进记录", "followUpText", "text"], ["防封检测状态", "riskCheck"],
        ["职位", "roleName"], ["客户意向", "intention"], ["流失风险", "lossRisk"], ["员工情绪", "staffEmotion"],
        ["沟通关键词", "talkKeyword"], ["客户情绪", "customerEmotion"], ["关注竞品", "competitor"],
        ["战败原因", "lostReason"], ["AI客户标签", "aiTag"], ["车型", "vehicle", "text"]
      ]
    },
    "/cms/customer/callHistory": {
      command: "高级搜索", mode: "dialog", fields: [
        ["最后一次通话时间", "callAt", "range"], ["呼入/呼出", "direction"], ["跟进人", "followUpOwner"], ["通话人", "employee"],
        ["接通状态", "state"], ["电话结果", "phoneResult"], ["电话标签", "tag"], ["沟通进度", "callProgress"],
        ["所属部门", "department"], ["已接通录音是否上传", "connectedUploaded"], ["未接通录音是否上传", "missedUploaded"],
        ["通话方式", "callType"], ["主叫号码", "callingNumber", "text"], ["离职员工", "staffDeparture"],
        ["AI分析", "analysisStatus"], ["挂断方式", "hangUpBy"], ["电话备注", "callRemark", "text"], ["外呼方式", "outboundType"],
        ["AI外呼通话状态", "aiCallState"], ["客户创建时间", "createdAt", "range"]
      ]
    }
  };

  const pick = (values, index) => values[index % values.length];
  function decorateAdvancedRow(path, row, index) {
    if (path === "/cms/customer/callHistory") {
      const answered = row.state === "已接通";
      const outboundType = pick(["手动外呼", "AI外呼", "任务外呼"], index);
      return {
        ...row, followUpOwner: row.employee, phoneResult: row.callDetail?.result || "待处理",
        callProgress: row.callDetail?.progress || "待跟进", callRemark: row.callDetail?.remark || "等待补充备注",
        connectedUploaded: answered && row.recordingStatus === "可试听" ? "已上传" : "未上传",
        missedUploaded: !answered && row.recordingStatus === "可试听" ? "已上传" : "未上传",
        callingNumber: row.direction === "呼入" ? row.phoneMasked : "000****" + (7601 + index),
        staffDeparture: index % 7 === 2 ? "是" : "否",
        hangUpBy: pick(["员工挂断", "客户挂断", "系统结束"], index), outboundType,
        aiCallState: outboundType === "AI外呼" ? row.state : "未参与AI外呼", createdAt: row.addedAt
      };
    }
    if (path !== "/cms/customer/customerlist") return row;
    const communicationStage = pick(["待首次联系", "方案沟通", "已邀约试驾", "到店跟进"], index);
    const phoneResult = pick(["已接通", "无人接听", "预约回电", "需再次确认"], index);
    const wechatAdded = pick(["已添加", "未添加", "申请中"], index);
    const wecomAdded = pick(["已添加", "未添加", "申请中", "已删除"], index);
    const intention = pick(["高", "中", "低", "待判断"], index);
    const lossRisk = pick(["低", "中", "高"], index);
    const customerSource = pick(["车展活动", "广告线索", "到店登记", "客户转介绍"], index);
    const callRemark = pick(["客户希望周末到店", "待回访确认车型", "请补发试驾门店地址"], index);
    const createdAt = row.addedAt;
    return {
      ...row, recordCreator: pick([row.employee, "运营分配"], index),
      recordEditor: pick([row.employee, "门店主管"], index), cooperator: pick(["交付专员", "线索专员", "门店主管"], index),
      communicationStage, cleaningStatus: pick(["号码可用", "待检测", "状态待核对"], index),
      phoneResult, birthDay: "1990-06-" + String(10 + index), createdAt, customerSource,
      dialState: pick(["已拨打", "未拨打", "已回拨"], index), phoneRegion: pick(["广东", "浙江", "江苏", "四川"], index),
      callLength: pick(["0–30秒", "30秒–1分钟", "1–5分钟", "5分钟以上"], index),
      outboundTimes: String(index % 5 + 1), dialTimes: String(index % 5 + 2),
      phoneContact: pick(["已联系", "暂未联系", "需要回访"], index),
      updatedAt: row.lastMessageAt, assignedAt: createdAt, firstCallAt: row.callAt,
      nextContact: "2026-11-" + String(26 + index % 4) + " 10:30", callRemark, wechatAdded, wecomAdded,
      taskAssigned: pick(["已分配", "未分配"], index), daysWithout: String(index % 8 + 1),
      customerTag: row.remark, followUpText: pick(["已发送车型配置和试驾说明", "客户看过报价，约下周回访", "销售已回复交付问题"], index),
      riskCheck: pick(["正常", "待复核"], index), roleName: pick(["个人客户", "企业采购", "家庭用车"], index),
      intention, lossRisk, staffEmotion: pick(["积极", "平稳", "需复核"], index),
      talkKeyword: pick(["试驾", "价格与权益", "预约到店", "交付时间"], index),
      customerEmotion: pick(["积极", "平稳", "犹豫"], index),
      competitor: pick(["澄川 E1", "明岳 S6", "暂无"], index), lostReason: pick(["报价考虑中", "车型不匹配", "暂缓购买"], index),
      aiTag: pick(["试驾关注", "报价沟通", "等交付信息"], index),
      vehicle: pick(["星原 R5", "星原 E7", "星原 L9"], index), customerSearch: row.customer + " " + row.phoneMasked,
      displayFields: {
        ...row.displayFields, "沟通阶段": communicationStage, "电话结果": phoneResult, "添加微信状态": wechatAdded,
        "企微添加状态": wecomAdded, "客户意向": intention, "流失风险": lossRisk, "数据来源": customerSource,
        "创建时间": createdAt, "电话备注": callRemark, "所属部门": row.department, "跟进人": row.employee
      }
    };
  }

  function advancedFilters(path) {
    const spec = desktopSearch[path];
    if (!spec) return null;
    const fields = spec.fields.flatMap(([label, field, mode], index) => {
      const key = "advanced-" + index;
      if (mode === "range") return ["start", "end"].map((edge) => {
        const boundary = edge === "start" ? "开始日期" : "结束日期";
        return { key: key + "-" + edge, type: "date", label: boundary, placeholder: boundary, field, range: key, edge, scopeLabel: label };
      });
      const type = mode === "date" ? "date" : mode === "text" ? "search" : "select";
      return { key, field, label, placeholder: label, type, match: type === "select" ? "exact" : type === "date" ? "date" : "text" };
    });
    return { command: spec.command, mode: spec.mode, fields };
  }

  window.workbenchScenarios = { panels, fieldValue, chartMetric, tableFieldValue, advancedFilters, decorateAdvancedRow };
})();
