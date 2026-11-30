import{_ as a,C as o,o as s,c as e,j as d,a as r,E as p,a5 as i}from"./chunks/framework.BCVhNqiI.js";const I=JSON.parse('{"title":"SIP外呼任务-分页查询呼叫详情","description":"SIP外呼任务","frontmatter":{"title":"SIP外呼任务-分页查询呼叫详情","description":"SIP外呼任务","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/aiCallOut/sip/task/callDetail/list","contentType":"application/json","request":"{\\n  \\"taskId\\": \\"00000000000000000000000000000429\\",\\n  \\"callStatusList\\": [\\n    \\"[3]\\"\\n  ],\\n  \\"tipTypes\\": [\\n    \\"[1,9]\\"\\n  ],\\n  \\"pageNum\\": 1,\\n  \\"pageSize\\": 10\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"成功\\",\\n  \\"body\\": {\\n    \\"count\\": 120,\\n    \\"pages\\": 12,\\n    \\"pageNum\\": 1,\\n    \\"data\\": [\\n      {\\n        \\"callId\\": \\"950E…D381\\",\\n        \\"taskId\\": \\"8f2c…3b4c\\",\\n        \\"taskName\\": \\"11月售前外呼\\",\\n        \\"companyCode\\": \\"434q64\\",\\n        \\"subTaskId\\": \\"A11F…90C2\\",\\n        \\"callPhone\\": \\"13800000000\\",\\n        \\"callStatus\\": 3,\\n        \\"intentionLevel\\": \\"1\\",\\n        \\"callTime\\": 1788917598000,\\n        \\"turnOnTime\\": 1788917623000,\\n        \\"callDownTime\\": 1788917789000,\\n        \\"recordUrl\\": \\"https://example.invalid/sample.mp3\\",\\n        \\"sessionContent\\": \\"AI：您好…\\",\\n        \\"llmSummary\\": \\"客户咨询价格…\\",\\n        \\"extraInfo\\": {},\\n        \\"userId\\": \\"p2452C92B…D7D4\\",\\n        \\"partnerId\\": \\"p2452C92B…D7D4\\",\\n        \\"partnerName\\": \\"张三\\",\\n        \\"partnerPhone\\": \\"13800000000\\",\\n        \\"source\\": 2\\n      }\\n    ]\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/135.md","filePath":"reference/135.md"}'),u={name:"reference/135.md"};function c(q,t,l,h,v,m){const n=o("ApiSandbox");return s(),e("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[r("SIP外呼任务-分页查询呼叫详情"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / AI外呼管理 / SIP外呼任务"),d("span",null,"采集日期 2026-11-26")],-1)),p(n),t[2]||(t[2]=i(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/aiCallOut/sip/task/callDetail/list</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>无限制</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p><span>按任务ID分页查询号码的呼叫详情，</span><strong>行结构 = OpenNotifyInfo</strong><span>：与「SIP通话结果推送第三方」（cdr_callback）的推送报文同构，三方可直接复用推送报文的解析代码；</span></p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>taskId</td><td>String</td><td>32</td><td><span>是</span></td><td>00000000000000000000000000000429</td><td>任务ID（SIP任务创建/查询接口的任务ID）</td></tr><tr><td>callStatusList</td><td>Array&lt;Number&gt;</td><td>-</td><td>否</td><td>[3]</td><td>呼叫状态过滤（可多选，按号码行状态）：1=未拨打，2=未接通，3=已接通，4=放弃拨打</td></tr><tr><td>tipTypes</td><td>Array&lt;Number&gt;</td><td>-</td><td>否</td><td>[1,9]</td><td>意向标签过滤（可多选）：1高 9中 10低 2无 7未明确 3其他</td></tr><tr><td>pageNum</td><td>Number</td><td>11</td><td>否</td><td>1</td><td>页码，默认1</td></tr><tr><td>pageSize</td><td>Number</td><td>11</td><td>否</td><td>10</td><td>每页条数，默认10</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;taskId&quot;: &quot;00000000000000000000000000000429&quot;,
  &quot;callStatusList&quot;: [
    &quot;[3]&quot;
  ],
  &quot;tipTypes&quot;: [
    &quot;[1,9]&quot;
  ],
  &quot;pageNum&quot;: 1,
  &quot;pageSize&quot;: 10
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>count</td><td>Number</td><td>11</td><td><span>是</span></td><td>120</td><td>总记录数（=任务号码总数，与 /task/get 的 totalCount 同口径）</td></tr><tr><td><span></span>pages</td><td>Number</td><td>11</td><td><span>是</span></td><td>12</td><td>总页数</td></tr><tr><td><span></span>pageNum</td><td>Number</td><td>11</td><td><span>是</span></td><td>1</td><td>当前页码</td></tr><tr><td><span></span>data</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>-</td><td>呼叫详情列表，行=OpenNotifyInfo（与 cdr_callback 推送报文同构，空值字段不返回）</td></tr><tr><td><span></span>callId</td><td>String</td><td>32</td><td>否</td><td>950E…D381</td><td>通话ID（话单主键，未派发行不返回）</td></tr><tr><td><span></span>taskId</td><td>String</td><td>32</td><td><span>是</span></td><td>8f2c…3b4c</td><td>任务ID</td></tr><tr><td><span></span>taskName</td><td>String</td><td>64</td><td>否</td><td>11月售前外呼</td><td>任务名称</td></tr><tr><td><span></span>companyCode</td><td>String</td><td>32</td><td><span>是</span></td><td>434q64</td><td>企业码</td></tr><tr><td><span></span>subTaskId</td><td>String</td><td>32</td><td><span>是</span></td><td>A11F…90C2</td><td>子任务ID（号码行ID）</td></tr><tr><td><span></span>callPhone</td><td>String</td><td>20</td><td><span>是</span></td><td>13800000000</td><td>被叫号码（客户手机号）</td></tr><tr><td><span></span>callStatus</td><td>Number</td><td>1</td><td><span>是</span></td><td>3</td><td>通话状态：1=未拨打，2=未接通，3=已接通，4=放弃拨打</td></tr><tr><td><span></span>intentionLevel</td><td>String</td><td>2</td><td>否</td><td>1</td><td>意向标签编码：1高 9中 10低 2无 7未明确 3其他（未分析不返回）</td></tr><tr><td><span></span>callTime</td><td>Number</td><td>16</td><td>否</td><td>1788917598000</td><td>外呼时间（毫秒时间戳）</td></tr><tr><td><span></span>turnOnTime</td><td>Number</td><td>16</td><td>否</td><td>1788917623000</td><td>接通时间（毫秒时间戳）</td></tr><tr><td><span></span>callDownTime</td><td>Number</td><td>16</td><td>否</td><td>1788917789000</td><td>挂断时间（毫秒时间戳=接通时间+通话时长）</td></tr><tr><td><span></span>recordUrl</td><td>String</td><td>500</td><td>否</td><td>https://example.invalid/sample.mp3</td><td>录音地址（未接通/未就绪不返回）</td></tr><tr><td><span></span>sessionContent</td><td>String</td><td>65535</td><td>否</td><td>AI：您好…</td><td>通话内容（ASR全文，分析完成后返回）</td></tr><tr><td><span></span>llmSummary</td><td>String</td><td>2000</td><td>否</td><td>客户咨询价格…</td><td>大模型分析摘要（分析完成后返回）</td></tr><tr><td><span></span>extraInfo</td><td>Object</td><td>-</td><td>否</td><td>{&quot;客户预算&quot;:&quot;50万&quot;}</td><td>自定义字段提取结果（任务未配置自定义字段时不返回）</td></tr><tr><td><span></span>userId</td><td>String</td><td>64</td><td>否</td><td>p2452C92B…D7D4</td><td>任务执行员工的外部员工ID（与partnerId同值）</td></tr><tr><td><span></span>partnerId</td><td>String</td><td>64</td><td>否</td><td>p2452C92B…D7D4</td><td>客户员工ID（同userId）</td></tr><tr><td><span></span>partnerName</td><td>String</td><td>64</td><td>否</td><td>张三</td><td>任务执行员工姓名</td></tr><tr><td><span></span>partnerPhone</td><td>String</td><td>20</td><td>否</td><td>13800000000</td><td>任务执行员工手机号</td></tr><tr><td><span></span>source</td><td>Number</td><td>1</td><td><span>是</span></td><td>2</td><td>话单来源：恒为2（SIP任务）</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;成功&quot;,
  &quot;body&quot;: {
    &quot;count&quot;: 120,
    &quot;pages&quot;: 12,
    &quot;pageNum&quot;: 1,
    &quot;data&quot;: [
      {
        &quot;callId&quot;: &quot;950E…D381&quot;,
        &quot;taskId&quot;: &quot;8f2c…3b4c&quot;,
        &quot;taskName&quot;: &quot;11月售前外呼&quot;,
        &quot;companyCode&quot;: &quot;434q64&quot;,
        &quot;subTaskId&quot;: &quot;A11F…90C2&quot;,
        &quot;callPhone&quot;: &quot;13800000000&quot;,
        &quot;callStatus&quot;: 3,
        &quot;intentionLevel&quot;: &quot;1&quot;,
        &quot;callTime&quot;: 1788917598000,
        &quot;turnOnTime&quot;: 1788917623000,
        &quot;callDownTime&quot;: 1788917789000,
        &quot;recordUrl&quot;: &quot;https://example.invalid/sample.mp3&quot;,
        &quot;sessionContent&quot;: &quot;AI：您好…&quot;,
        &quot;llmSummary&quot;: &quot;客户咨询价格…&quot;,
        &quot;extraInfo&quot;: {},
        &quot;userId&quot;: &quot;p2452C92B…D7D4&quot;,
        &quot;partnerId&quot;: &quot;p2452C92B…D7D4&quot;,
        &quot;partnerName&quot;: &quot;张三&quot;,
        &quot;partnerPhone&quot;: &quot;13800000000&quot;,
        &quot;source&quot;: 2
      }
    ]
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
PLAIN=&#39;{&quot;taskId&quot;:&quot;00000000000000000000000000000429&quot;,&quot;callStatusList&quot;:[&quot;[3]&quot;],&quot;tipTypes&quot;:[&quot;[1,9]&quot;],&quot;pageNum&quot;:1,&quot;pageSize&quot;:10}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/aiCallOut/sip/task/callDetail/list&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const b=a(u,[["render",c]]);export{I as __pageData,b as default};
