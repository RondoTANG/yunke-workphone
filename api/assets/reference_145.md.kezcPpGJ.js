import{_ as a,C as s,o,c as p,j as d,a as e,E as i,a5 as r}from"./chunks/framework.BCVhNqiI.js";const P=JSON.parse('{"title":"分页查询SIP账户列表","description":"双向外呼管理","frontmatter":{"title":"分页查询SIP账户列表","description":"双向外呼管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/sipCall/querySipAccount","contentType":"application/json","request":"{\\n  \\"pageNum\\": 1,\\n  \\"pageSize\\": 20\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"查询成功\\",\\n  \\"body\\": {\\n    \\"total\\": 50,\\n    \\"pageNum\\": 1,\\n    \\"pageSize\\": 20,\\n    \\"list\\": [\\n      {\\n        \\"id\\": 1,\\n        \\"account\\": \\"demo-record-1072\\",\\n        \\"pwd\\": \\"******\\",\\n        \\"host\\": \\"sip.example.com\\",\\n        \\"showNum\\": \\"01012345678\\",\\n        \\"accountPhone\\": \\"sip_m_001\\",\\n        \\"pwdPhone\\": \\"xyz789\\",\\n        \\"hostPhone\\": \\"m.sip.example.com\\",\\n        \\"showNumPhone\\": \\"01087654321\\",\\n        \\"username\\": \\"张三\\",\\n        \\"cellphone\\": \\"13800000000\\",\\n        \\"departmentName\\": \\"销售部\\",\\n        \\"bindStatus\\": 1,\\n        \\"userId\\": \\"demo-record-1070\\",\\n        \\"sipType\\": \\"yongyou\\"\\n      }\\n    ]\\n  }\\n}","failure":"{\\n  \\"code\\": 400,\\n  \\"message\\": \\"<error message>\\"\\n}"}},"headers":[],"relativePath":"reference/145.md","filePath":"reference/145.md"}'),u={name:"reference/145.md"};function c(h,t,q,l,v,m){const n=s("ApiSandbox");return o(),p("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[e("分页查询SIP账户列表"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 双向外呼管理"),d("span",null,"采集日期 2026-11-26")],-1)),i(n),t[2]||(t[2]=r(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/sipCall/querySipAccount</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>1次/秒</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>查询SIP账户列表接口</p><p>支持分页方式查询SIP账户数据。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>pageNum</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>页码（默认 1）</td></tr><tr><td>pageSize</td><td>Number</td><td>10</td><td>否</td><td>20</td><td>每页条数（默认 20，最大 100）</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;pageNum&quot;</span>: <span>1</span><span>,</span>
  <span>&quot;pageSize&quot;</span>: <span>20</span>
<span>}</span></pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>total</td><td>Number</td><td>10</td><td><span>是</span></td><td>50</td><td>总记录数</td></tr><tr><td><span></span>pageNum</td><td>Number</td><td>10</td><td><span>是</span></td><td>1</td><td>当前页码</td></tr><tr><td><span></span>pageSize</td><td>Number</td><td>10</td><td><span>是</span></td><td>20</td><td>每页条数</td></tr><tr><td><span></span>list</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>[...]</td><td>SIP 账户列表</td></tr><tr><td><span></span>id</td><td>Number</td><td>20</td><td>否</td><td>1</td><td>记录ID</td></tr><tr><td><span></span>account</td><td>String</td><td>50</td><td>否</td><td>demo-record-1072</td><td>PC端 SIP 账户</td></tr><tr><td><span></span>pwd</td><td>String</td><td>50</td><td>否</td><td>******</td><td>PC端 SIP 密码</td></tr><tr><td><span></span>host</td><td>String</td><td>50</td><td>否</td><td>sip.example.com</td><td>PC端 SIP 域名</td></tr><tr><td><span></span>showNum</td><td>String</td><td>20</td><td>否</td><td>01012345678</td><td>PC端 SIP 外显号码</td></tr><tr><td><span></span>accountPhone</td><td>String</td><td>50</td><td>否</td><td>sip_m_001</td><td>手机端 SIP 账户</td></tr><tr><td><span></span>pwdPhone</td><td>String</td><td>50</td><td>否</td><td>xyz789</td><td>手机端 SIP 密码</td></tr><tr><td><span></span>hostPhone</td><td>String</td><td>50</td><td>否</td><td>m.sip.example.com</td><td>手机端 SIP 域名</td></tr><tr><td><span></span>showNumPhone</td><td>String</td><td>20</td><td>否</td><td>01087654321</td><td>手机端 SIP 外显号码</td></tr><tr><td><span></span>username</td><td>String</td><td>50</td><td>否</td><td>张三</td><td>用户名</td></tr><tr><td><span></span>cellphone</td><td>String</td><td>20</td><td>否</td><td>&amp;yk&amp;[TnwTc9+Qd8x+ddPinJNi+A==]&amp;yk&amp;</td><td>工作台账户（登录手机号）</td></tr><tr><td><span></span>departmentName</td><td>String</td><td>50</td><td>否</td><td>销售部</td><td>部门名称</td></tr><tr><td><span></span>bindStatus</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>绑定状态（0=未绑定，1=已绑定）</td></tr><tr><td><span></span>userId</td><td>String</td><td>64</td><td>否</td><td>demo-record-1070</td><td>用户ID（V3 已转为 partnerId）</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;查询成功&quot;,
  &quot;body&quot;: {
    &quot;total&quot;: 50,
    &quot;pageNum&quot;: 1,
    &quot;pageSize&quot;: 20,
    &quot;list&quot;: [
      {
        &quot;id&quot;: 1,
        &quot;account&quot;: &quot;demo-record-1072&quot;,
        &quot;pwd&quot;: &quot;******&quot;,
        &quot;host&quot;: &quot;sip.example.com&quot;,
        &quot;showNum&quot;: &quot;01012345678&quot;,
        &quot;accountPhone&quot;: &quot;sip_m_001&quot;,
        &quot;pwdPhone&quot;: &quot;xyz789&quot;,
        &quot;hostPhone&quot;: &quot;m.sip.example.com&quot;,
        &quot;showNumPhone&quot;: &quot;01087654321&quot;,
        &quot;username&quot;: &quot;张三&quot;,
        &quot;cellphone&quot;: &quot;13800000000&quot;,
        &quot;departmentName&quot;: &quot;销售部&quot;,
        &quot;bindStatus&quot;: 1,
        &quot;userId&quot;: &quot;demo-record-1070&quot;,
        &quot;sipType&quot;: &quot;yongyou&quot;
      }
    ]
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
PLAIN=<span>&#39;{&quot;pageNum&quot;:1,&quot;pageSize&quot;:20}&#39;</span>
CIPHER=$(printf <span>&#39;%s&#39;</span> <span>&quot;$PLAIN&quot;</span> | openssl enc -aes-128-ecb <span>-K</span> <span>&quot;$AES_KEY&quot;</span> -nosalt | base64 | tr <span>-d</span> <span>&#39;\\n&#39;</span> | tr <span>&#39;+/&#39;</span> <span>&#39;-_&#39;</span> | tr <span>-d</span> <span>&#39;=&#39;</span>)
BODY=<span>&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;</span>

curl <span>-X</span> POST <span>&#39;https://open2.yunkecn.com/open/v3/sipCall/querySipAccount&#39;</span> <span>\\</span>
  <span>-H</span> <span>&quot;X-Request-Encrypted: true&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;company: \${COMPANY_CODE}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;userId: \${USER_ID}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;timestamp: \${TIMESTAMP}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;sign: \${SIGN}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;Content-Type: application/json&quot;</span> <span>\\</span>
  <span>-d</span> <span>&quot;$BODY&quot;</span></pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const b=a(u,[["render",c]]);export{P as __pageData,b as default};
