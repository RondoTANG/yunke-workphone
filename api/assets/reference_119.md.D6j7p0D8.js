import{_ as n,C as a,o,c as s,j as d,a as r,E as i,a5 as p}from"./chunks/framework.BCVhNqiI.js";const y=JSON.parse('{"title":"AI话术2.0-查看话术详情","description":"AI话术2.0","frontmatter":{"title":"AI话术2.0-查看话术详情","description":"AI话术2.0","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/aiCallOut/script/detail","contentType":"application/json","request":"{\\n  \\"id\\": 1004\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"查询成功\\",\\n  \\"body\\": {\\n    \\"id\\": 1004,\\n    \\"scriptId\\": \\"HS1234567890123456789\\",\\n    \\"ownerType\\": 2,\\n    \\"ownerId\\": \\"8a8a…8a\\",\\n    \\"name\\": \\"示例人员\\",\\n    \\"scriptType\\": 1,\\n    \\"generalGreeting\\": \\"您好，我是平台智能助手\\",\\n    \\"personalizedGreeting\\": \\"您好，{客户姓名}\\",\\n    \\"personalizedGreetingSwitch\\": 1,\\n    \\"prompt\\": \\"你是一名售前顾问\\",\\n    \\"callPurpose\\": \\"售前产品咨询\\",\\n    \\"enableCompanyKb\\": 1,\\n    \\"enablePersonalKb\\": 0,\\n    \\"isLocked\\": 0,\\n    \\"status\\": 1,\\n    \\"delFlag\\": 0,\\n    \\"scene\\": 1,\\n    \\"createUserName\\": \\"张三\\",\\n    \\"createTime\\": \\"2026-08-20 14:30:00\\",\\n    \\"updateTime\\": \\"2026-08-20 14:30:00\\",\\n    \\"sourceType\\": 3,\\n    \\"isDefault\\": 0,\\n    \\"deleteTime\\": \\"2026-08-21 10:00:00\\",\\n    \\"deleteUserName\\": \\"张三\\",\\n    \\"usingFlag\\": 1,\\n    \\"localDetails\\": [\\n      {}\\n    ]\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/119.md","filePath":"reference/119.md"}'),u={name:"reference/119.md"};function c(l,t,q,h,v,m){const e=a("ApiSandbox");return o(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[r("AI话术2.0-查看话术详情"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / AI外呼管理 / AI话术2.0"),d("span",null,"采集日期 2026-11-26")],-1)),i(e),t[2]||(t[2]=p(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/aiCallOut/script/detail</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>无限制</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><ul><li><p>按话术主键ID查看AI话术2.0完整详情。</p><p><br></p></li></ul><p><br></p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>id</td><td>Number</td><td>19</td><td><span>是</span></td><td>1004</td><td>话术主键ID（列表接口 data[].id）</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;id&quot;: 1004
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>id</td><td>Number</td><td>19</td><td><span>是</span></td><td>1004</td><td>主键ID（详情接口使用此ID）</td></tr><tr><td>scriptId</td><td>String</td><td>64</td><td><span>是</span></td><td>HS1234567890123456789</td><td>对外话术ID（HS+雪花）</td></tr><tr><td>ownerType</td><td>Number</td><td>1</td><td><span>是</span></td><td>2</td><td>归属类型：1=部门，2=个人</td></tr><tr><td>ownerId</td><td>String</td><td>64</td><td><span>是</span></td><td>8a8a…8a</td><td>归属ID</td></tr><tr><td>name</td><td>String</td><td>128</td><td><span>是</span></td><td>示例人员</td><td>话术名称</td></tr><tr><td>scriptType</td><td>Number</td><td>1</td><td><span>是</span></td><td>1</td><td>话术类型：1=呼出，2=呼入</td></tr><tr><td>generalGreeting</td><td>String</td><td>500</td><td><span>是</span></td><td>您好，我是平台智能助手</td><td>通用开场白</td></tr><tr><td>personalizedGreeting</td><td>String</td><td>500</td><td>否</td><td>您好，{客户姓名}</td><td>个性开场白（支持变量）</td></tr><tr><td>personalizedGreetingSwitch</td><td>Number</td><td>1</td><td>否</td><td>1</td><td>个性开场白开关：0=关，1=开</td></tr><tr><td>prompt</td><td>String</td><td>12000</td><td><span>是</span></td><td>你是一名售前顾问</td><td>对话提示词</td></tr><tr><td>callPurpose</td><td>String</td><td>500</td><td>否</td><td>售前产品咨询</td><td>通话目的（由话术提示词提炼）</td></tr><tr><td>enableCompanyKb</td><td>Number</td><td>1</td><td><span>是</span></td><td>1</td><td>是否启用企业知识库：0=否，1=是</td></tr><tr><td>enablePersonalKb</td><td>Number</td><td>1</td><td><span>是</span></td><td>0</td><td>是否启用个人知识库：0=否，1=是</td></tr><tr><td>isLocked</td><td>Number</td><td>1</td><td><span>是</span></td><td>0</td><td>是否锁定：0=未锁定，1=已锁定（锁定的话术不可编辑）</td></tr><tr><td>status</td><td>Number</td><td>1</td><td><span>是</span></td><td>1</td><td>是否启用：0=否，1=是</td></tr><tr><td>delFlag</td><td>Number</td><td>1</td><td><span>是</span></td><td>0</td><td>逻辑删除：0=正常，1=已删（回收站）</td></tr><tr><td>scene</td><td>Number</td><td>1</td><td><span>是</span></td><td>1</td><td>场景类型：1=普通，2=本地</td></tr><tr><td>createUserName</td><td>String</td><td>64</td><td>否</td><td>张三</td><td>创建人姓名</td></tr><tr><td>createTime</td><td>String</td><td>19</td><td><span>是</span></td><td>2026-08-20 14:30:00</td><td>创建时间，格式yyyy-MM-dd HH:mm:ss</td></tr><tr><td>updateTime</td><td>String</td><td>19</td><td><span>是</span></td><td>2026-08-20 14:30:00</td><td>更新时间，格式yyyy-MM-dd HH:mm:ss</td></tr><tr><td>sourceType</td><td>Number</td><td>1</td><td><span>是</span></td><td>3</td><td>话术来源类型：1=企业，2=部门，3=个人</td></tr><tr><td>isDefault</td><td>Number</td><td>1</td><td>否</td><td>0</td><td>是否默认话术：0=否，1=是（同企业同归属同类型唯一）</td></tr><tr><td>deleteTime</td><td>String</td><td>19</td><td>否</td><td>2026-08-21 10:00:00</td><td>删除时间（进回收站时间），格式yyyy-MM-dd HH:mm:ss</td></tr><tr><td>deleteUserName</td><td>String</td><td>64</td><td>否</td><td>张三</td><td>删除人姓名（回收站列表展示用）</td></tr><tr><td>usingFlag</td><td>Number</td><td>1</td><td>否</td><td>1</td><td>是否正被使用：0=无人用，1=有人用</td></tr><tr><td>localDetails</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>-</td><td>本地话术明细列表（scene=2时返回），子项结构同入参localDetails</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;查询成功&quot;,
  &quot;body&quot;: {
    &quot;id&quot;: 1004,
    &quot;scriptId&quot;: &quot;HS1234567890123456789&quot;,
    &quot;ownerType&quot;: 2,
    &quot;ownerId&quot;: &quot;8a8a…8a&quot;,
    &quot;name&quot;: &quot;示例人员&quot;,
    &quot;scriptType&quot;: 1,
    &quot;generalGreeting&quot;: &quot;您好，我是平台智能助手&quot;,
    &quot;personalizedGreeting&quot;: &quot;您好，{客户姓名}&quot;,
    &quot;personalizedGreetingSwitch&quot;: 1,
    &quot;prompt&quot;: &quot;你是一名售前顾问&quot;,
    &quot;callPurpose&quot;: &quot;售前产品咨询&quot;,
    &quot;enableCompanyKb&quot;: 1,
    &quot;enablePersonalKb&quot;: 0,
    &quot;isLocked&quot;: 0,
    &quot;status&quot;: 1,
    &quot;delFlag&quot;: 0,
    &quot;scene&quot;: 1,
    &quot;createUserName&quot;: &quot;张三&quot;,
    &quot;createTime&quot;: &quot;2026-08-20 14:30:00&quot;,
    &quot;updateTime&quot;: &quot;2026-08-20 14:30:00&quot;,
    &quot;sourceType&quot;: 3,
    &quot;isDefault&quot;: 0,
    &quot;deleteTime&quot;: &quot;2026-08-21 10:00:00&quot;,
    &quot;deleteUserName&quot;: &quot;张三&quot;,
    &quot;usingFlag&quot;: 1,
    &quot;localDetails&quot;: [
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
PLAIN=&#39;{&quot;id&quot;:1004}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/aiCallOut/script/detail&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const S=n(u,[["render",c]]);export{y as __pageData,S as default};
