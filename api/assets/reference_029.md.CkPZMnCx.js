import{_ as e,C as s,o as a,c as o,j as d,a as p,E as i,a5 as r}from"./chunks/framework.BCVhNqiI.js";const I=JSON.parse('{"title":"批量新增或更新用户","description":"用户管理","frontmatter":{"title":"批量新增或更新用户","description":"用户管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/user/v1/addOrUpdate","contentType":"application/json","request":"[\\n  {\\n    \\"userId\\": \\"demo-record-1011\\",\\n    \\"phone\\": \\"13800000000\\",\\n    \\"name\\": \\"张三\\",\\n    \\"type\\": \\"sales\\",\\n    \\"position\\": \\"销售经理\\",\\n    \\"departmentId\\": \\"dept_001\\",\\n    \\"email\\": \\"user@example.invalid\\"\\n  }\\n]","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"success\\",\\n  \\"body\\": {\\n    \\"success\\": {\\n      \\"200000\\": \\"操作成功\\"\\n    },\\n    \\"failed\\": {\\n      \\"200001\\": \\"手机号已绑定企业\\"\\n    }\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/029.md","filePath":"reference/029.md"}'),u={name:"reference/029.md"};function c(q,t,v,h,l,m){const n=s("ApiSandbox");return a(),o("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[p("批量新增或更新用户"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 用户管理"),d("span",null,"采集日期 2026-11-26")],-1)),i(n),t[2]||(t[2]=r(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/user/v1/addOrUpdate</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>1次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>统一处理用户新增与信息修改逻辑，整合了【/user/add】和【/user/update】接口，可直接单独使用。</p><p>字段必填规则：新增用户时，userId、phone、name都不能为空；修改用户时，userId不能为空。</p><p>注意：即便接口外层code为200，依然需要查看返回体body里的success、failed字段，以此判断每条数据实际处理结果。</p><p>操作失败常见场景：</p><p>1、手机号格式错误：phone需要是1开头的11位有效手机号；</p><p>2、新增用户，用户ID已占用：手机号尚未注册，但填写的userId已经绑定其他手机号；</p><p>3、修改用户，手机号已绑定他人：该手机号已经关联别的userId，不能绑定当前userId；</p><p>4、修改用户，手机号属于其他企业：手机号已注册并归属其他企业；</p><p>5、修改用户双向冲突：传入的userId绑定了别的手机号，同时传入的手机号也绑定了别的userId，无法执行更新。</p></div></section><section><h2 id="section-3">请求参数（数组元素）<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><span></span><div><div>请求体为对象数组（List），以下为每个数组元素的字段定义</div></div></div><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>userId</td><td>String</td><td>64</td><td><span>是</span></td><td>demo-record-1011</td><td>用户ID</td></tr><tr><td>phone</td><td>String</td><td>20</td><td><span>是</span></td><td>13800000000</td><td>手机号（新增时必填，更新时选填）</td></tr><tr><td>name</td><td>String</td><td>50</td><td><span>是</span></td><td>张三</td><td>用户姓名</td></tr><tr><td>position</td><td>String</td><td>95</td><td>否</td><td>销售经理</td><td>职位</td></tr><tr><td>departmentId</td><td>String</td><td>32</td><td>否</td><td>dept_001</td><td>部门ID（对外providerId）</td></tr><tr><td>email</td><td>String</td><td>150</td><td>否</td><td>user@example.invalid</td><td>邮箱</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON（数组）<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>[
  {
    &quot;userId&quot;: &quot;demo-record-1011&quot;,
    &quot;phone&quot;: &quot;13800000000&quot;,
    &quot;name&quot;: &quot;张三&quot;,
    &quot;type&quot;: &quot;sales&quot;,
    &quot;position&quot;: &quot;销售经理&quot;,
    &quot;departmentId&quot;: &quot;dept_001&quot;,
    &quot;email&quot;: &quot;user@example.invalid&quot;
  }
]</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>success</td><td>Object</td><td>-</td><td>否</td><td>-</td><td>执行成功的用户数据，key为用户userId，value为操作成功的中文描述（可忽略）</td></tr><tr><td><span></span>200000</td><td>String</td><td>500</td><td>否</td><td>操作成功</td><td>成功信息</td></tr><tr><td><span></span>failed</td><td>Object</td><td>-</td><td>否</td><td>-</td><td>执行失败的用户数据，key为用户userId，value为具体的失败原因描述</td></tr><tr><td><span></span>200001</td><td>String</td><td>500</td><td>否</td><td>手机号已绑定企业</td><td>失败信息</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>200</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;success&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>{</span>
    <span>&quot;success&quot;</span>: <span>{</span>
      <span>&quot;200000&quot;</span>: <span>&quot;操作成功&quot;</span>
    <span>}</span><span>,</span>
    <span>&quot;failed&quot;</span>: <span>{</span>
      <span>&quot;200001&quot;</span>: <span>&quot;手机号已绑定企业&quot;</span>
    <span>}</span>
  <span>}</span>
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
PLAIN=&#39;[{&quot;userId&quot;:&quot;demo-record-1011&quot;,&quot;phone&quot;:&quot;[手机号已脱敏]&quot;,&quot;name&quot;:&quot;张三&quot;,&quot;type&quot;:&quot;sales&quot;,&quot;position&quot;:&quot;销售经理&quot;,&quot;departmentId&quot;:&quot;dept_001&quot;,&quot;email&quot;:&quot;user@example.invalid&quot;}]&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/user/v1/addOrUpdate&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const S=e(u,[["render",c]]);export{I as __pageData,S as default};
