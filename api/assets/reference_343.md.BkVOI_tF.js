import{_ as a,C as s,o as p,c as o,j as n,a as e,E as i,a5 as r}from"./chunks/framework.BCVhNqiI.js";const b=JSON.parse('{"title":"企微加微动作员工日统计","description":"数据统计","frontmatter":{"title":"企微加微动作员工日统计","description":"数据统计","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/stats/qywx/addfriend/employee/day","contentType":"application/json","request":"{\\n  \\"ymd\\": \\"2026-11-15\\",\\n  \\"userIds\\": [\\n    \\"p_88231\\"\\n  ]\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"success\\",\\n  \\"body\\": {\\n    \\"dataReady\\": true,\\n    \\"latestYmd\\": \\"2026-11-15\\",\\n    \\"total\\": 1,\\n    \\"list\\": [\\n      {\\n        \\"userId\\": \\"demo-record-1180\\",\\n        \\"ymd\\": \\"2026-11-15\\",\\n        \\"addFriendCount\\": 8,\\n        \\"activeAddFriendCount\\": 6,\\n        \\"addGroupCount\\": 2,\\n        \\"name\\": \\"张三\\",\\n        \\"phone\\": \\"138xxxx1234\\",\\n        \\"deptId\\": \\"1181\\",\\n        \\"deptName\\": \\"示例人员\\"\\n      }\\n    ]\\n  }\\n}","failure":"{\\n  \\"code\\": 80024,\\n  \\"message\\": \\"查询日期数据未就绪，当日数据刷新中\\",\\n  \\"body\\": {\\n    \\"dataReady\\": false,\\n    \\"latestYmd\\": \\"2026-11-14\\",\\n    \\"total\\": 0,\\n    \\"list\\": []\\n  }\\n}"}},"headers":[],"relativePath":"reference/343.md","filePath":"reference/343.md"}'),u={name:"reference/343.md"};function c(q,t,h,v,l,m){const d=s("ApiSandbox");return p(),o("div",null,[t[0]||(t[0]=n("h1",{id:"top"},[e("企微加微动作员工日统计"),n("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=n("div",{class:"source-note"},[n("span",null,"API文档 / 数据统计"),n("span",null,"采集日期 2026-11-26")],-1)),i(d),t[2]||(t[2]=r(`<div class="source-content"><div><div><div></div><div><span>高级版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/stats/qywx/addfriend/employee/day</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>10次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>按日查询企业员工<strong>企业微信</strong>加好友动作统计，单次返回该企业当日全部有加好友动作的员工记录（不分页）。</p><p>返回字段包括：当日企微新增好友数、当日企微主动新增好友数、当日加入群聊数；每条记录附带员工基础信息（姓名、手机号、员工账号ID、部门ID、部门名称）。</p><p>与《微信加微动作员工日统计》的关系：两个接口分别是微信侧 / 企业微信侧的同类统计，两者数据相互独立，可并列使用。</p><p>多账号说明：员工绑定多个企业微信账号时，各账号数据<strong>累加</strong>统计。</p><p>出行说明：当日各项加好友、加群指标均为 0（无任何加好友或加群动作）的员工不出现在返回列表中。</p><p>数据就绪说明：数据每日凌晨加工；当日数据为加工时点的中间值，完整终值次日固定；查询尚未就绪的日期会返回未就绪错误码，并在响应中告知当前可查到的最新日期（latestYmd）；如需稳定对账，建议按 T+1 口径取数。</p><p>调用约定：每个企业每分钟最多调用 10 次；如需查询历史区间数据，请按日逐次调用。</p><p>权限要求：需开通<strong>高级版</strong>权限，并完成 IP 白名单配置。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>ymd</td><td>String</td><td>10</td><td><span>是</span></td><td>2026-11-15</td><td>查询日期，格式 yyyy-MM-dd，仅支持单日查询（必填）</td></tr><tr><td>userIds</td><td>Array&lt;String&gt;</td><td>-</td><td>否</td><td>[&quot;p_88231&quot;]</td><td>员工账号ID列表，最多 500 个；不传或为空时返回当日全部有数据的员工</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;ymd&quot;</span>: <span>&quot;2026-11-15&quot;</span><span>,</span>
  <span>&quot;userIds&quot;</span>: <span>[</span>
    <span>&quot;p_88231&quot;</span>
  <span>]</span>
<span>}</span></pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>dataReady</td><td>Boolean</td><td>-</td><td><span>是</span></td><td>true</td><td>查询日期的数据是否已生成；false 表示该日数据尚未就绪（latestYmd 为当前可查到的最新日期）</td></tr><tr><td><span></span>latestYmd</td><td>String</td><td>10</td><td><span>是</span></td><td>2026-11-15</td><td>当前已生成数据的最新日期（yyyy-MM-dd）；无数据时不返回</td></tr><tr><td><span></span>total</td><td>Number</td><td>-</td><td><span>是</span></td><td>1</td><td>当日有加好友或加群动作的员工数（等于 list 中的记录数）</td></tr><tr><td><span></span>list</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>-</td><td>员工企业微信加好友动作统计记录列表（每位员工一条；当日无动作的员工不出行）</td></tr><tr><td><span></span>userId</td><td>String</td><td>32</td><td><span>是</span></td><td>demo-record-1180</td><td>员工账号ID（与请求参数 userIds 的标识一致）</td></tr><tr><td><span></span>ymd</td><td>String</td><td>10</td><td><span>是</span></td><td>2026-11-15</td><td>统计日期（等于请求参数 ymd）</td></tr><tr><td><span></span>addFriendCount</td><td>Number</td><td>-</td><td><span>是</span></td><td>8</td><td>当日企微新增好友数（多账号累加）</td></tr><tr><td><span></span>activeAddFriendCount</td><td>Number</td><td>-</td><td><span>是</span></td><td>6</td><td>当日企微主动新增好友数（多账号累加）</td></tr><tr><td><span></span>addGroupCount</td><td>Number</td><td>-</td><td><span>是</span></td><td>2</td><td>当日加入群聊数（多账号累加）</td></tr><tr><td><span></span>name</td><td>String</td><td>64</td><td>否</td><td>张三</td><td>员工姓名</td></tr><tr><td><span></span>phone</td><td>String</td><td>11</td><td>否</td><td>138xxxx1234</td><td>员工手机号</td></tr><tr><td><span></span>deptId</td><td>String</td><td>32</td><td>否</td><td>1181</td><td>所属部门ID；员工无部门归属时返回空字符串</td></tr><tr><td><span></span>deptName</td><td>String</td><td>64</td><td>否</td><td>示例人员</td><td>所属部门名称；员工无部门归属时返回空字符串</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;success&quot;,
  &quot;body&quot;: {
    &quot;dataReady&quot;: true,
    &quot;latestYmd&quot;: &quot;2026-11-15&quot;,
    &quot;total&quot;: 1,
    &quot;list&quot;: [
      {
        &quot;userId&quot;: &quot;demo-record-1180&quot;,
        &quot;ymd&quot;: &quot;2026-11-15&quot;,
        &quot;addFriendCount&quot;: 8,
        &quot;activeAddFriendCount&quot;: 6,
        &quot;addGroupCount&quot;: 2,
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
    <span>&quot;latestYmd&quot;</span>: <span>&quot;2026-11-14&quot;</span><span>,</span>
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
PLAIN=<span>&#39;{&quot;ymd&quot;:&quot;2026-11-15&quot;,&quot;userIds&quot;:[&quot;p_88231&quot;]}&#39;</span>
CIPHER=$(printf <span>&#39;%s&#39;</span> <span>&quot;$PLAIN&quot;</span> | openssl enc -aes-128-ecb <span>-K</span> <span>&quot;$AES_KEY&quot;</span> -nosalt | base64 | tr <span>-d</span> <span>&#39;\\n&#39;</span> | tr <span>&#39;+/&#39;</span> <span>&#39;-_&#39;</span> | tr <span>-d</span> <span>&#39;=&#39;</span>)
BODY=<span>&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;</span>

curl <span>-X</span> POST <span>&#39;https://open2.yunkecn.com/open/v3/stats/qywx/addfriend/employee/day&#39;</span> <span>\\</span>
  <span>-H</span> <span>&quot;X-Request-Encrypted: true&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;company: \${COMPANY_CODE}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;userId: \${USER_ID}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;timestamp: \${TIMESTAMP}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;sign: \${SIGN}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;Content-Type: application/json&quot;</span> <span>\\</span>
  <span>-d</span> <span>&quot;$BODY&quot;</span></pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const S=a(u,[["render",c]]);export{b as __pageData,S as default};
