import{_ as e,C as o,o as a,c as s,j as d,a as r,E as i,a5 as u}from"./chunks/framework.BCVhNqiI.js";const b=JSON.parse('{"title":"SIP外呼任务-查询详情","description":"SIP外呼任务","frontmatter":{"title":"SIP外呼任务-查询详情","description":"SIP外呼任务","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/aiCallOut/sip/task/get","contentType":"application/json","request":"{\\n  \\"id\\": \\"demo-record-1069\\"\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"操作成功\\",\\n  \\"body\\": {\\n    \\"id\\": \\"demo-record-1069\\",\\n    \\"companyCode\\": \\"4xxxx\\",\\n    \\"taskName\\": \\"11月售前外呼\\",\\n    \\"scriptId\\": \\"8f2c…3b4c\\",\\n    \\"scriptName\\": \\"售前咨询话术\\",\\n    \\"bigModelType\\": 1,\\n    \\"lineId\\": \\"1001\\",\\n    \\"lineName\\": \\"默认线路\\",\\n    \\"voiceId\\": \\"zh_female_calm\\",\\n    \\"taskStatus\\": 1,\\n    \\"startMode\\": 1,\\n    \\"taskConcurrentNum\\": 5,\\n    \\"forceClueTransfer\\": 0,\\n    \\"weekDay\\": \\"1,2,3,4,5\\",\\n    \\"taskDesc\\": \\"-\\",\\n    \\"remark\\": \\"-\\",\\n    \\"createTime\\": 1788489600000,\\n    \\"updateTime\\": 1788917600000,\\n    \\"totalCount\\": 120,\\n    \\"unCalledCount\\": 30,\\n    \\"calledCount\\": 90,\\n    \\"successCount\\": 52,\\n    \\"failedCount\\": 38,\\n    \\"receivedCount\\": 52,\\n    \\"intentionCount\\": 41,\\n    \\"highIntentionCount\\": 12,\\n    \\"mediumIntentionCount\\": 18,\\n    \\"lowIntentionCount\\": 11,\\n    \\"unclearCount\\": 6,\\n    \\"totalCallDuration\\": 19800,\\n    \\"avgCallDuration\\": 380,\\n    \\"callCompletingRate\\": \\"57.8%\\",\\n    \\"dialTimeRuleList\\": [\\n      {}\\n    ],\\n    \\"intentionTags\\": [\\n      {}\\n    ],\\n    \\"customTags\\": [\\n      {}\\n    ]\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/134.md","filePath":"reference/134.md"}'),p={name:"reference/134.md"};function c(l,t,q,m,v,h){const n=o("ApiSandbox");return a(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[r("SIP外呼任务-查询详情"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / AI外呼管理 / SIP外呼任务"),d("span",null,"采集日期 2026-11-26")],-1)),i(n),t[2]||(t[2]=u(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/aiCallOut/sip/task/get</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>无限制</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p><span>按任务ID查询 SIP 外呼任务完整配置（含拨号规则/线索分配/意向标签/自定义字段标签与全量统计）</span></p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>id</td><td>String</td><td>32</td><td><span>是</span></td><td>demo-record-1069</td><td>任务ID（SIP任务创建接口返回的任务ID）</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;id&quot;: &quot;demo-record-1069&quot;
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>id</td><td>String</td><td>32</td><td><span>是</span></td><td>demo-record-1069</td><td>任务ID</td></tr><tr><td>companyCode</td><td>String</td><td>32</td><td><span>是</span></td><td>4xxxx</td><td>企业码</td></tr><tr><td>taskName</td><td>String</td><td>64</td><td><span>是</span></td><td>11月售前外呼</td><td>任务名称</td></tr><tr><td>scriptId</td><td>String</td><td>32</td><td><span>是</span></td><td>8f2c…3b4c</td><td>SIP话术ID（坐席ID）</td></tr><tr><td>scriptName</td><td>String</td><td>64</td><td><span>是</span></td><td>售前咨询话术</td><td>话术名称</td></tr><tr><td>bigModelType</td><td>Number</td><td>1</td><td>否</td><td>1</td><td>大模型类型：1=豆豆，3=小欧，11=豆豆2.0，12=探探，13=小欧2.0</td></tr><tr><td>lineId</td><td>String</td><td>32</td><td><span>是</span></td><td>1001</td><td>呼叫线路ID</td></tr><tr><td>lineName</td><td>String</td><td>64</td><td><span>是</span></td><td>默认线路</td><td>线路名称</td></tr><tr><td>voiceId</td><td>String</td><td>64</td><td><span>是</span></td><td>zh_female_calm</td><td>音色ID</td></tr><tr><td>taskStatus</td><td>Number</td><td>1</td><td><span>是</span></td><td>1</td><td>任务状态：1=进行中，2=已暂停，3=已完成，4=已终止</td></tr><tr><td>startMode</td><td>Number</td><td>1</td><td><span>是</span></td><td>1</td><td>启动方式：1=自动启动，2=手动启动</td></tr><tr><td>taskConcurrentNum</td><td>Number</td><td>3</td><td>否</td><td>5</td><td>任务并发数（空=不限，按企业总并发调度）</td></tr><tr><td>forceClueTransfer</td><td>Number</td><td>1</td><td>否</td><td>0</td><td>线索强制流转（仅线索已是客户时生效）：0=关，1=开</td></tr><tr><td>weekDay</td><td>String</td><td>32</td><td><span>是</span></td><td>1,2,3,4,5</td><td>允许外呼的星期（逗号分隔：1-7）</td></tr><tr><td>taskDesc</td><td>String</td><td>255</td><td>否</td><td>-</td><td>任务描述</td></tr><tr><td>remark</td><td>String</td><td>255</td><td>否</td><td>-</td><td>备注（异常暂停时记录暂停原因）</td></tr><tr><td>createTime</td><td>Number</td><td>16</td><td><span>是</span></td><td>1788489600000</td><td>创建时间（毫秒时间戳）</td></tr><tr><td>updateTime</td><td>Number</td><td>16</td><td><span>是</span></td><td>1788917600000</td><td>更新时间（毫秒时间戳）</td></tr><tr><td>totalCount</td><td>Number</td><td>6</td><td><span>是</span></td><td>120</td><td>号码总数</td></tr><tr><td>unCalledCount</td><td>Number</td><td>6</td><td><span>是</span></td><td>30</td><td>未呼数量（未拨打+放弃拨打）</td></tr><tr><td>calledCount</td><td>Number</td><td>6</td><td><span>是</span></td><td>90</td><td>已呼数量（未接通+已接通）</td></tr><tr><td>successCount</td><td>Number</td><td>6</td><td><span>是</span></td><td>52</td><td>接通数</td></tr><tr><td>failedCount</td><td>Number</td><td>6</td><td><span>是</span></td><td>38</td><td>未接通数</td></tr><tr><td>receivedCount</td><td>Number</td><td>6</td><td><span>是</span></td><td>52</td><td>接听数（与接通数同口径）</td></tr><tr><td>intentionCount</td><td>Number</td><td>6</td><td><span>是</span></td><td>41</td><td>有意向数（高+中+低）</td></tr><tr><td>highIntentionCount</td><td>Number</td><td>6</td><td><span>是</span></td><td>12</td><td>高意向数（标签1）</td></tr><tr><td>mediumIntentionCount</td><td>Number</td><td>6</td><td><span>是</span></td><td>18</td><td>中意向数（标签9）</td></tr><tr><td>lowIntentionCount</td><td>Number</td><td>6</td><td><span>是</span></td><td>11</td><td>低意向数（标签10）</td></tr><tr><td>unclearCount</td><td>Number</td><td>6</td><td><span>是</span></td><td>6</td><td>未明确数（标签7）</td></tr><tr><td>totalCallDuration</td><td>Number</td><td>11</td><td><span>是</span></td><td>19800</td><td>总通话时长（秒，仅已接通）</td></tr><tr><td>avgCallDuration</td><td>Number</td><td>11</td><td>否</td><td>380</td><td>平均通话时长（秒，已接通且有时长的均值）</td></tr><tr><td>callCompletingRate</td><td>String</td><td>8</td><td><span>是</span></td><td>57.8%</td><td>接通率（接通数/已呼数）</td></tr><tr><td>dialTimeRuleList</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>-</td><td>拨号时间段规则，子项startTime/endTime（HH:mm:ss）、startMode（1自动 2手动）、id</td></tr><tr><td>intentionTags</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>-</td><td>意向标签（tagType=1），子项tagCode/tagName/tagDescription/sortOrder，与呼叫详情intentionLevel编码同源</td></tr><tr><td>customTags</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>-</td><td>自定义字段标签（tagType=2），子项tagName/tagDescription/sortOrder，对应呼叫详情extraInfo提取字段</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;操作成功&quot;,
  &quot;body&quot;: {
    &quot;id&quot;: &quot;demo-record-1069&quot;,
    &quot;companyCode&quot;: &quot;4xxxx&quot;,
    &quot;taskName&quot;: &quot;11月售前外呼&quot;,
    &quot;scriptId&quot;: &quot;8f2c…3b4c&quot;,
    &quot;scriptName&quot;: &quot;售前咨询话术&quot;,
    &quot;bigModelType&quot;: 1,
    &quot;lineId&quot;: &quot;1001&quot;,
    &quot;lineName&quot;: &quot;默认线路&quot;,
    &quot;voiceId&quot;: &quot;zh_female_calm&quot;,
    &quot;taskStatus&quot;: 1,
    &quot;startMode&quot;: 1,
    &quot;taskConcurrentNum&quot;: 5,
    &quot;forceClueTransfer&quot;: 0,
    &quot;weekDay&quot;: &quot;1,2,3,4,5&quot;,
    &quot;taskDesc&quot;: &quot;-&quot;,
    &quot;remark&quot;: &quot;-&quot;,
    &quot;createTime&quot;: 1788489600000,
    &quot;updateTime&quot;: 1788917600000,
    &quot;totalCount&quot;: 120,
    &quot;unCalledCount&quot;: 30,
    &quot;calledCount&quot;: 90,
    &quot;successCount&quot;: 52,
    &quot;failedCount&quot;: 38,
    &quot;receivedCount&quot;: 52,
    &quot;intentionCount&quot;: 41,
    &quot;highIntentionCount&quot;: 12,
    &quot;mediumIntentionCount&quot;: 18,
    &quot;lowIntentionCount&quot;: 11,
    &quot;unclearCount&quot;: 6,
    &quot;totalCallDuration&quot;: 19800,
    &quot;avgCallDuration&quot;: 380,
    &quot;callCompletingRate&quot;: &quot;57.8%&quot;,
    &quot;dialTimeRuleList&quot;: [
      {}
    ],
    &quot;intentionTags&quot;: [
      {}
    ],
    &quot;customTags&quot;: [
      {}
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
PLAIN=&#39;{&quot;id&quot;:&quot;demo-record-1069&quot;}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/aiCallOut/sip/task/get&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const g=e(p,[["render",c]]);export{b as __pageData,g as default};
