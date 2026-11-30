import{_ as n,C as e,o as a,c as r,j as d,a as i,E as s,a5 as u}from"./chunks/framework.BCVhNqiI.js";const x=JSON.parse('{"title":"第三方通话记录导入","description":"手机通话管理","frontmatter":{"title":"第三方通话记录导入","description":"手机通话管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/call/uploadThirdCallRecord","contentType":"application/json","request":"[\\n  {\\n    \\"callActionId\\": \\"a1b2c3d4e5f6789012345678abcdef14\\",\\n    \\"callNumber\\": \\"185xxx7\\",\\n    \\"callSeconds\\": 1,\\n    \\"callDuration\\": \\"111\\",\\n    \\"userId\\": \\"1050\\",\\n    \\"incomingCall\\": 0,\\n    \\"startCallTime\\": 1785360000000,\\n    \\"recordFile\\": \\"https://example.invalid/sample.mp3\\",\\n    \\"hangupDirection\\": 1,\\n    \\"leftChannelUser\\": 1,\\n    \\"simNumber\\": \\"185xxx7\\",\\n    \\"simPhone\\": \\"185xxx7\\",\\n    \\"start\\": 1785360000000,\\n    \\"recordFrom\\": 1,\\n    \\"channel\\": 0,\\n    \\"customerId\\": \\"0000000000000000000000000000041b\\"\\n  }\\n]","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"上传成功\\",\\n  \\"body\\": [\\n    {\\n      \\"startCallTime\\": \\"2026-07-30T05:20:00\\",\\n      \\"callSeconds\\": 1,\\n      \\"incomingCall\\": 0,\\n      \\"recordFile\\": \\"https://example.invalid/sample.mp3\\",\\n      \\"callActionId\\": \\"a1b2c3d4e5f6789012345678abcdef14\\",\\n      \\"recordFrom\\": 1,\\n      \\"hangupDirection\\": 1,\\n      \\"simNumber\\": \\"123xxx\\",\\n      \\"leftChannelUser\\": 1,\\n      \\"start\\": \\"2026-08-06T13:29:46\\",\\n      \\"callNumber\\": \\"123xxx\\",\\n      \\"simPhone\\": \\"123xxx\\",\\n      \\"channel\\": 0,\\n      \\"companyCode\\": \\"company001\\",\\n      \\"ringTime\\": \\"2026-07-30T05:20:00\\",\\n      \\"callDuration\\": \\"111\\",\\n      \\"ringSecond\\": 0,\\n      \\"planCustomerId\\": \\"a1b2c3d4e5f6789012345678abcdef14\\",\\n      \\"customerId\\": \\"0000000000000000000000000000041b\\",\\n      \\"userId\\": \\"1050\\"\\n    }\\n  ]\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/095.md","filePath":"reference/095.md"}'),c={name:"reference/095.md"};function l(q,t,p,m,h,v){const o=e("ApiSandbox");return a(),r("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[i("第三方通话记录导入"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 手机通话管理"),d("span",null,"采集日期 2026-11-26")],-1)),s(o),t[2]||(t[2]=u(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/call/uploadThirdCallRecord</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>无限制</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p><span>第三方通话记录导入，单</span><span>次最多上传30条通话记录</span></p></div></section><section><h2 id="section-3">请求参数（数组元素）<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><span></span><div><div>请求体为对象数组（List），以下为每个数组元素的字段定义</div></div></div><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>callActionId</td><td>String</td><td>50</td><td><span>是</span></td><td>a1b2c3d4e5f6789012345678abcdef14</td><td>第三方唯一通话记录ID，建议32位UUID</td></tr><tr><td>callNumber</td><td>String</td><td>64</td><td><span>是</span></td><td>185xxx7</td><td>通话号码（系统内部加密存储）</td></tr><tr><td>callSeconds</td><td>Number</td><td>11</td><td><span>是</span></td><td>1</td><td>通话秒数</td></tr><tr><td>callDuration</td><td>String</td><td>11</td><td>否</td><td>111</td><td>通话时长（秒，字符串形式）</td></tr><tr><td>userId</td><td>String</td><td>64</td><td><span>是</span></td><td>1050</td><td>用户ID</td></tr><tr><td>incomingCall</td><td>Number</td><td>11</td><td><span>是</span></td><td>0</td><td>呼入呼出标识：\`1\`=呼入，\`0\`=呼出</td></tr><tr><td>startCallTime</td><td>Number</td><td>11</td><td>否</td><td>1785360000000</td><td>通话开始时间，**epoch 毫秒时间戳**（如 \`1785360000000\`）</td></tr><tr><td>recordFile</td><td>String</td><td>200</td><td>否</td><td>https://example.invalid/sample.mp3</td><td>录音文件URL</td></tr><tr><td>hangupDirection</td><td>Number</td><td>11</td><td>否</td><td>1</td><td>挂机方向：\`1\`=自己挂机，\`2\`=对方挂机 </td></tr><tr><td>leftChannelUser</td><td>Number</td><td>11</td><td>否</td><td>1</td><td>左声道用户标识</td></tr><tr><td>simNumber</td><td>String</td><td>64</td><td>否</td><td>185xxx7</td><td>SIM卡号码（ICCID）</td></tr><tr><td>simPhone</td><td>String</td><td>64</td><td>否</td><td>185xxx7</td><td>SIM卡手机号</td></tr><tr><td>start</td><td>Number</td><td>11</td><td><span>是</span></td><td>1785360000000</td><td>通话开始时间，**epoch 毫秒时间戳**（如 \`1785360000000\`）</td></tr><tr><td>recordFrom</td><td>Number</td><td>11</td><td>否</td><td>1</td><td>录音来源</td></tr><tr><td>channel</td><td>Number</td><td>11</td><td>否</td><td>1</td><td>外呼方式：1-AI外呼、空或0-人工外呼</td></tr><tr><td>customerId</td><td>String</td><td>64</td><td>否</td><td>0000000000000000000000000000041b</td><td>客户id（客户唯一标记id）</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON（数组）<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>[
  {
    &quot;callActionId&quot;: &quot;a1b2c3d4e5f6789012345678abcdef14&quot;,
    &quot;callNumber&quot;: &quot;185xxx7&quot;,
    &quot;callSeconds&quot;: 1,
    &quot;callDuration&quot;: &quot;111&quot;,
    &quot;userId&quot;: &quot;1050&quot;,
    &quot;incomingCall&quot;: 0,
    &quot;startCallTime&quot;: 1785360000000,
    &quot;recordFile&quot;: &quot;https://example.invalid/sample.mp3&quot;,
    &quot;hangupDirection&quot;: 1,
    &quot;leftChannelUser&quot;: 1,
    &quot;simNumber&quot;: &quot;185xxx7&quot;,
    &quot;simPhone&quot;: &quot;185xxx7&quot;,
    &quot;start&quot;: 1785360000000,
    &quot;recordFrom&quot;: 1,
    &quot;channel&quot;: 0,
    &quot;customerId&quot;: &quot;0000000000000000000000000000041b&quot;
  }
]</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>startCallTime</td><td>String</td><td>20</td><td>否</td><td>2026-07-30T05:20:00</td><td>接通时间 2026-07-30T05:20:00</td></tr><tr><td>callSeconds</td><td>Number</td><td>11</td><td>否</td><td>1</td><td>通话秒数</td></tr><tr><td>incomingCall</td><td>Number</td><td>11</td><td>否</td><td>0</td><td>呼入/呼出标识</td></tr><tr><td>recordFile</td><td>String</td><td>200</td><td>否</td><td>https://example.invalid/sample.mp3</td><td>录音文件URL</td></tr><tr><td>callActionId</td><td>String</td><td>50</td><td>否</td><td>a1b2c3d4e5f6789012345678abcdef14</td><td>通话记录ID唯一</td></tr><tr><td>recordFrom</td><td>Number</td><td>11</td><td>否</td><td>1</td><td>录音来源</td></tr><tr><td>hangupDirection</td><td>Number</td><td>11</td><td>否</td><td>1</td><td>挂断方向</td></tr><tr><td>simNumber</td><td>String</td><td>64</td><td>否</td><td>123xxx</td><td>sim卡号</td></tr><tr><td>leftChannelUser</td><td>Number</td><td>11</td><td>否</td><td>1</td><td>左通道用户</td></tr><tr><td>start</td><td>String</td><td>20</td><td>否</td><td>2026-08-06T13:29:46</td><td>开始时间</td></tr><tr><td>callNumber</td><td>String</td><td>20</td><td>否</td><td>123xxx</td><td>客户号码</td></tr><tr><td>simPhone</td><td>String</td><td>20</td><td>否</td><td>123xxx</td><td>sim手机号</td></tr><tr><td>channel</td><td>Number</td><td>11</td><td>否</td><td>0</td><td>外呼方式：1-AI外呼、空或0-人工外呼</td></tr><tr><td>companyCode</td><td>String</td><td>50</td><td>否</td><td>company001</td><td>企业码</td></tr><tr><td>ringTime</td><td>String</td><td>20</td><td>否</td><td>2026-07-30T05:20:00</td><td>响铃时间</td></tr><tr><td>callDuration</td><td>String</td><td>11</td><td>否</td><td>111</td><td>通话时长（秒，字符串形式）</td></tr><tr><td>ringSecond</td><td>Number</td><td>11</td><td>否</td><td>0</td><td>响铃时长（秒）</td></tr><tr><td>planCustomerId</td><td>String</td><td>64</td><td>否</td><td>a1b2c3d4e5f6789012345678abcdef14</td><td>客户ID</td></tr><tr><td>customerId</td><td>String</td><td>64</td><td>否</td><td>0000000000000000000000000000041b</td><td>客户ID（客户唯一标记id）</td></tr><tr><td>userId</td><td>String</td><td>64</td><td>否</td><td>1050</td><td>用户ID</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;上传成功&quot;,
  &quot;body&quot;: [
    {
      &quot;startCallTime&quot;: &quot;2026-07-30T05:20:00&quot;,
      &quot;callSeconds&quot;: 1,
      &quot;incomingCall&quot;: 0,
      &quot;recordFile&quot;: &quot;https://example.invalid/sample.mp3&quot;,
      &quot;callActionId&quot;: &quot;a1b2c3d4e5f6789012345678abcdef14&quot;,
      &quot;recordFrom&quot;: 1,
      &quot;hangupDirection&quot;: 1,
      &quot;simNumber&quot;: &quot;123xxx&quot;,
      &quot;leftChannelUser&quot;: 1,
      &quot;start&quot;: &quot;2026-08-06T13:29:46&quot;,
      &quot;callNumber&quot;: &quot;123xxx&quot;,
      &quot;simPhone&quot;: &quot;123xxx&quot;,
      &quot;channel&quot;: 0,
      &quot;companyCode&quot;: &quot;company001&quot;,
      &quot;ringTime&quot;: &quot;2026-07-30T05:20:00&quot;,
      &quot;callDuration&quot;: &quot;111&quot;,
      &quot;ringSecond&quot;: 0,
      &quot;planCustomerId&quot;: &quot;a1b2c3d4e5f6789012345678abcdef14&quot;,
      &quot;customerId&quot;: &quot;0000000000000000000000000000041b&quot;,
      &quot;userId&quot;: &quot;1050&quot;
    }
  ]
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
PLAIN=&#39;[{&quot;callActionId&quot;:&quot;a1b2c3d4e5f6789012345678abcdef14&quot;,&quot;callNumber&quot;:&quot;185xxx7&quot;,&quot;callSeconds&quot;:1,&quot;callDuration&quot;:&quot;111&quot;,&quot;userId&quot;:&quot;1050&quot;,&quot;incomingCall&quot;:0,&quot;startCallTime&quot;:1785360000000,&quot;recordFile&quot;:&quot;https://example.invalid/sample.mp3&quot;,&quot;hangupDirection&quot;:1,&quot;leftChannelUser&quot;:1,&quot;simNumber&quot;:&quot;185xxx7&quot;,&quot;simPhone&quot;:&quot;185xxx7&quot;,&quot;start&quot;:1785360000000,&quot;recordFrom&quot;:1,&quot;channel&quot;:0,&quot;customerId&quot;:&quot;0000000000000000000000000000041b&quot;}]&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/call/uploadThirdCallRecord&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const S=n(c,[["render",l]]);export{x as __pageData,S as default};
