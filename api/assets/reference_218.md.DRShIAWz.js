import{_ as a,C as s,o as e,c as o,j as d,a as p,E as u,a5 as r}from"./chunks/framework.BCVhNqiI.js";const b=JSON.parse('{"title":"获取任务列表","description":"微小助营销管理","frontmatter":{"title":"获取任务列表","description":"微小助营销管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/wxTask/getTaskList","contentType":"application/json","request":"{\\n  \\"taskType\\": \\"1\\",\\n  \\"taskStatus\\": \\"2\\",\\n  \\"taskName\\": \\"测试任务\\",\\n  \\"pageNum\\": 1,\\n  \\"pageSize\\": 20\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"操作成功\\",\\n  \\"body\\": {\\n    \\"total\\": 100,\\n    \\"pageCount\\": 5,\\n    \\"data\\": [\\n      {\\n        \\"taskKey\\": \\"00000000000000000000000000000465\\",\\n        \\"taskName\\": \\"测试群发任务\\",\\n        \\"taskType\\": \\"1\\",\\n        \\"taskTypeQ\\": \\"1\\",\\n        \\"taskStatus\\": \\"2\\",\\n        \\"taskQuan\\": 100,\\n        \\"doQuan\\": 50,\\n        \\"lastQuan\\": 50,\\n        \\"successQuan\\": 45,\\n        \\"errQuan\\": 5,\\n        \\"userNum\\": 3,\\n        \\"averQuan\\": 33,\\n        \\"startTime\\": \\"2024-06-01 09:00:00\\",\\n        \\"endTime\\": \\"2024-06-30 18:00:00\\",\\n        \\"createTime\\": \\"2024-05-30 14:30:00\\",\\n        \\"createUserId\\": \\"user_001\\",\\n        \\"doMans\\": \\"user_001,user_002\\",\\n        \\"content\\": \\"您好，这是群发消息\\",\\n        \\"isCondition\\": \\"1\\",\\n        \\"executeWeChatId\\": \\"wxid_abc123\\",\\n        \\"whoExecute\\": 0,\\n        \\"executeType\\": 1,\\n        \\"addScene\\": \\"PC\\"\\n      }\\n    ],\\n    \\"pageNum\\": 1,\\n    \\"pageSize\\": 20\\n  }\\n}","failure":"{\\n  \\"code\\": 400,\\n  \\"message\\": \\"<error message>\\"\\n}"}},"headers":[],"relativePath":"reference/218.md","filePath":"reference/218.md"}'),i={name:"reference/218.md"};function q(c,t,h,v,l,m){const n=s("ApiSandbox");return e(),o("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[p("获取任务列表"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 微小助营销管理"),d("span",null,"采集日期 2026-11-26")],-1)),u(n),t[2]||(t[2]=r(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/wxTask/getTaskList</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>10次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>获取任务列表，支持按任务类型、任务状态、任务名称筛选及分页。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>taskType</td><td>String</td><td>2</td><td><span>是</span></td><td>1</td><td>任务类型：1=群发朋友圈，2=群发微信好友，3=批量添加好友，4=企业批量添加好友，5=群发微信群，6=企业群发客户，7=企业群发客户群</td></tr><tr><td>taskStatus</td><td>String</td><td>2</td><td>否</td><td>2</td><td>任务状态：0=全部，1=未开始，2=进行中，3=已过期</td></tr><tr><td>taskName</td><td>String</td><td>100</td><td>否</td><td>测试任务</td><td>任务名称，支持模糊搜索</td></tr><tr><td>pageNum</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>页码，从 1 开始</td></tr><tr><td>pageSize</td><td>Number</td><td>10</td><td>否</td><td>20</td><td>每页条数</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;taskType&quot;</span>: <span>&quot;1&quot;</span><span>,</span>
  <span>&quot;taskStatus&quot;</span>: <span>&quot;2&quot;</span><span>,</span>
  <span>&quot;taskName&quot;</span>: <span>&quot;测试任务&quot;</span><span>,</span>
  <span>&quot;pageNum&quot;</span>: <span>1</span><span>,</span>
  <span>&quot;pageSize&quot;</span>: <span>20</span>
<span>}</span></pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>total</td><td>Number</td><td>10</td><td>否</td><td>100</td><td>任务总数</td></tr><tr><td><span></span>data</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>任务列表</td></tr><tr><td><span></span>taskKey</td><td>String</td><td>32</td><td>否</td><td>00000000000000000000000000000465</td><td>任务唯一标识</td></tr><tr><td><span></span>taskName</td><td>String</td><td>100</td><td>否</td><td>测试群发任务</td><td>任务名称</td></tr><tr><td><span></span>taskType</td><td>String</td><td>2</td><td>否</td><td>1</td><td>任务类型（PC内部值，见映射表）</td></tr><tr><td><span></span>taskTypeQ</td><td>String</td><td>2</td><td>否</td><td>1</td><td>任务平台：1=微信，2=企业微信</td></tr><tr><td><span></span>taskStatus</td><td>String</td><td>2</td><td>否</td><td>2</td><td>任务状态：1=未开始，2=进行中，3=已过期</td></tr><tr><td><span></span>taskQuan</td><td>Number</td><td>10</td><td>否</td><td>100</td><td>任务总量</td></tr><tr><td><span></span>doQuan</td><td>Number</td><td>10</td><td>否</td><td>50</td><td>已执行量</td></tr><tr><td><span></span>lastQuan</td><td>Number</td><td>10</td><td>否</td><td>50</td><td>未执行量</td></tr><tr><td><span></span>successQuan</td><td>Number</td><td>10</td><td>否</td><td>45</td><td>执行成功量</td></tr><tr><td><span></span>errQuan</td><td>Number</td><td>10</td><td>否</td><td>5</td><td>执行失败量</td></tr><tr><td><span></span>userNum</td><td>Number</td><td>10</td><td>否</td><td>3</td><td>执行人数</td></tr><tr><td><span></span>averQuan</td><td>Number</td><td>10</td><td>否</td><td>33</td><td>人均任务量</td></tr><tr><td><span></span>startTime</td><td>String</td><td>20</td><td>否</td><td>2024-06-01 09:00:00</td><td>任务开始时间</td></tr><tr><td><span></span>endTime</td><td>String</td><td>20</td><td>否</td><td>2024-06-30 18:00:00</td><td>任务结束时间</td></tr><tr><td><span></span>createTime</td><td>String</td><td>20</td><td>否</td><td>2024-05-30 14:30:00</td><td>任务创建时间</td></tr><tr><td><span></span>createUserId</td><td>String</td><td>50</td><td>否</td><td>user_001</td><td>创建人用户ID</td></tr><tr><td><span></span>doMans</td><td>String</td><td>200</td><td>否</td><td>user_001,user_002</td><td>执行人ID列表，逗号分隔</td></tr><tr><td><span></span>content</td><td>String</td><td>500</td><td>否</td><td>您好，这是群发消息</td><td>任务内容/消息内容</td></tr><tr><td><span></span>isCondition</td><td>String</td><td>2</td><td>否</td><td>1</td><td>发消息条件：1=全部，2=符合条件的</td></tr><tr><td><span></span>executeWeChatId</td><td>String</td><td>50</td><td>否</td><td>wxid_abc123</td><td>执行微信ID</td></tr><tr><td><span></span>whoExecute</td><td>Number</td><td>3</td><td>否</td><td>0</td><td>执行端：0=app，1=pc</td></tr><tr><td><span></span>executeType</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>执行方式：1=自动，2=手动</td></tr><tr><td><span></span>addScene</td><td>String</td><td>20</td><td>否</td><td>PC</td><td>任务添加场景：PC/APP/OPEN/AI/AUTO/END_CALL</td></tr><tr><td><span></span>pageCount</td><td>Number</td><td>10</td><td>否</td><td>5</td><td>总页数</td></tr><tr><td><span></span>pageNum</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>当前页码</td></tr><tr><td><span></span>pageSize</td><td>Number</td><td>10</td><td>否</td><td>20</td><td>每页条数</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;操作成功&quot;,
  &quot;body&quot;: {
    &quot;total&quot;: 100,
    &quot;pageCount&quot;: 5,
    &quot;data&quot;: [
      {
        &quot;taskKey&quot;: &quot;00000000000000000000000000000465&quot;,
        &quot;taskName&quot;: &quot;测试群发任务&quot;,
        &quot;taskType&quot;: &quot;1&quot;,
        &quot;taskTypeQ&quot;: &quot;1&quot;,
        &quot;taskStatus&quot;: &quot;2&quot;,
        &quot;taskQuan&quot;: 100,
        &quot;doQuan&quot;: 50,
        &quot;lastQuan&quot;: 50,
        &quot;successQuan&quot;: 45,
        &quot;errQuan&quot;: 5,
        &quot;userNum&quot;: 3,
        &quot;averQuan&quot;: 33,
        &quot;startTime&quot;: &quot;2024-06-01 09:00:00&quot;,
        &quot;endTime&quot;: &quot;2024-06-30 18:00:00&quot;,
        &quot;createTime&quot;: &quot;2024-05-30 14:30:00&quot;,
        &quot;createUserId&quot;: &quot;user_001&quot;,
        &quot;doMans&quot;: &quot;user_001,user_002&quot;,
        &quot;content&quot;: &quot;您好，这是群发消息&quot;,
        &quot;isCondition&quot;: &quot;1&quot;,
        &quot;executeWeChatId&quot;: &quot;wxid_abc123&quot;,
        &quot;whoExecute&quot;: 0,
        &quot;executeType&quot;: 1,
        &quot;addScene&quot;: &quot;PC&quot;
      }
    ],
    &quot;pageNum&quot;: 1,
    &quot;pageSize&quot;: 20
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
PLAIN=<span>&#39;{&quot;taskType&quot;:&quot;1&quot;,&quot;taskStatus&quot;:&quot;2&quot;,&quot;taskName&quot;:&quot;测试任务&quot;,&quot;pageNum&quot;:1,&quot;pageSize&quot;:20}&#39;</span>
CIPHER=$(printf <span>&#39;%s&#39;</span> <span>&quot;$PLAIN&quot;</span> | openssl enc -aes-128-ecb <span>-K</span> <span>&quot;$AES_KEY&quot;</span> -nosalt | base64 | tr <span>-d</span> <span>&#39;\\n&#39;</span> | tr <span>&#39;+/&#39;</span> <span>&#39;-_&#39;</span> | tr <span>-d</span> <span>&#39;=&#39;</span>)
BODY=<span>&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;</span>

curl <span>-X</span> POST <span>&#39;https://open2.yunkecn.com/open/v3/wxTask/getTaskList&#39;</span> <span>\\</span>
  <span>-H</span> <span>&quot;X-Request-Encrypted: true&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;company: \${COMPANY_CODE}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;userId: \${USER_ID}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;timestamp: \${TIMESTAMP}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;sign: \${SIGN}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;Content-Type: application/json&quot;</span> <span>\\</span>
  <span>-d</span> <span>&quot;$BODY&quot;</span></pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const g=a(i,[["render",q]]);export{b as __pageData,g as default};
