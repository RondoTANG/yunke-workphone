import{_ as s,C as o,o as a,c as e,j as d,a as p,E as i,a5 as u}from"./chunks/framework.BCVhNqiI.js";const y=JSON.parse('{"title":"数智员工配置查询","description":"微小助营销管理","frontmatter":{"title":"数智员工配置查询","description":"微小助营销管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/wxz/config/szyg/getConfigInfo","contentType":"application/json","request":"{\\n  \\"userId\\": \\"user_001\\"\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"查询成功\\",\\n  \\"body\\": {\\n    \\"id\\": 674,\\n    \\"userId\\": \\"00000000000000000000000000000479\\",\\n    \\"robotId\\": \\"VkBZqaZR6LC0GjWG\\",\\n    \\"robotType\\": 2,\\n    \\"robotName\\": \\"【示例】数智员工\\",\\n    \\"companyCode\\": \\"wke1p0\\",\\n    \\"departmentId\\": \\"\\",\\n    \\"source\\": 3,\\n    \\"dailyLimitSwitch\\": 1,\\n    \\"dailyLimit\\": 100,\\n    \\"workStart\\": \\"08:00\\",\\n    \\"workEnd\\": \\"18:00\\",\\n    \\"idleTime\\": 5,\\n    \\"multiSwitch\\": 0,\\n    \\"hostingFuncIds\\": \\"1,5\\",\\n    \\"isSelected\\": 0,\\n    \\"type\\": 1,\\n    \\"platform\\": \\"wechat,tiktok,xhs\\",\\n    \\"intervalTime\\": 10,\\n    \\"isForceEnable\\": 0,\\n    \\"isForceDisable\\": 0,\\n    \\"occlusionStatus\\": 0,\\n    \\"hostingFuncs\\": [\\n      {\\n        \\"id\\": 1,\\n        \\"name\\": \\"示例人员\\",\\n        \\"remark\\": \\"通过管理员下发的指定朋友圈内容，发送至微信朋友圈\\",\\n        \\"icon\\": \\"https://example.invalid/sample.png\\",\\n        \\"taskType\\": 1,\\n        \\"isCondition\\": 0,\\n        \\"taskTypeQ\\": 0,\\n        \\"isSelected\\": true\\n      },\\n      {\\n        \\"id\\": 5,\\n        \\"name\\": \\"示例人员\\",\\n        \\"remark\\": \\"通过管理员下发的指定任务，在平台中帮你去获新客户\\",\\n        \\"icon\\": \\"https://example.invalid/sample.png\\",\\n        \\"taskType\\": 16,\\n        \\"isCondition\\": 0,\\n        \\"taskTypeQ\\": 4,\\n        \\"isSelected\\": true\\n      }\\n    ],\\n    \\"libraryIds\\": [],\\n    \\"token\\": \\"\\",\\n    \\"isModify\\": true,\\n    \\"isDeleteOther\\": false,\\n    \\"status\\": 2,\\n    \\"hours\\": 0,\\n    \\"workHours\\": 0,\\n    \\"msgReplyConfigs\\": [\\n      {\\n        \\"id\\": 0,\\n        \\"configId\\": 0,\\n        \\"companyCode\\": \\"\\",\\n        \\"platform\\": 1,\\n        \\"msgType\\": \\"1\\",\\n        \\"groupSetting\\": \\"1\\",\\n        \\"receiveContentType\\": \\"1\\",\\n        \\"sendContentType\\": \\"1\\",\\n        \\"sendInterval\\": 1000,\\n        \\"occlusionStatus\\": 0,\\n        \\"groupMsgSplitMode\\": 1,\\n        \\"contextLines\\": 0\\n      },\\n      {\\n        \\"id\\": 0,\\n        \\"configId\\": 0,\\n        \\"companyCode\\": \\"\\",\\n        \\"platform\\": 2,\\n        \\"msgType\\": \\"1\\",\\n        \\"groupSetting\\": \\"1\\",\\n        \\"receiveContentType\\": \\"1\\",\\n        \\"sendContentType\\": \\"1\\",\\n        \\"sendInterval\\": 1000,\\n        \\"occlusionStatus\\": 0,\\n        \\"groupMsgSplitMode\\": 1,\\n        \\"contextLines\\": 0\\n      }\\n    ]\\n  }\\n}","failure":"{\\n  \\"code\\": 400,\\n  \\"message\\": \\"<error message>\\"\\n}"}},"headers":[],"relativePath":"reference/281.md","filePath":"reference/281.md"}'),r={name:"reference/281.md"};function q(c,t,l,h,m,v){const n=o("ApiSandbox");return a(),e("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[p("数智员工配置查询"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 微小助营销管理"),d("span",null,"采集日期 2026-11-26")],-1)),i(n),t[2]||(t[2]=u(`<div class="source-content"><div><div><div></div><div><span>高级版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/wxz/config/szyg/getConfigInfo</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>20次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>数智员工配置查询</p><p>⚠️注意控制调用频率，以免触发平台安全机制，导致接口封禁，影响业务正常使用。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>userId</td><td>String</td><td>64</td><td><span>是</span></td><td>user_001</td><td>用户ID</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;userId&quot;</span>: <span>&quot;user_001&quot;</span>
<span>}</span></pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>robotId</td><td>String</td><td>50</td><td><span>是</span></td><td>BBqpnRwMLVwIeQrn</td><td>数智员工id</td></tr><tr><td><span></span>robotName</td><td>String</td><td>50</td><td><span>是</span></td><td>辅助回复</td><td>数智员工名称</td></tr><tr><td><span></span>robotType</td><td>Number</td><td>1</td><td><span>是</span></td><td>2</td><td>机器人类型：1-自有机器人 2-云小智（默认） 3-阿里百炼</td></tr><tr><td><span></span>workStart</td><td>String</td><td>5</td><td><span>是</span></td><td>00:00</td><td>工作开始时间，格式：HH:mm</td></tr><tr><td><span></span>workEnd</td><td>String</td><td>5</td><td><span>是</span></td><td>23:00</td><td>工作结束时间，格式：HH:mm</td></tr><tr><td><span></span>idleTime</td><td>Number</td><td>3</td><td><span>是</span></td><td>5</td><td>手机闲置以下时间后自动启动托管，单位：分钟</td></tr><tr><td><span></span>multiSwitch</td><td>Number</td><td>1</td><td><span>是</span></td><td>0</td><td>多开托管开关：0-关 1-开</td></tr><tr><td><span></span>platform</td><td>String</td><td>200</td><td><span>是</span></td><td>tiktok,xhs,wechat</td><td>托管时间段回复消息的平台（支持拖动排序优先级），多个英文逗号隔开。wechat-微信 tiktok-抖音 xhs-小红书 tki-抖音国际版 ks-快手 qw-企微 whatsapp-whatsapp wechatv-微信视频号 ajk-安居客移动经纪人</td></tr><tr><td><span></span>intervalTime</td><td>Number</td><td>3</td><td><span>是</span></td><td>5</td><td>平台更新时间，单位：分钟</td></tr><tr><td><span></span>hostingFuncIds</td><td>String</td><td>200</td><td><span>是</span></td><td>0,5,6,102,101</td><td>托管执行任务id，多个英文逗号隔开</td></tr><tr><td><span></span>hostingFuncs</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>[...]</td><td>托管执行任务详情</td></tr><tr><td><span></span>id</td><td>Number</td><td>10</td><td><span>是</span></td><td>5</td><td>任务ID</td></tr><tr><td><span></span>name</td><td>String</td><td>50</td><td><span>是</span></td><td>示例人员</td><td>任务名称</td></tr><tr><td><span></span>icon</td><td>String</td><td>500</td><td><span>是</span></td><td>https://example.invalid/sample.png</td><td>任务图标</td></tr><tr><td><span></span>remark</td><td>String</td><td>200</td><td><span>是</span></td><td>通过管理员下发的指定任务，在平台中帮你去获新客户</td><td>任务描述</td></tr><tr><td><span></span>isForceEnable</td><td>Number</td><td>1</td><td>否</td><td>0</td><td>默认APP直接进入托管状态：0-否 1-是（开启后app收到通知会即刻进入托管状态，该开关仅用于本次进入托管状态；若员工手动在APP中操作托管状态，则根据员工调整为准。建议：非必要不开启）</td></tr><tr><td><span></span>isForceDisable</td><td>Number</td><td>1</td><td>否</td><td>-</td><td>是否强制关闭：0-否 1-是（强制开启和强制关闭不能同时开启）</td></tr><tr><td><span></span>isModify</td><td>Boolean</td><td>-</td><td>否</td><td>true</td><td>是否允许员工选择其他的机器人，默认：true</td></tr><tr><td><span></span>status</td><td>Number</td><td>1</td><td><span>是</span></td><td>1</td><td>状态：1-托管中 2-暂停中</td></tr><tr><td><span></span>hours</td><td>Number</td><td>10</td><td><span>是</span></td><td>10</td><td>托管时长（小时）：按小时取整计算，不足1小时按0计</td></tr><tr><td><span></span>workHours</td><td>Number</td><td>10</td><td><span>是</span></td><td>5</td><td>实际工作时长（小时）：按小时取整计算，不足1小时按0计</td></tr><tr><td><span></span>id</td><td>Number</td><td>10</td><td>否</td><td>0</td><td>配置ID</td></tr><tr><td><span></span>userId</td><td>String</td><td>32</td><td>否</td><td>-</td><td>用户内部ID</td></tr><tr><td><span></span>companyCode</td><td>String</td><td>20</td><td>否</td><td>company001</td><td>企业码</td></tr><tr><td><span></span>departmentId</td><td>String</td><td>32</td><td>否</td><td>-</td><td>部门内部ID</td></tr><tr><td><span></span>source</td><td>Number</td><td>1</td><td>否</td><td>0</td><td>来源</td></tr><tr><td><span></span>dailyLimitSwitch</td><td>Number</td><td>1</td><td>否</td><td>0</td><td>每日上限开关</td></tr><tr><td><span></span>dailyLimit</td><td>Number</td><td>10</td><td>否</td><td>0</td><td>每日上限</td></tr><tr><td><span></span>isSelected</td><td>Number</td><td>1</td><td>否</td><td>0</td><td>是否已选择</td></tr><tr><td><span></span>type</td><td>Number</td><td>1</td><td>否</td><td>0</td><td>类型</td></tr><tr><td><span></span>occlusionStatus</td><td>Number</td><td>1</td><td>否</td><td>0</td><td>快速收发遮挡状态</td></tr><tr><td><span></span>libraryIds</td><td>Array&lt;String&gt;</td><td>-</td><td>否</td><td>[]</td><td>知识库ID集合</td></tr><tr><td><span></span>msgReplyConfigs</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[]</td><td>快速收发消息回复配置</td></tr><tr><td><span></span>isDeleteOther</td><td>Boolean</td><td>-</td><td>否</td><td>false</td><td>是否删除其他配置</td></tr><tr><td><span></span>token</td><td>String</td><td>500</td><td>否</td><td>-</td><td>机器人令牌</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;查询成功&quot;,
  &quot;body&quot;: {
    &quot;id&quot;: 674,
    &quot;userId&quot;: &quot;00000000000000000000000000000479&quot;,
    &quot;robotId&quot;: &quot;VkBZqaZR6LC0GjWG&quot;,
    &quot;robotType&quot;: 2,
    &quot;robotName&quot;: &quot;【示例】数智员工&quot;,
    &quot;companyCode&quot;: &quot;wke1p0&quot;,
    &quot;departmentId&quot;: &quot;&quot;,
    &quot;source&quot;: 3,
    &quot;dailyLimitSwitch&quot;: 1,
    &quot;dailyLimit&quot;: 100,
    &quot;workStart&quot;: &quot;08:00&quot;,
    &quot;workEnd&quot;: &quot;18:00&quot;,
    &quot;idleTime&quot;: 5,
    &quot;multiSwitch&quot;: 0,
    &quot;hostingFuncIds&quot;: &quot;1,5&quot;,
    &quot;isSelected&quot;: 0,
    &quot;type&quot;: 1,
    &quot;platform&quot;: &quot;wechat,tiktok,xhs&quot;,
    &quot;intervalTime&quot;: 10,
    &quot;isForceEnable&quot;: 0,
    &quot;isForceDisable&quot;: 0,
    &quot;occlusionStatus&quot;: 0,
    &quot;hostingFuncs&quot;: [
      {
        &quot;id&quot;: 1,
        &quot;name&quot;: &quot;示例人员&quot;,
        &quot;remark&quot;: &quot;通过管理员下发的指定朋友圈内容，发送至微信朋友圈&quot;,
        &quot;icon&quot;: &quot;https://example.invalid/sample.png&quot;,
        &quot;taskType&quot;: 1,
        &quot;isCondition&quot;: 0,
        &quot;taskTypeQ&quot;: 0,
        &quot;isSelected&quot;: true
      },
      {
        &quot;id&quot;: 5,
        &quot;name&quot;: &quot;示例人员&quot;,
        &quot;remark&quot;: &quot;通过管理员下发的指定任务，在平台中帮你去获新客户&quot;,
        &quot;icon&quot;: &quot;https://example.invalid/sample.png&quot;,
        &quot;taskType&quot;: 16,
        &quot;isCondition&quot;: 0,
        &quot;taskTypeQ&quot;: 4,
        &quot;isSelected&quot;: true
      }
    ],
    &quot;libraryIds&quot;: [],
    &quot;token&quot;: &quot;&quot;,
    &quot;isModify&quot;: true,
    &quot;isDeleteOther&quot;: false,
    &quot;status&quot;: 2,
    &quot;hours&quot;: 0,
    &quot;workHours&quot;: 0,
    &quot;msgReplyConfigs&quot;: [
      {
        &quot;id&quot;: 0,
        &quot;configId&quot;: 0,
        &quot;companyCode&quot;: &quot;&quot;,
        &quot;platform&quot;: 1,
        &quot;msgType&quot;: &quot;1&quot;,
        &quot;groupSetting&quot;: &quot;1&quot;,
        &quot;receiveContentType&quot;: &quot;1&quot;,
        &quot;sendContentType&quot;: &quot;1&quot;,
        &quot;sendInterval&quot;: 1000,
        &quot;occlusionStatus&quot;: 0,
        &quot;groupMsgSplitMode&quot;: 1,
        &quot;contextLines&quot;: 0
      },
      {
        &quot;id&quot;: 0,
        &quot;configId&quot;: 0,
        &quot;companyCode&quot;: &quot;&quot;,
        &quot;platform&quot;: 2,
        &quot;msgType&quot;: &quot;1&quot;,
        &quot;groupSetting&quot;: &quot;1&quot;,
        &quot;receiveContentType&quot;: &quot;1&quot;,
        &quot;sendContentType&quot;: &quot;1&quot;,
        &quot;sendInterval&quot;: 1000,
        &quot;occlusionStatus&quot;: 0,
        &quot;groupMsgSplitMode&quot;: 1,
        &quot;contextLines&quot;: 0
      }
    ]
  }
}</pre></div></div><div><div><span></span>失败响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>400</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;&lt;error message&gt;&quot;</span>
<span>}</span></pre></div></div></div></section><section><h2 id="section-10">示例代码<a class="header-anchor" href="#section-10" aria-label="本节链接"></a></h2><div><div><div><div><span>cURL</span><span>Node.js</span><span>Python</span><span>Java</span><span>PHP</span><span>Go</span></div></div><div><span><span></span>复制</span></div></div><pre># V3 接口(签名 + 整包 AES 加密)：sign = md5(signKey + companyCode + userId + timestamp)，请求头用 userId；body 需 AES-128-ECB-PKCS5 加密(密钥 = md5(companyCode+signKey+userId+timestamp) 的 hex 解码 16 字节，密文 URL-safe Base64 无填充)，POST 封装为 {<span>&quot;reqCipherBody&quot;</span>:<span>&quot;&lt;密文&gt;&quot;</span>}，GET 密文放 query 参数 reqCipherBody，并加头 X-Request-Encrypted: true。multipart/form-data 例外：明文表单发送，不加密、不加该头。请替换占位符。
# 响应处理：当响应头 X-Request-Encrypted: true 时，响应 JSON 的 body 字段为密文(AES-128-ECB-PKCS5，同一密钥)，解密后替换原字段；其余字段为明文。
# 加密示例中的 sign 与密文均为占位，需替换实际值后运行；可先用文档页「在线调试」验证签名与加密口径。
# 依赖: openssl、md5sum(coreutils)。macOS 无 md5sum 可改用 \`md5 <span>-q</span>\`；base64 已统一 \`tr <span>-d</span> <span>&#39;\\n&#39;</span>\` 兜底换行差异。
COMPANY_CODE=<span>&quot;&lt;your_company_code&gt;&quot;</span>
USER_ID=<span>&quot;&lt;your_user_id&gt;&quot;</span>
SIGN_KEY=<span>&quot;&lt;your_sign_key&gt;&quot;</span>
# 毫秒时间戳:POSIX 算术,macOS/GNU date 通用(如需精确毫秒且确认 GNU 环境,可改 date +%s%3N)
TIMESTAMP=$(($(date +%s) * 1000))
SIGN=$(printf <span>&#39;%s&#39;</span> <span>&quot;\${SIGN_KEY}\${COMPANY_CODE}\${USER_ID}\${TIMESTAMP}&quot;</span> | md5sum | awk <span>&#39;{print $1}&#39;</span>)
AES_KEY=$(printf <span>&#39;%s&#39;</span> <span>&quot;\${COMPANY_CODE}\${SIGN_KEY}\${USER_ID}\${TIMESTAMP}&quot;</span> | md5sum | awk <span>&#39;{print $1}&#39;</span>)
PLAIN=<span>&#39;{&quot;userId&quot;:&quot;user_001&quot;}&#39;</span>
CIPHER=$(printf <span>&#39;%s&#39;</span> <span>&quot;$PLAIN&quot;</span> | openssl enc -aes-128-ecb <span>-K</span> <span>&quot;$AES_KEY&quot;</span> -nosalt | base64 | tr <span>-d</span> <span>&#39;\\n&#39;</span> | tr <span>&#39;+/&#39;</span> <span>&#39;-_&#39;</span> | tr <span>-d</span> <span>&#39;=&#39;</span>)
BODY=<span>&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;</span>

curl <span>-X</span> POST <span>&#39;https://open2.yunkecn.com/open/v3/wxz/config/szyg/getConfigInfo&#39;</span> <span>\\</span>
  <span>-H</span> <span>&quot;X-Request-Encrypted: true&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;company: \${COMPANY_CODE}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;userId: \${USER_ID}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;timestamp: \${TIMESTAMP}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;sign: \${SIGN}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;Content-Type: application/json&quot;</span> <span>\\</span>
  <span>-d</span> <span>&quot;$BODY&quot;</span></pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const S=s(r,[["render",q]]);export{y as __pageData,S as default};
