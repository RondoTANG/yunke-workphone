import{_ as a,C as o,o as n,c as s,j as d,a as i,E as r,a5 as p}from"./chunks/framework.BCVhNqiI.js";const y=JSON.parse('{"title":"用户信息变更回调","description":"用户管理","frontmatter":{"title":"用户信息变更回调","description":"用户管理","sandbox":{"kind":"callback"}},"headers":[],"relativePath":"reference/037.md","filePath":"reference/037.md"}'),u={name:"reference/037.md"};function q(c,t,v,l,h,m){const e=o("ApiSandbox");return n(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[i("用户信息变更回调"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 用户管理"),d("span",null,"采集日期 2026-11-26")],-1)),r(e),t[2]||(t[2]=p(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>回调接口</span><span>平台回调通知企业接口，请求方向：平台 → 企业</span></td></tr><tr><th>接口地址</th><td><span>https://example.invalid/resource</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>无限制</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>系统会主动推送用户相关变动数据至你的系统，包含用户新增、离职、状态变更（离职、恢复在职）等事件。数据采用JSON格式推送，请求主体为JSON数组字符串。</p><p>推送规则：</p><p>1、若未开启加密推送开关：直接推送用户数组JSON；</p><p>2、若开启加密推送开关：外层结构固定为{&quot;encryptedData&quot;:&quot;加密后的完整数组字符串&quot;}。</p><p>异常记录留存说明:</p><p>推送失败、保存失败的异常记录仅保留 30 天。记录满 30 天后系统自动删除，删除后无法恢复，请在有效期内排查异常并重推数据。</p><p><br></p></div></section><section><h2 id="section-3">请求参数（数组元素）<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><span></span><div><div>请求体为对象数组（List），以下为每个数组元素的字段定义</div></div></div><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>companyCode</td><td>String</td><td>50</td><td>否</td><td>yunke_001</td><td>企业编码</td></tr><tr><td>companyName</td><td>String</td><td>100</td><td>否</td><td>测试企业</td><td>企业名称</td></tr><tr><td>userId</td><td>String</td><td>64</td><td>否</td><td>demo-record-1011</td><td>用户ID（partnerId，对外标识）</td></tr><tr><td>userName</td><td>String</td><td>50</td><td>否</td><td>张三</td><td>用户姓名</td></tr><tr><td>cellphone</td><td>String</td><td>20</td><td>否</td><td>13800000000</td><td>用户手机号</td></tr><tr><td>userStatus</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>用户状态：1=在职，2=离职</td></tr><tr><td>imei</td><td>String</td><td>32</td><td>否</td><td>000000000000000</td><td>设备IMEI</td></tr><tr><td>email</td><td>String</td><td>150</td><td>否</td><td>user@example.invalid</td><td>用户邮箱</td></tr><tr><td>eventTime</td><td>String</td><td>20</td><td>否</td><td>2025-01-20 14:25:30</td><td>事件时间（格式：yyyy-MM-dd HH:mm:ss）</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON（数组）<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>[
  {
    &quot;companyCode&quot;: &quot;yunke_001&quot;,
    &quot;companyName&quot;: &quot;测试企业&quot;,
    &quot;userId&quot;: &quot;demo-record-1011&quot;,
    &quot;userName&quot;: &quot;张三&quot;,
    &quot;cellphone&quot;: &quot;13800000000&quot;,
    &quot;userStatus&quot;: 1,
    &quot;imei&quot;: &quot;000000000000000&quot;,
    &quot;email&quot;: &quot;user@example.invalid&quot;,
    &quot;eventTime&quot;: &quot;2025-01-20 14:25:30&quot;
  }
]</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div>该接口无body 字段</div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>200</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;success&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>{</span><span>}</span>
<span>}</span></pre></div></div><div><div><span></span>失败响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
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
PLAIN=&#39;[{&quot;companyCode&quot;:&quot;yunke_001&quot;,&quot;companyName&quot;:&quot;测试企业&quot;,&quot;userId&quot;:&quot;demo-record-1011&quot;,&quot;userName&quot;:&quot;张三&quot;,&quot;cellphone&quot;:&quot;13800000000&quot;,&quot;userStatus&quot;:1,&quot;imei&quot;:&quot;000000000000000&quot;,&quot;email&quot;:&quot;user@example.invalid&quot;,&quot;eventTime&quot;:&quot;2025-01-20 14:25:30&quot;}]&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://example.invalid/resource&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const _=a(u,[["render",q]]);export{y as __pageData,_ as default};
