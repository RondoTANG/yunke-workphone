import{_ as s,C as p,o as d,c as e,j as a,a as o,E as i,a5 as r}from"./chunks/framework.BCVhNqiI.js";const b=JSON.parse('{"title":"SIM卡状态和运营商查询","description":"手机设备管理","frontmatter":{"title":"SIM卡状态和运营商查询","description":"手机设备管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/simstatus/conditionItem","contentType":"application/json","request":"{}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"查询成功\\",\\n  \\"body\\": {\\n    \\"operators\\": [\\n      {\\n        \\"itemValue\\": \\"1\\",\\n        \\"itemText\\": \\"中国移动\\"\\n      }\\n    ],\\n    \\"status\\": [\\n      {\\n        \\"itemValue\\": \\"1\\",\\n        \\"itemText\\": \\"已准备好\\"\\n      }\\n    ]\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/152.md","filePath":"reference/152.md"}'),c={name:"reference/152.md"};function u(v,n,h,l,q,m){const t=p("ApiSandbox");return d(),e("div",null,[n[0]||(n[0]=a("h1",{id:"top"},[o("SIM卡状态和运营商查询"),a("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),n[1]||(n[1]=a("div",{class:"source-note"},[a("span",null,"API文档 / 手机设备管理"),a("span",null,"采集日期 2026-11-26")],-1)),i(t),n[2]||(n[2]=r(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/simstatus/conditionItem</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>1次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>获取SIM状态，以及SIM对应的运营商信息。</p><p>注意：另一个查询SIM卡插拔状态接口时，需要传入此处获取到的参数值。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div>该接口无请求参数</div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span><span>}</span></pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>operators</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>-</td><td>运营商列表，内部包含itemValue和itemText字段</td></tr><tr><td><span></span>itemValue</td><td>String</td><td>200</td><td><span>是</span></td><td>1</td><td>运营商下拉选项值</td></tr><tr><td><span></span>itemText</td><td>String</td><td>500</td><td><span>是</span></td><td>中国移动</td><td>运营商下拉选项值文本描述</td></tr><tr><td><span></span>status</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>-</td><td>sim卡状态列表，内部包含itemValue和itemText字段</td></tr><tr><td><span></span>itemValue</td><td>String</td><td>200</td><td><span>是</span></td><td>1</td><td>SIM卡状态下拉选项值</td></tr><tr><td><span></span>itemText</td><td>String</td><td>500</td><td><span>是</span></td><td>已准备好</td><td>SIM卡状态下拉选项值文本描述</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>200</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;查询成功&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>{</span>
    <span>&quot;operators&quot;</span>: <span>[</span>
      <span>{</span>
        <span>&quot;itemValue&quot;</span>: <span>&quot;1&quot;</span><span>,</span>
        <span>&quot;itemText&quot;</span>: <span>&quot;中国移动&quot;</span>
      <span>}</span>
    <span>]</span><span>,</span>
    <span>&quot;status&quot;</span>: <span>[</span>
      <span>{</span>
        <span>&quot;itemValue&quot;</span>: <span>&quot;1&quot;</span><span>,</span>
        <span>&quot;itemText&quot;</span>: <span>&quot;已准备好&quot;</span>
      <span>}</span>
    <span>]</span>
  <span>}</span>
<span>}</span></pre></div></div><div><div><span></span>失败响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>500</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;&lt;error message&gt;&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>null</span>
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
PLAIN=<span>&#39;{}&#39;</span>
CIPHER=$(printf <span>&#39;%s&#39;</span> <span>&quot;$PLAIN&quot;</span> | openssl enc -aes-128-ecb <span>-K</span> <span>&quot;$AES_KEY&quot;</span> -nosalt | base64 | tr <span>-d</span> <span>&#39;\\n&#39;</span> | tr <span>&#39;+/&#39;</span> <span>&#39;-_&#39;</span> | tr <span>-d</span> <span>&#39;=&#39;</span>)
BODY=<span>&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;</span>

curl <span>-X</span> POST <span>&#39;https://open2.yunkecn.com/open/v3/simstatus/conditionItem&#39;</span> <span>\\</span>
  <span>-H</span> <span>&quot;X-Request-Encrypted: true&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;company: \${COMPANY_CODE}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;userId: \${USER_ID}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;timestamp: \${TIMESTAMP}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;sign: \${SIGN}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;Content-Type: application/json&quot;</span> <span>\\</span>
  <span>-d</span> <span>&quot;$BODY&quot;</span></pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const _=s(c,[["render",u]]);export{b as __pageData,_ as default};
