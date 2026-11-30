import{_ as a,C as e,o as s,c as o,j as d,a as r,E as i,a5 as u}from"./chunks/framework.BCVhNqiI.js";const S=JSON.parse('{"title":"新建群发消息任务","description":"微联络管理","frontmatter":{"title":"新建群发消息任务","description":"微联络管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/wll/task/addWllTaskMessage","contentType":"application/json","request":"{\\n  \\"taskSource\\": 1,\\n  \\"taskType\\": \\"10\\",\\n  \\"taskName\\": \\"企微群发消息11111\\",\\n  \\"taskSendType\\": 1,\\n  \\"isEnd\\": 0,\\n  \\"taskSendTime\\": \\"2025-03-05 16:24:00\\",\\n  \\"taskEndTime\\": \\"2025-03-05 16:24:59\\",\\n  \\"taskSendTimeList\\": [\\n    {\\n      \\"sendDay\\": 1,\\n      \\"sendTime\\": \\"2025-03-05 16:24:59\\"\\n    }\\n  ],\\n  \\"wechatExecuteList\\": [\\n    {\\n      \\"wxId\\": \\"1155\\",\\n      \\"wxNickname\\": \\"wxNickname\\",\\n      \\"wxUrl\\": \\"wxUrl\\"\\n    }\\n  ],\\n  \\"wechatInfoList\\": [\\n    {\\n      \\"wxId\\": \\"1155\\",\\n      \\"friendKey\\": \\"1128\\",\\n      \\"friendWxId\\": \\"demo-record-1156\\",\\n      \\"friendNickname\\": \\"friendNickname\\",\\n      \\"taskState\\": 1,\\n      \\"groupMembers\\": 1,\\n      \\"remarks\\": \\"remarks\\"\\n    }\\n  ],\\n  \\"materialViewList\\": [\\n    {\\n      \\"type\\": \\"1\\",\\n      \\"content\\": \\"测试1\\",\\n      \\"remark\\": \\"remark\\",\\n      \\"intervalType\\": \\"s\\",\\n      \\"intervalTime\\": 0,\\n      \\"materialType\\": \\"6\\",\\n      \\"materialSource\\": \\"WLL\\"\\n    }\\n  ]\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"成功\\",\\n  \\"body\\": \\"taskKey123456\\"\\n}","failure":"{\\n  \\"code\\": 400,\\n  \\"message\\": \\"<error message>\\"\\n}"}},"headers":[],"relativePath":"reference/299.md","filePath":"reference/299.md"}'),p={name:"reference/299.md"};function q(c,t,m,l,v,h){const n=e("ApiSandbox");return s(),o("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[r("新建群发消息任务"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 微联络管理"),d("span",null,"采集日期 2026-11-26")],-1)),i(n),t[2]||(t[2]=u(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/wll/task/addWllTaskMessage</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>20次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>新建群发消息任务接口</p><p>⚠️注意控制调用频率，以免触发平台安全机制，导致接口封禁，影响业务正常使用。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>taskSource</td><td>Number</td><td>3</td><td><span>是</span></td><td>1</td><td>任务来源：1-open</td></tr><tr><td><span></span>taskType</td><td>String</td><td>255</td><td><span>是</span></td><td>10</td><td>任务类型：默认10</td></tr><tr><td><span></span>taskName</td><td>String</td><td>100</td><td><span>是</span></td><td>企微群发消息11111</td><td>任务名称</td></tr><tr><td><span></span>taskSendType</td><td>Number</td><td>3</td><td><span>是</span></td><td>1</td><td>任务发送类型：1-立即发送、2-单次定时、3-每天循环、4-每周循环、5-每月循环</td></tr><tr><td><span></span>isEnd</td><td>Number</td><td>3</td><td>否</td><td>0</td><td>任务是否截止：0-不截止、1-截止</td></tr><tr><td><span></span>taskSendTime</td><td>String</td><td>20</td><td><span>是</span></td><td>2025-03-05 16:24:00</td><td>开始时间（格式：yyyy-MM-dd HH:mm:ss）</td></tr><tr><td><span></span>taskEndTime</td><td>String</td><td>20</td><td>否</td><td>2025-03-05 16:24:59</td><td>截止时间（格式：yyyy-MM-dd HH:mm:ss）</td></tr><tr><td><span></span>taskSendTimeList</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>[...]</td><td>任务的开始时间列表</td></tr><tr><td><span></span>sendDay</td><td>Number</td><td>3</td><td><span>是</span></td><td>1</td><td>发送日（周期循环时为星期/月日期等）</td></tr><tr><td><span></span>sendTime</td><td>String</td><td>20</td><td><span>是</span></td><td>2025-03-05 16:24:59</td><td>发送时间（格式：yyyy-MM-dd HH:mm:ss）</td></tr><tr><td><span></span>wechatExecuteList</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>[...]</td><td>执行微信列表</td></tr><tr><td><span></span>wxId</td><td>String</td><td>100</td><td><span>是</span></td><td>1155</td><td>执行微信ID</td></tr><tr><td><span></span>wxNickname</td><td>String</td><td>255</td><td><span>是</span></td><td>wxNickname</td><td>执行微信昵称</td></tr><tr><td><span></span>wxUrl</td><td>String</td><td>500</td><td><span>是</span></td><td>wxUrl</td><td>执行微信头像URL</td></tr><tr><td><span></span>wechatInfoList</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>[...]</td><td>群发好友信息列表</td></tr><tr><td><span></span>wxId</td><td>String</td><td>100</td><td><span>是</span></td><td>1155</td><td>执行微信ID</td></tr><tr><td><span></span>friendKey</td><td>String</td><td>100</td><td><span>是</span></td><td>1128</td><td>好友标识（手机号/微信账号）</td></tr><tr><td><span></span>friendWxId</td><td>String</td><td>100</td><td>否</td><td>demo-record-1156</td><td>好友微信ID</td></tr><tr><td><span></span>friendNickname</td><td>String</td><td>255</td><td><span>是</span></td><td>friendNickname</td><td>好友昵称</td></tr><tr><td><span></span>taskState</td><td>Number</td><td>3</td><td><span>是</span></td><td>1</td><td>任务状态：1-已发送、0-未发送</td></tr><tr><td><span></span>groupMembers</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>群成员数</td></tr><tr><td><span></span>remarks</td><td>String</td><td>255</td><td>否</td><td>remarks</td><td>备注</td></tr><tr><td><span></span>materialViewList</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>[...]</td><td>素材信息列表</td></tr><tr><td><span></span>type</td><td>String</td><td>255</td><td><span>是</span></td><td>1</td><td>素材类型</td></tr><tr><td><span></span>content</td><td>String</td><td>65535</td><td><span>是</span></td><td>测试1</td><td>素材内容</td></tr><tr><td><span></span>remark</td><td>String</td><td>255</td><td><span>是</span></td><td>remark</td><td>素材备注</td></tr><tr><td><span></span>intervalType</td><td>String</td><td>255</td><td><span>是</span></td><td>s</td><td>间隔类型（默认值：s）</td></tr><tr><td><span></span>intervalTime</td><td>Number</td><td>10</td><td><span>是</span></td><td>0</td><td>间隔时间（默认值：0）</td></tr><tr><td><span></span>materialType</td><td>String</td><td>255</td><td><span>是</span></td><td>6</td><td>素材类型编码（默认值：6）</td></tr><tr><td><span></span>materialSource</td><td>String</td><td>255</td><td><span>是</span></td><td>WLL</td><td>素材来源（默认值：WLL）</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;taskSource&quot;: 1,
  &quot;taskType&quot;: &quot;10&quot;,
  &quot;taskName&quot;: &quot;企微群发消息11111&quot;,
  &quot;taskSendType&quot;: 1,
  &quot;isEnd&quot;: 0,
  &quot;taskSendTime&quot;: &quot;2025-03-05 16:24:00&quot;,
  &quot;taskEndTime&quot;: &quot;2025-03-05 16:24:59&quot;,
  &quot;taskSendTimeList&quot;: [
    {
      &quot;sendDay&quot;: 1,
      &quot;sendTime&quot;: &quot;2025-03-05 16:24:59&quot;
    }
  ],
  &quot;wechatExecuteList&quot;: [
    {
      &quot;wxId&quot;: &quot;1155&quot;,
      &quot;wxNickname&quot;: &quot;wxNickname&quot;,
      &quot;wxUrl&quot;: &quot;wxUrl&quot;
    }
  ],
  &quot;wechatInfoList&quot;: [
    {
      &quot;wxId&quot;: &quot;1155&quot;,
      &quot;friendKey&quot;: &quot;1128&quot;,
      &quot;friendWxId&quot;: &quot;demo-record-1156&quot;,
      &quot;friendNickname&quot;: &quot;friendNickname&quot;,
      &quot;taskState&quot;: 1,
      &quot;groupMembers&quot;: 1,
      &quot;remarks&quot;: &quot;remarks&quot;
    }
  ],
  &quot;materialViewList&quot;: [
    {
      &quot;type&quot;: &quot;1&quot;,
      &quot;content&quot;: &quot;测试1&quot;,
      &quot;remark&quot;: &quot;remark&quot;,
      &quot;intervalType&quot;: &quot;s&quot;,
      &quot;intervalTime&quot;: 0,
      &quot;materialType&quot;: &quot;6&quot;,
      &quot;materialSource&quot;: &quot;WLL&quot;
    }
  ]
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 基础类型<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><span></span><div><div>body 为 String 基础类型</div><div>示例值：taskKey123456</div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>200</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;成功&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>&quot;taskKey123456&quot;</span>
<span>}</span></pre></div></div><div><div><span></span>失败响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>400</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;&lt;error message&gt;&quot;</span>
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
PLAIN=&#39;{&quot;taskSource&quot;:1,&quot;taskType&quot;:&quot;10&quot;,&quot;taskName&quot;:&quot;企微群发消息11111&quot;,&quot;taskSendType&quot;:1,&quot;isEnd&quot;:0,&quot;taskSendTime&quot;:&quot;2025-03-05 16:24:00&quot;,&quot;taskEndTime&quot;:&quot;2025-03-05 16:24:59&quot;,&quot;taskSendTimeList&quot;:[{&quot;sendDay&quot;:1,&quot;sendTime&quot;:&quot;2025-03-05 16:24:59&quot;}],&quot;wechatExecuteList&quot;:[{&quot;wxId&quot;:&quot;1155&quot;,&quot;wxNickname&quot;:&quot;wxNickname&quot;,&quot;wxUrl&quot;:&quot;wxUrl&quot;}],&quot;wechatInfoList&quot;:[{&quot;wxId&quot;:&quot;1155&quot;,&quot;friendKey&quot;:&quot;1128&quot;,&quot;friendWxId&quot;:&quot;demo-record-1156&quot;,&quot;friendNickname&quot;:&quot;friendNickname&quot;,&quot;taskState&quot;:1,&quot;groupMembers&quot;:1,&quot;remarks&quot;:&quot;remarks&quot;}],&quot;materialViewList&quot;:[{&quot;type&quot;:&quot;1&quot;,&quot;content&quot;:&quot;测试1&quot;,&quot;remark&quot;:&quot;remark&quot;,&quot;intervalType&quot;:&quot;s&quot;,&quot;intervalTime&quot;:0,&quot;materialType&quot;:&quot;6&quot;,&quot;materialSource&quot;:&quot;WLL&quot;}]}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/wll/task/addWllTaskMessage&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const k=a(p,[["render",q]]);export{S as __pageData,k as default};
