import{_ as a,C as o,o as e,c as s,j as d,a as i,E as p,a5 as r}from"./chunks/framework.BCVhNqiI.js";const f=JSON.parse('{"title":"角色分配权限","description":"角色管理","frontmatter":{"title":"角色分配权限","description":"角色管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/auth/saveRoleAuth","contentType":"application/json","request":"{\\n  \\"roleId\\": \\"abc123def456\\",\\n  \\"flag\\": \\"menu\\",\\n  \\"modules\\": [\\n    {\\n      \\"moduleId\\": \\"1062\\",\\n      \\"moduleName\\": \\"首页\\",\\n      \\"open\\": true,\\n      \\"operation\\": false,\\n      \\"items\\": [\\n        {\\n          \\"id\\": \\"1021\\",\\n          \\"name\\": \\"示例人员\\",\\n          \\"operation\\": false,\\n          \\"value\\": 1,\\n          \\"items\\": []\\n        }\\n      ]\\n    }\\n  ]\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"设置成功\\"\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/046.md","filePath":"reference/046.md"}'),u={name:"reference/046.md"};function q(c,t,l,v,h,m){const n=o("ApiSandbox");return e(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[i("角色分配权限"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 角色管理"),d("span",null,"采集日期 2026-11-26")],-1)),p(n),t[2]||(t[2]=r(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/auth/saveRoleAuth</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>1次/小时</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>用于给角色分配权限。菜单权限指页面或者访问地址，操作权限指页面上的功能按钮。</p><p><strong>重要提醒：</strong>开放平台不会校验调用权限，请客户先自行校验权限，再发起调用。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>roleId</td><td>String</td><td>32</td><td><span>是</span></td><td>abc123def456</td><td>角色ID</td></tr><tr><td><span></span>flag</td><td>String</td><td>10</td><td><span>是</span></td><td>menu</td><td>权限类型标记，固定传 menu</td></tr><tr><td><span></span>modules</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>[...]</td><td>一级模块列表</td></tr><tr><td><span></span>moduleId</td><td>String</td><td>50</td><td>否</td><td>1062</td><td>模块ID</td></tr><tr><td><span></span>moduleName</td><td>String</td><td>50</td><td>否</td><td>客户管理</td><td>模块名称</td></tr><tr><td><span></span>open</td><td>Boolean</td><td>-</td><td>否</td><td>true</td><td>是否展开</td></tr><tr><td><span></span>operation</td><td>Boolean</td><td>-</td><td>否</td><td>false</td><td>是否操作权限</td></tr><tr><td><span></span>items</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>[...]</td><td>二级菜单项列表</td></tr><tr><td><span></span>id</td><td>String</td><td>50</td><td>否</td><td>1021</td><td>菜单项ID</td></tr><tr><td><span></span>name</td><td>String</td><td>50</td><td>否</td><td>示例人员</td><td>菜单项名称</td></tr><tr><td><span></span>operation</td><td>Boolean</td><td>-</td><td>否</td><td>false</td><td>是否操作权限</td></tr><tr><td><span></span>value</td><td>Number</td><td>3</td><td><span>是</span></td><td>1</td><td>是否选中：1=授予权限，0=取消权限</td></tr><tr><td><span></span>items</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>三级子项列表（结构同二级，递归嵌套）</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;roleId&quot;: &quot;abc123def456&quot;,
  &quot;flag&quot;: &quot;menu&quot;,
  &quot;modules&quot;: [
    {
      &quot;moduleId&quot;: &quot;1062&quot;,
      &quot;moduleName&quot;: &quot;首页&quot;,
      &quot;open&quot;: true,
      &quot;operation&quot;: false,
      &quot;items&quot;: [
        {
          &quot;id&quot;: &quot;1021&quot;,
          &quot;name&quot;: &quot;示例人员&quot;,
          &quot;operation&quot;: false,
          &quot;value&quot;: 1,
          &quot;items&quot;: []
        }
      ]
    }
  ]
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div>该接口无body 字段</div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>200</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;设置成功&quot;</span>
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
PLAIN=&#39;{&quot;roleId&quot;:&quot;abc123def456&quot;,&quot;flag&quot;:&quot;menu&quot;,&quot;modules&quot;:[{&quot;moduleId&quot;:&quot;1062&quot;,&quot;moduleName&quot;:&quot;首页&quot;,&quot;open&quot;:true,&quot;operation&quot;:false,&quot;items&quot;:[{&quot;id&quot;:&quot;1021&quot;,&quot;name&quot;:&quot;示例人员&quot;,&quot;operation&quot;:false,&quot;value&quot;:1,&quot;items&quot;:[]}]}]}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/auth/saveRoleAuth&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const S=a(u,[["render",q]]);export{f as __pageData,S as default};
