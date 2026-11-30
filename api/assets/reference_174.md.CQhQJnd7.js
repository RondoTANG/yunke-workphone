import{_ as n,C as s,o,c as a,j as d,a as i,E as p,a5 as r}from"./chunks/framework.BCVhNqiI.js";const g=JSON.parse('{"title":"推送消息给手机端","description":"手机消息推送管理","frontmatter":{"title":"推送消息给手机端","description":"手机消息推送管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/message/addMessageList","contentType":"application/json","request":"[\\n  {\\n    \\"imei\\": \\"000000000000000\\",\\n    \\"phone\\": \\"13800000000\\",\\n    \\"msgType\\": 1,\\n    \\"msgTitle\\": \\"系统升级通知\\",\\n    \\"msgContent\\": \\"系统将于今晚升级\\",\\n    \\"hyperlink\\": \\"https://example.invalid/resource\\",\\n    \\"push\\": 1,\\n    \\"extFieldJson\\": \\"{\\\\\\"key\\\\\\":\\\\\\"value\\\\\\"}\\",\\n    \\"force\\": 1\\n  }\\n]","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"新增成功\\",\\n  \\"body\\": [\\n    {\\n      \\"index\\": 0,\\n      \\"success\\": true\\n    }\\n  ]\\n}","failure":"{\\n  \\"code\\": 400,\\n  \\"message\\": \\"<error message>\\"\\n}"}},"headers":[],"relativePath":"reference/174.md","filePath":"reference/174.md"}'),u={name:"reference/174.md"};function c(q,t,h,v,l,m){const e=s("ApiSandbox");return o(),a("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[i("推送消息给手机端"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 手机消息推送管理"),d("span",null,"采集日期 2026-11-26")],-1)),p(e),t[2]||(t[2]=r(`<div class="source-content"><div><div><div></div><div><span>高级版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/message/addMessageList</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>20次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>给手机工作台发送自定义消息，系统只保留最近1个月发送的自定义消息</p></div></section><section><h2 id="section-3">请求参数（数组元素）<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><span></span><div><div>请求体为对象数组（List），以下为每个数组元素的字段定义</div></div></div><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>imei</td><td>String</td><td>50</td><td>否</td><td>000000000000000</td><td>用户IMEI，与 phone 二选一</td></tr><tr><td>phone</td><td>String</td><td>20</td><td>否</td><td>13800000000</td><td>用户手机号，与 imei 二选一</td></tr><tr><td>msgType</td><td>Number</td><td>20</td><td>否</td><td>1</td><td>消息类型标识</td></tr><tr><td>msgTitle</td><td>String</td><td>100</td><td><span>是</span></td><td>系统升级通知</td><td>消息标题（每条必填）</td></tr><tr><td>msgContent</td><td>String</td><td>500</td><td>否</td><td>系统将于今晚升级</td><td>消息内容</td></tr><tr><td>hyperlink</td><td>String</td><td>300</td><td>否</td><td>https://example.invalid/resource</td><td>超链接地址，有值则手机端跳转</td></tr><tr><td>push</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>是否推送手机端，1推送 2不推送，默认1</td></tr><tr><td>extFieldJson</td><td>String</td><td>500</td><td>否</td><td>{&quot;key&quot;:&quot;value&quot;}</td><td>扩展字段JSON，compact后≤500字符</td></tr><tr><td>force</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>是否强制提醒，0不强制 1强制</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON（数组）<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>[
  {
    &quot;imei&quot;: &quot;000000000000000&quot;,
    &quot;phone&quot;: &quot;13800000000&quot;,
    &quot;msgType&quot;: 1,
    &quot;msgTitle&quot;: &quot;系统升级通知&quot;,
    &quot;msgContent&quot;: &quot;系统将于今晚升级&quot;,
    &quot;hyperlink&quot;: &quot;https://example.invalid/resource&quot;,
    &quot;push&quot;: 1,
    &quot;extFieldJson&quot;: &quot;{\\&quot;key\\&quot;:\\&quot;value\\&quot;}&quot;,
    &quot;force&quot;: 1
  }
]</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>index</td><td>Number</td><td>10</td><td><span>是</span></td><td>0</td><td>索引位置，对应请求数组下标</td></tr><tr><td>success</td><td>Boolean</td><td>-</td><td><span>是</span></td><td>true</td><td>该条是否处理成功</td></tr><tr><td>failMessage</td><td>String</td><td>200</td><td>否</td><td>标题不能为空</td><td>失败原因，success=false时返回</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>200</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;新增成功&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>[</span>
    <span>{</span>
      <span>&quot;index&quot;</span>: <span>0</span><span>,</span>
      <span>&quot;success&quot;</span>: <span>true</span>
    <span>}</span>
  <span>]</span>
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
PLAIN=&#39;[{&quot;imei&quot;:&quot;000000000000000&quot;,&quot;phone&quot;:&quot;[手机号已脱敏]&quot;,&quot;msgType&quot;:1,&quot;msgTitle&quot;:&quot;系统升级通知&quot;,&quot;msgContent&quot;:&quot;系统将于今晚升级&quot;,&quot;hyperlink&quot;:&quot;https://example.invalid/resource&quot;,&quot;push&quot;:1,&quot;extFieldJson&quot;:&quot;{\\&quot;key\\&quot;:\\&quot;value\\&quot;}&quot;,&quot;force&quot;:1}]&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/message/addMessageList&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const S=n(u,[["render",c]]);export{g as __pageData,S as default};
