import{_ as n,C as e,o as a,c as s,j as d,a as u,E as r,a5 as i}from"./chunks/framework.BCVhNqiI.js";const b=JSON.parse('{"title":"SIP外呼任务-创建","description":"SIP外呼任务","frontmatter":{"title":"SIP外呼任务-创建","description":"SIP外呼任务","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/aiCallOut/sip/task/add","contentType":"application/json","request":"{\\n  \\"taskName\\": \\"九月售前外呼任务\\",\\n  \\"scriptId\\": \\"8f2c…3b4c\\",\\n  \\"lineId\\": \\"route001\\",\\n  \\"voiceId\\": \\"zh_female_calm\\",\\n  \\"startMode\\": 1,\\n  \\"weekDay\\": \\"1,2,3,4,5\\",\\n  \\"dialTimeRuleList\\": [\\n    {\\n      \\"startTime\\": \\"09:00:00\\",\\n      \\"endTime\\": \\"12:00:00\\"\\n    }\\n  ],\\n  \\"taskConcurrentNum\\": 5,\\n  \\"autoDeduplicate\\": 1,\\n  \\"clueTransferType\\": 0,\\n  \\"forceClueTransfer\\": 0,\\n  \\"clueAllocateList\\": [\\n    {\\n      \\"clueType\\": 1,\\n      \\"seasType\\": 2,\\n      \\"userId\\": \\"demo-record-1026\\"\\n    }\\n  ],\\n  \\"taskDesc\\": \\"九月第一批售前线索\\",\\n  \\"remark\\": \\"-\\",\\n  \\"customerSource\\": 0,\\n  \\"intentionTemplateId\\": 1001,\\n  \\"execlDataList\\": [\\n    {\\n      \\"customerName\\": \\"张三\\",\\n      \\"cellphone\\": \\"13800000000\\",\\n      \\"customerCompany\\": \\"客户科技公司\\",\\n      \\"position\\": \\"销售总监\\",\\n      \\"otherInfo\\": \\"之前咨询过CRM价格\\",\\n      \\"additionalNotes\\": \\"-\\"\\n    }\\n  ],\\n  \\"webhookConfig\\": {\\n    \\"platform\\": 1,\\n    \\"webhookUrl\\": \\"https://example.invalid/resource\\",\\n    \\"signSecret\\": \\"-\\",\\n    \\"notifyClueTypes\\": [\\n      \\"[1,9]\\"\\n    ]\\n  }\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"操作成功\\",\\n  \\"body\\": {\\n    \\"taskId\\": \\"0000000000000000000000000000042c\\",\\n    \\"count\\": 2\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/133.md","filePath":"reference/133.md"}'),p={name:"reference/133.md"};function q(c,t,l,h,m,v){const o=e("ApiSandbox");return a(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[u("SIP外呼任务-创建"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / AI外呼管理 / SIP外呼任务"),d("span",null,"采集日期 2026-11-26")],-1)),r(o),t[2]||(t[2]=i(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/aiCallOut/sip/task/add</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>无限制</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>创建 SIP 外呼任务，含企业余额校验，产品授权校验</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>taskName</td><td>String</td><td>64</td><td><span>是</span></td><td>九月售前外呼任务</td><td>任务名称</td></tr><tr><td><span></span>scriptId</td><td>String</td><td>32</td><td><span>是</span></td><td>8f2c…3b4c</td><td>话术ID（/sip/script/add返回的坐席ID）</td></tr><tr><td><span></span>lineId</td><td>String</td><td>32</td><td><span>是</span></td><td>route001</td><td>外呼线路ID（/sip/route/list返回的线路ID）</td></tr><tr><td><span></span>voiceId</td><td>String</td><td>64</td><td><span>是</span></td><td>zh_female_calm</td><td>音色ID（/sip/voice/list返回的voiceKey）</td></tr><tr><td><span></span>startMode</td><td>Number</td><td>1</td><td><span>是</span></td><td>1</td><td>启动方式：1=自动启动（创建即执行），2=手动启动（创建后暂停，经updateStatus启动）</td></tr><tr><td><span></span>weekDay</td><td>String</td><td>32</td><td><span>是</span></td><td>1,2,3,4,5</td><td>允许外呼的星期（必填，逗号分隔：1-7，如1,2,3,4,5表示周一至周五）</td></tr><tr><td><span></span>dialTimeRuleList</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>-</td><td>拨号时间段规则（必填，仅在规则时间段内外呼）</td></tr><tr><td><span></span>startTime</td><td>String</td><td>8</td><td>否</td><td>09:00:00</td><td>开始时间（HH:mm:ss）</td></tr><tr><td><span></span>endTime</td><td>String</td><td>8</td><td>否</td><td>12:00:00</td><td>结束时间（HH:mm:ss）</td></tr><tr><td><span></span>taskConcurrentNum</td><td>Number</td><td>3</td><td>否</td><td>5</td><td>任务并发数：传入时须大于0且不超过企业最大并发（见concurrentLimit接口）；不传表示不限</td></tr><tr><td><span></span>autoDeduplicate</td><td>Number</td><td>1</td><td>否</td><td>1</td><td>是否自动去重：0=否，1=是</td></tr><tr><td><span></span>clueTransferType</td><td>Number</td><td>1</td><td>否</td><td>0</td><td>线索流转类型：0=不流转（默认），1=未领取号码保存为客户统一流入公海，2=未领取号码保存为客户统一流入指定人员，3=有意向号码保存客户按顺序流向指定账号</td></tr><tr><td><span></span>forceClueTransfer</td><td>Number</td><td>1</td><td>否</td><td>0</td><td>线索强制流转开关：0=关（默认），1=开。仅在线索已是客户时生效：关则不流转仅记录日志，开则按现有流程流转</td></tr><tr><td><span></span>clueAllocateList</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>-</td><td>线索分配人配置（按意向等级配置流转去向，外呼结束后按通话意向等级命中执行流转）</td></tr><tr><td><span></span>clueType</td><td>Number</td><td>1</td><td><span>是</span></td><td>1</td><td>线索类型（意向等级维度）：0=未知，1=高意向，2=无意向，3=其他线索，7=未明确，9=中意向，10=低意向（中/低意向未单独配置时回退用高意向1的配置）</td></tr><tr><td><span></span>seasType</td><td>Number</td><td>1</td><td><span>是</span></td><td>2</td><td>分配类型：1=分配公海，2=分配员工，3=不分配</td></tr><tr><td><span></span>userId</td><td>String</td><td>64</td><td>否</td><td>demo-record-1026</td><td>分配目标ID：seasType=2传员工外部ID（open侧转换为平台userId），seasType=1传公海ID（数字字符串，原样透传），不传且seasType=2时默认分配给任务创建人</td></tr><tr><td><span></span>taskDesc</td><td>String</td><td>255</td><td>否</td><td>九月第一批售前线索</td><td>任务描述</td></tr><tr><td><span></span>remark</td><td>String</td><td>255</td><td>否</td><td>-</td><td>备注</td></tr><tr><td><span></span>customerSource</td><td>Number</td><td>1</td><td>否</td><td>0</td><td>客户来源：0=未知，3=手动导入（异步导入型任务用，不传execlDataList时必传3）</td></tr><tr><td><span></span>intentionTemplateId</td><td>Number</td><td>19</td><td>否</td><td>1001</td><td>意向模板ID</td></tr><tr><td><span></span>execlDataList</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>-</td><td>号码数据列表（同步创建时传，号码按手机号自动去重）</td></tr><tr><td><span></span>customerName</td><td>String</td><td>64</td><td>否</td><td>张三</td><td>客户姓名</td></tr><tr><td><span></span>cellphone</td><td>String</td><td>20</td><td><span>是</span></td><td>13800000000</td><td>联系电话（按此去重）</td></tr><tr><td><span></span>customerCompany</td><td>String</td><td>128</td><td>否</td><td>客户科技公司</td><td>客户公司</td></tr><tr><td><span></span>position</td><td>String</td><td>64</td><td>否</td><td>销售总监</td><td>职位</td></tr><tr><td><span></span>otherInfo</td><td>String</td><td>500</td><td>否</td><td>之前咨询过CRM价格</td><td>其他信息</td></tr><tr><td><span></span>additionalNotes</td><td>String</td><td>500</td><td>否</td><td>-</td><td>附加备注</td></tr><tr><td><span></span>webhookConfig</td><td>Object</td><td>-</td><td>否</td><td>-</td><td>意向结果webhook通知配置（任务级，1任务1配置；整体不传=不配置通知）</td></tr><tr><td><span></span>platform</td><td>Number</td><td>1</td><td><span>是</span></td><td>1</td><td>通知平台：1=企业微信，2=钉钉，3=飞书</td></tr><tr><td><span></span>webhookUrl</td><td>String</td><td>512</td><td><span>是</span></td><td>https://example.invalid/resource</td><td>机器人webhook地址</td></tr><tr><td><span></span>signSecret</td><td>String</td><td>128</td><td>否</td><td>-</td><td>鉴签密钥：空=不鉴签明文推送（企业微信群机器人不鉴签，忽略该字段）</td></tr><tr><td><span></span>notifyClueTypes</td><td>Array&lt;Number&gt;</td><td>-</td><td>否</td><td>[1,9]</td><td>触发通知的意向等级集合：1=高意向，2=无意向，3=其他，7=未明确，9=中意向，10=低意向（通话结束按实际意向等级命中集合内才推送；不传或传空=不推送任何通知）</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;taskName&quot;: &quot;九月售前外呼任务&quot;,
  &quot;scriptId&quot;: &quot;8f2c…3b4c&quot;,
  &quot;lineId&quot;: &quot;route001&quot;,
  &quot;voiceId&quot;: &quot;zh_female_calm&quot;,
  &quot;startMode&quot;: 1,
  &quot;weekDay&quot;: &quot;1,2,3,4,5&quot;,
  &quot;dialTimeRuleList&quot;: [
    {
      &quot;startTime&quot;: &quot;09:00:00&quot;,
      &quot;endTime&quot;: &quot;12:00:00&quot;
    }
  ],
  &quot;taskConcurrentNum&quot;: 5,
  &quot;autoDeduplicate&quot;: 1,
  &quot;clueTransferType&quot;: 0,
  &quot;forceClueTransfer&quot;: 0,
  &quot;clueAllocateList&quot;: [
    {
      &quot;clueType&quot;: 1,
      &quot;seasType&quot;: 2,
      &quot;userId&quot;: &quot;demo-record-1026&quot;
    }
  ],
  &quot;taskDesc&quot;: &quot;九月第一批售前线索&quot;,
  &quot;remark&quot;: &quot;-&quot;,
  &quot;customerSource&quot;: 0,
  &quot;intentionTemplateId&quot;: 1001,
  &quot;execlDataList&quot;: [
    {
      &quot;customerName&quot;: &quot;张三&quot;,
      &quot;cellphone&quot;: &quot;13800000000&quot;,
      &quot;customerCompany&quot;: &quot;客户科技公司&quot;,
      &quot;position&quot;: &quot;销售总监&quot;,
      &quot;otherInfo&quot;: &quot;之前咨询过CRM价格&quot;,
      &quot;additionalNotes&quot;: &quot;-&quot;
    }
  ],
  &quot;webhookConfig&quot;: {
    &quot;platform&quot;: 1,
    &quot;webhookUrl&quot;: &quot;https://example.invalid/resource&quot;,
    &quot;signSecret&quot;: &quot;-&quot;,
    &quot;notifyClueTypes&quot;: [
      &quot;[1,9]&quot;
    ]
  }
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>taskId</td><td>String</td><td>32</td><td><span>是</span></td><td>0000000000000000000000000000042c</td><td>任务ID（任务详情/状态管理接口直接引用此值）</td></tr><tr><td>count</td><td>Number</td><td>6</td><td><span>是</span></td><td>2</td><td>创建的号码条数（按手机号去重后；异步导入型骨架任务为0）</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;操作成功&quot;,
  &quot;body&quot;: {
    &quot;taskId&quot;: &quot;0000000000000000000000000000042c&quot;,
    &quot;count&quot;: 2
  }
}</pre></div></div><div><div><span></span>失败响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>500</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;&lt;error message&gt;&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>null</span>
<span>}</span></pre></div></div></div></section><section><h2 id="section-10">示例代码<a class="header-anchor" href="#section-10" aria-label="本节链接"></a></h2><div><div><div><div><span>cURL</span><span>Node.js</span><span>Python</span><span>Java</span><span>PHP</span><span>Go</span></div></div><div><span><span></span>复制</span></div></div><pre># V3 接口(签名 + 整包 AES 加密)：sign = md5(signKey + companyCode + userId + timestamp)，请求头用 userId；body 需 AES-128-ECB-PKCS5 加密(密钥 = md5(companyCode+signKey+userId+timestamp) 的 hex 解码 16 字节，密文 URL-safe Base64 无填充)，POST 封装为 {&quot;reqCipherBody&quot;:&quot;&lt;密文&gt;&quot;}，GET 密文放 query 参数 reqCipherBody，并加头 X-Request-Encrypted: true。multipart/form-data 例外：明文表单发送，不加密、不加该头。请替换占位符。
# 响应处理：当响应头 X-Request-Encrypted: true 时，响应 JSON 的 body 字段为密文(AES-128-ECB-PKCS5，同一密钥)，解密后替换原字段；其余字段为明文。
# 加密示例中的 sign 与密文均为占位，需替换实际值后运行；可先用文档页「在线调试」验证签名与加密口径。
# 依赖: openssl、md5sum(coreutils)。macOS 无 md5sum 可改用 \`md5 -q\`；base64 已统一 \`tr -d &#39;\\n&#39;\` 兜底换行差异。
COMPANY_CODE=&quot;&lt;your_company_code&gt;&quot;
USER_ID=&quot;&lt;your_user_id&gt;&quot;
SIGN_KEY=&quot;&lt;your_sign_key&gt;&quot;
# 毫秒时间戳:POSIX 算术,macOS/GNU date 通用(如需精确毫秒且确认 GNU 环境,可改 date +%s%3N)
TIMESTAMP=$(($(date +%s) * 1000))
SIGN=$(printf &#39;%s&#39; &quot;\${SIGN_KEY}\${COMPANY_CODE}\${USER_ID}\${TIMESTAMP}&quot; | md5sum | awk &#39;{print $1}&#39;)
AES_KEY=$(printf &#39;%s&#39; &quot;\${COMPANY_CODE}\${SIGN_KEY}\${USER_ID}\${TIMESTAMP}&quot; | md5sum | awk &#39;{print $1}&#39;)
PLAIN=&#39;{&quot;taskName&quot;:&quot;九月售前外呼任务&quot;,&quot;scriptId&quot;:&quot;8f2c…3b4c&quot;,&quot;lineId&quot;:&quot;route001&quot;,&quot;voiceId&quot;:&quot;zh_female_calm&quot;,&quot;startMode&quot;:1,&quot;weekDay&quot;:&quot;1,2,3,4,5&quot;,&quot;dialTimeRuleList&quot;:[{&quot;startTime&quot;:&quot;09:00:00&quot;,&quot;endTime&quot;:&quot;12:00:00&quot;}],&quot;taskConcurrentNum&quot;:5,&quot;autoDeduplicate&quot;:1,&quot;clueTransferType&quot;:0,&quot;forceClueTransfer&quot;:0,&quot;clueAllocateList&quot;:[{&quot;clueType&quot;:1,&quot;seasType&quot;:2,&quot;userId&quot;:&quot;demo-record-1026&quot;}],&quot;taskDesc&quot;:&quot;九月第一批售前线索&quot;,&quot;remark&quot;:&quot;-&quot;,&quot;customerSource&quot;:0,&quot;intentionTemplateId&quot;:1001,&quot;execlDataList&quot;:[{&quot;customerName&quot;:&quot;张三&quot;,&quot;cellphone&quot;:&quot;13800000000&quot;,&quot;customerCompany&quot;:&quot;客户科技公司&quot;,&quot;position&quot;:&quot;销售总监&quot;,&quot;otherInfo&quot;:&quot;之前咨询过CRM价格&quot;,&quot;additionalNotes&quot;:&quot;-&quot;}],&quot;webhookConfig&quot;:{&quot;platform&quot;:1,&quot;webhookUrl&quot;:&quot;https://example.invalid/resource&quot;,&quot;signSecret&quot;:&quot;-&quot;,&quot;notifyClueTypes&quot;:[&quot;[1,9]&quot;]}}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/aiCallOut/sip/task/add&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const S=n(p,[["render",q]]);export{b as __pageData,S as default};
