import{_ as a,C as s,o,c as p,j as n,a as e,E as u,a5 as r}from"./chunks/framework.BCVhNqiI.js";const y=JSON.parse('{"title":"员工微信沟通统计","description":"数据统计","frontmatter":{"title":"员工微信沟通统计","description":"数据统计","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/stats/wechat/employee/day","contentType":"application/json","request":"{\\n  \\"ymd\\": \\"2026-10-12\\",\\n  \\"userIds\\": [\\n    \\"p_88231\\"\\n  ]\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"success\\",\\n  \\"body\\": {\\n    \\"dataReady\\": true,\\n    \\"latestYmd\\": \\"2026-10-12\\",\\n    \\"total\\": 1,\\n    \\"list\\": [\\n      {\\n        \\"userId\\": \\"demo-record-1180\\",\\n        \\"ymd\\": \\"2026-10-12\\",\\n        \\"msgSendCount\\": 312,\\n        \\"msgRecvCount\\": 268,\\n        \\"groupMsgSendCount\\": 94,\\n        \\"groupMsgRecvCount\\": 210,\\n        \\"sendFirstCount\\": 17,\\n        \\"talkerCount\\": 36,\\n        \\"voiceInCount\\": 5,\\n        \\"voiceInConnectCount\\": 5,\\n        \\"voiceInDuration\\": 420,\\n        \\"voiceOutCount\\": 9,\\n        \\"voiceOutConnectCount\\": 8,\\n        \\"voiceOutDuration\\": 1020,\\n        \\"videoInCount\\": 2,\\n        \\"videoInConnectCount\\": 2,\\n        \\"videoInDuration\\": 180,\\n        \\"videoOutCount\\": 3,\\n        \\"videoOutConnectCount\\": 3,\\n        \\"videoOutDuration\\": 260,\\n        \\"name\\": \\"张三\\",\\n        \\"phone\\": \\"138xxxx1234\\",\\n        \\"deptId\\": \\"1181\\",\\n        \\"deptName\\": \\"示例人员\\"\\n      }\\n    ]\\n  }\\n}","failure":"{\\n  \\"code\\": 80024,\\n  \\"message\\": \\"查询日期数据未就绪，当日数据刷新中\\",\\n  \\"body\\": {\\n    \\"dataReady\\": false,\\n    \\"latestYmd\\": \\"2026-10-12\\",\\n    \\"total\\": 0,\\n    \\"list\\": []\\n  }\\n}"}},"headers":[],"relativePath":"reference/337.md","filePath":"reference/337.md"}'),i={name:"reference/337.md"};function c(q,t,v,h,l,m){const d=s("ApiSandbox");return o(),p("div",null,[t[0]||(t[0]=n("h1",{id:"top"},[e("员工微信沟通统计"),n("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=n("div",{class:"source-note"},[n("span",null,"API文档 / 数据统计"),n("span",null,"采集日期 2026-11-26")],-1)),u(d),t[2]||(t[2]=r(`<div class="source-content"><div><div><div></div><div><span>高级版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/stats/wechat/employee/day</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>10次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>查询某一天企业员工用微信沟通的情况：消息收发、群消息、首次主动联系、联系好友数，以及语音/视频通话的次数与时长。一次调用返回当天全部员工的统计行，不需要分页。</p><p>数据更新时间：统计数据按天生成，当天数据要到次日凌晨才能查询。查询尚未生成的日期时，接口返回「数据未就绪」提示（code=80024），并在返回的 latestYmd 字段中给出当前最新可查的日期。</p><p>返回字段固定：微信消息发送与接收条数、群消息发送与接收条数、员工先发送第一条消息的好友数量（按好友去重）、当天联系过的好友数量（按好友去重），以及语音/视频通话的来电/去电次数、接通次数与时长；每行同时附带员工基础信息（姓名、手机号、员工账号ID、部门ID、部门名称）。同一员工有多个微信号时，数据已合并到该员工名下。</p><p>调用约定：每个企业每分钟最多调用 10 次；如需一段历史数据（如整个 10 月），请按天逐日调用。</p><p>权限要求：需开通<strong>高级版</strong>权限，并完成 IP 白名单配置。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>ymd</td><td>String</td><td>10</td><td><span>是</span></td><td>2026-10-12</td><td>要查询的日期，格式 yyyy-MM-dd，只能查单日</td></tr><tr><td>userIds</td><td>Array&lt;String&gt;</td><td>-</td><td>否</td><td>[&quot;p_88231&quot;]</td><td>要查询的员工账号ID列表，最多 500 个；不传时返回当天全部有数据的员工</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;ymd&quot;</span>: <span>&quot;2026-10-12&quot;</span><span>,</span>
  <span>&quot;userIds&quot;</span>: <span>[</span>
    <span>&quot;p_88231&quot;</span>
  <span>]</span>
<span>}</span></pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>dataReady</td><td>Boolean</td><td>-</td><td><span>是</span></td><td>true</td><td>查询日期的数据是否已生成；false 表示该日期数据尚未生成</td></tr><tr><td><span></span>latestYmd</td><td>String</td><td>10</td><td><span>是</span></td><td>2026-10-12</td><td>数据已生成到的最新日期（yyyy-MM-dd）；无数据时不返回</td></tr><tr><td><span></span>total</td><td>Number</td><td>-</td><td><span>是</span></td><td>1</td><td>当天有统计数据的员工人数（等于 list 的行数）</td></tr><tr><td><span></span>list</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>-</td><td>员工微信沟通统计列表，每位员工一行</td></tr><tr><td><span></span>userId</td><td>String</td><td>32</td><td><span>是</span></td><td>demo-record-1180</td><td>员工账号ID（与请求参数 userIds 中的标识相同）</td></tr><tr><td><span></span>ymd</td><td>String</td><td>10</td><td><span>是</span></td><td>2026-10-12</td><td>统计日期（等于请求参数 ymd）</td></tr><tr><td><span></span>msgSendCount</td><td>Number</td><td>-</td><td><span>是</span></td><td>312</td><td>发送的微信消息条数</td></tr><tr><td><span></span>msgRecvCount</td><td>Number</td><td>-</td><td><span>是</span></td><td>268</td><td>接收的微信消息条数</td></tr><tr><td><span></span>groupMsgSendCount</td><td>Number</td><td>-</td><td><span>是</span></td><td>94</td><td>在群里发送的消息条数</td></tr><tr><td><span></span>groupMsgRecvCount</td><td>Number</td><td>-</td><td><span>是</span></td><td>210</td><td>在群里接收的消息条数</td></tr><tr><td><span></span>sendFirstCount</td><td>Number</td><td>-</td><td><span>是</span></td><td>17</td><td>员工先发送第一条消息的好友数量（按好友去重）</td></tr><tr><td><span></span>talkerCount</td><td>Number</td><td>-</td><td><span>是</span></td><td>36</td><td>当天联系过的好友数量（按好友去重）</td></tr><tr><td><span></span>voiceInCount</td><td>Number</td><td>-</td><td><span>是</span></td><td>5</td><td>语音来电次数</td></tr><tr><td><span></span>voiceInConnectCount</td><td>Number</td><td>-</td><td><span>是</span></td><td>5</td><td>语音来电接通次数</td></tr><tr><td><span></span>voiceInDuration</td><td>Number</td><td>-</td><td><span>是</span></td><td>420</td><td>语音来电时长（秒）</td></tr><tr><td><span></span>voiceOutCount</td><td>Number</td><td>-</td><td><span>是</span></td><td>9</td><td>语音去电次数</td></tr><tr><td><span></span>voiceOutConnectCount</td><td>Number</td><td>-</td><td><span>是</span></td><td>8</td><td>语音去电接通次数</td></tr><tr><td><span></span>voiceOutDuration</td><td>Number</td><td>-</td><td><span>是</span></td><td>1020</td><td>语音去电时长（秒）</td></tr><tr><td><span></span>videoInCount</td><td>Number</td><td>-</td><td><span>是</span></td><td>2</td><td>视频来电次数</td></tr><tr><td><span></span>videoInConnectCount</td><td>Number</td><td>-</td><td><span>是</span></td><td>2</td><td>视频来电接通次数</td></tr><tr><td><span></span>videoInDuration</td><td>Number</td><td>-</td><td><span>是</span></td><td>180</td><td>视频来电时长（秒）</td></tr><tr><td><span></span>videoOutCount</td><td>Number</td><td>-</td><td><span>是</span></td><td>3</td><td>视频去电次数</td></tr><tr><td><span></span>videoOutConnectCount</td><td>Number</td><td>-</td><td><span>是</span></td><td>3</td><td>视频去电接通次数</td></tr><tr><td><span></span>videoOutDuration</td><td>Number</td><td>-</td><td><span>是</span></td><td>260</td><td>视频去电时长（秒）</td></tr><tr><td><span></span>name</td><td>String</td><td>64</td><td>否</td><td>张三</td><td>员工姓名</td></tr><tr><td><span></span>phone</td><td>String</td><td>11</td><td>否</td><td>138xxxx1234</td><td>员工手机号</td></tr><tr><td><span></span>deptId</td><td>String</td><td>32</td><td>否</td><td>1181</td><td>所属部门ID（无部门归属时该字段值为空字符串（&quot;&quot;））</td></tr><tr><td><span></span>deptName</td><td>String</td><td>64</td><td>否</td><td>示例人员</td><td>所属部门名称（无部门归属时该字段值为空字符串（&quot;&quot;））</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;success&quot;,
  &quot;body&quot;: {
    &quot;dataReady&quot;: true,
    &quot;latestYmd&quot;: &quot;2026-10-12&quot;,
    &quot;total&quot;: 1,
    &quot;list&quot;: [
      {
        &quot;userId&quot;: &quot;demo-record-1180&quot;,
        &quot;ymd&quot;: &quot;2026-10-12&quot;,
        &quot;msgSendCount&quot;: 312,
        &quot;msgRecvCount&quot;: 268,
        &quot;groupMsgSendCount&quot;: 94,
        &quot;groupMsgRecvCount&quot;: 210,
        &quot;sendFirstCount&quot;: 17,
        &quot;talkerCount&quot;: 36,
        &quot;voiceInCount&quot;: 5,
        &quot;voiceInConnectCount&quot;: 5,
        &quot;voiceInDuration&quot;: 420,
        &quot;voiceOutCount&quot;: 9,
        &quot;voiceOutConnectCount&quot;: 8,
        &quot;voiceOutDuration&quot;: 1020,
        &quot;videoInCount&quot;: 2,
        &quot;videoInConnectCount&quot;: 2,
        &quot;videoInDuration&quot;: 180,
        &quot;videoOutCount&quot;: 3,
        &quot;videoOutConnectCount&quot;: 3,
        &quot;videoOutDuration&quot;: 260,
        &quot;name&quot;: &quot;张三&quot;,
        &quot;phone&quot;: &quot;138xxxx1234&quot;,
        &quot;deptId&quot;: &quot;1181&quot;,
        &quot;deptName&quot;: &quot;示例人员&quot;
      }
    ]
  }
}</pre></div></div><div><div><span></span>失败响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>80024</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;查询日期数据未就绪，当日数据刷新中&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>{</span>
    <span>&quot;dataReady&quot;</span>: <span>false</span><span>,</span>
    <span>&quot;latestYmd&quot;</span>: <span>&quot;2026-10-12&quot;</span><span>,</span>
    <span>&quot;total&quot;</span>: <span>0</span><span>,</span>
    <span>&quot;list&quot;</span>: <span>[</span><span>]</span>
  <span>}</span>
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
PLAIN=<span>&#39;{&quot;ymd&quot;:&quot;2026-10-12&quot;,&quot;userIds&quot;:[&quot;p_88231&quot;]}&#39;</span>
CIPHER=$(printf <span>&#39;%s&#39;</span> <span>&quot;$PLAIN&quot;</span> | openssl enc -aes-128-ecb <span>-K</span> <span>&quot;$AES_KEY&quot;</span> -nosalt | base64 | tr <span>-d</span> <span>&#39;\\n&#39;</span> | tr <span>&#39;+/&#39;</span> <span>&#39;-_&#39;</span> | tr <span>-d</span> <span>&#39;=&#39;</span>)
BODY=<span>&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;</span>

curl <span>-X</span> POST <span>&#39;https://open2.yunkecn.com/open/v3/stats/wechat/employee/day&#39;</span> <span>\\</span>
  <span>-H</span> <span>&quot;X-Request-Encrypted: true&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;company: \${COMPANY_CODE}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;userId: \${USER_ID}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;timestamp: \${TIMESTAMP}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;sign: \${SIGN}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;Content-Type: application/json&quot;</span> <span>\\</span>
  <span>-d</span> <span>&quot;$BODY&quot;</span></pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const b=a(i,[["render",c]]);export{y as __pageData,b as default};
