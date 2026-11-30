import{_ as n,C as o,o as a,c as s,j as d,a as i,E as r,a5 as p}from"./chunks/framework.BCVhNqiI.js";const S=JSON.parse('{"title":"查询用户及设备信息","description":"用户管理","frontmatter":{"title":"查询用户及设备信息","description":"用户管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/user/v1/getUserAndDeviceInfo","contentType":"application/json","request":"{\\n  \\"userId\\": \\"1014\\",\\n  \\"pageIndex\\": 1,\\n  \\"pageSize\\": 20\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"success\\",\\n  \\"body\\": {\\n    \\"users\\": [\\n      {\\n        \\"userId\\": \\"demo-record-1011\\",\\n        \\"phone\\": \\"13800000000\\",\\n        \\"name\\": \\"张三\\",\\n        \\"email\\": \\"user@example.invalid\\",\\n        \\"deptId\\": \\"dept_001\\",\\n        \\"deptName\\": \\"示例人员\\",\\n        \\"imei\\": \\"000000000000000\\",\\n        \\"lastOnlineTime\\": 1741100217000,\\n        \\"appVersion\\": \\"V3.5.0\\",\\n        \\"sysVersion\\": \\"Android 14\\"\\n      }\\n    ],\\n    \\"total\\": 100,\\n    \\"pageIndex\\": 1,\\n    \\"pageSize\\": 20\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/026.md","filePath":"reference/026.md"}'),u={name:"reference/026.md"};function c(q,t,v,h,l,m){const e=o("ApiSandbox");return a(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[i("查询用户及设备信息"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 用户管理"),d("span",null,"采集日期 2026-11-26")],-1)),r(e),t[2]||(t[2]=p(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/user/v1/getUserAndDeviceInfo</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>1次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>根据用户ID查询用户基础信息，以及绑定手机设备相关信息。</p><p>判断规则：</p><p>1、imei不为空，代表用户已经绑定手机设备；</p><p>2、lastOnlineTime 是用户最近一次上线记录时间；</p><p>3、如果不传userId（userId为空），会返回企业内全部在职用户信息。</p><p><strong>重要说明：</strong>该接口不会返回已经离职的用户数据，只展示在职用户。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>userId</td><td>String</td><td>64</td><td>否</td><td>1014</td><td>用户Id；为空时返回全公司所有在职用户信息，非空时查询指定用户信息</td></tr><tr><td>pageIndex</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>页码，从1开始；缺省值为1</td></tr><tr><td>pageSize</td><td>Number</td><td>10</td><td>否</td><td>20</td><td>每页条数；缺省值为20，传值超过100时按20处理</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;userId&quot;: &quot;1014&quot;,
  &quot;pageIndex&quot;: 1,
  &quot;pageSize&quot;: 20
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>users</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>用户及设备信息列表</td></tr><tr><td><span></span>userId</td><td>String</td><td>64</td><td>否</td><td>demo-record-1011</td><td>用户ID（partnerId）</td></tr><tr><td><span></span>phone</td><td>String</td><td>20</td><td>否</td><td>13800000000</td><td>用户手机号</td></tr><tr><td><span></span>name</td><td>String</td><td>50</td><td>否</td><td>张三</td><td>用户姓名</td></tr><tr><td><span></span>email</td><td>String</td><td>150</td><td>否</td><td>user@example.invalid</td><td>用户邮箱</td></tr><tr><td><span></span>deptId</td><td>String</td><td>32</td><td>否</td><td>dept_001</td><td>部门ID（对外providerId）</td></tr><tr><td><span></span>deptName</td><td>String</td><td>128</td><td>否</td><td>示例人员</td><td>部门名称</td></tr><tr><td><span></span>imei</td><td>String</td><td>50</td><td>否</td><td>000000000000000</td><td>手机IMEI号；不为空则表示用户已绑定设备</td></tr><tr><td><span></span>lastOnlineTime</td><td>Number</td><td>13</td><td>否</td><td>1741100217000</td><td>最后在线时间（13位毫秒时间戳）</td></tr><tr><td><span></span>appVersion</td><td>String</td><td>20</td><td>否</td><td>V3.5.0</td><td>APP当前版本号</td></tr><tr><td><span></span>sysVersion</td><td>String</td><td>200</td><td>否</td><td>Android 14</td><td>系统版本号</td></tr><tr><td><span></span>total</td><td>Number</td><td>10</td><td>否</td><td>100</td><td>总记录数</td></tr><tr><td><span></span>pageIndex</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>当前页码</td></tr><tr><td><span></span>pageSize</td><td>Number</td><td>10</td><td>否</td><td>20</td><td>每页大小</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;success&quot;,
  &quot;body&quot;: {
    &quot;users&quot;: [
      {
        &quot;userId&quot;: &quot;demo-record-1011&quot;,
        &quot;phone&quot;: &quot;13800000000&quot;,
        &quot;name&quot;: &quot;张三&quot;,
        &quot;email&quot;: &quot;user@example.invalid&quot;,
        &quot;deptId&quot;: &quot;dept_001&quot;,
        &quot;deptName&quot;: &quot;示例人员&quot;,
        &quot;imei&quot;: &quot;000000000000000&quot;,
        &quot;lastOnlineTime&quot;: 1741100217000,
        &quot;appVersion&quot;: &quot;V3.5.0&quot;,
        &quot;sysVersion&quot;: &quot;Android 14&quot;
      }
    ],
    &quot;total&quot;: 100,
    &quot;pageIndex&quot;: 1,
    &quot;pageSize&quot;: 20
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
PLAIN=&#39;{&quot;userId&quot;:&quot;1014&quot;,&quot;pageIndex&quot;:1,&quot;pageSize&quot;:20}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/user/v1/getUserAndDeviceInfo&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const b=n(u,[["render",c]]);export{S as __pageData,b as default};
