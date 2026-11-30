import{_ as n,C as s,o,c as a,j as d,a as i,E as r,a5 as p}from"./chunks/framework.BCVhNqiI.js";const b=JSON.parse('{"title":"获取手机截屏图片","description":"手机设备管理","frontmatter":{"title":"获取手机截屏图片","description":"手机设备管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/mdm/document/screenshot/query","contentType":"application/json","request":"{\\n  \\"userId\\": \\"1080\\",\\n  \\"page\\": 1,\\n  \\"size\\": 20,\\n  \\"start\\": \\"2026-09-01 00:00:00\\",\\n  \\"end\\": \\"2026-09-11 00:00:00\\"\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"查询成功\\",\\n  \\"body\\": {\\n    \\"total\\": 1,\\n    \\"page\\": 1,\\n    \\"size\\": 20,\\n    \\"list\\": [\\n      {\\n        \\"id\\": 1082,\\n        \\"uid\\": \\"0000000000000000000000000000043b\\",\\n        \\"userId\\": \\"1080\\",\\n        \\"username\\": \\"张三\\",\\n        \\"deptName\\": \\"示例人员\\",\\n        \\"imei\\": \\"000000000000000\\",\\n        \\"createTime\\": \\"2026-09-01 10:00:00\\",\\n        \\"url\\": \\"https://example.invalid/resource\\",\\n        \\"fileType\\": \\"screenshot\\",\\n        \\"thumbnail\\": \\"https://example.invalid/resource\\"\\n      }\\n    ]\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/163.md","filePath":"reference/163.md"}'),u={name:"reference/163.md"};function c(q,t,h,l,v,m){const e=s("ApiSandbox");return o(),a("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[i("获取手机截屏图片"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 手机设备管理"),d("span",null,"采集日期 2026-11-26")],-1)),r(e),t[2]||(t[2]=p(`<div class="source-content"><div><div><div></div><div><span>高级版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/mdm/document/screenshot/query</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>无限制</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>分页查询手机截屏记录，按截屏时间倒序排列。</p><p><span>⚠️注意控制调用频率，以免触发平台安全机制，导致接口封禁，影响业务正常使用。</span></p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>userId</td><td>String</td><td>64</td><td>否</td><td>1080</td><td>用户id，选填；不传即查询全公司；传入但查不到对应用户时返回&quot;userId不存在&quot;</td></tr><tr><td>page</td><td>Number</td><td>11</td><td>否</td><td>1</td><td>页码，缺省 1</td></tr><tr><td>size</td><td>Number</td><td>11</td><td>否</td><td>20</td><td>每页条数，缺省 20</td></tr><tr><td>start</td><td>String</td><td>19</td><td>否</td><td>2026-09-01 00:00:00</td><td>上传时间起始（yyyy-MM-dd HH:mm:ss，含边界</td></tr><tr><td>end</td><td>String</td><td>19</td><td>否</td><td>2026-09-11 00:00:00</td><td>上传时间截止（yyyy-MM-dd HH:mm:ss，不含边界）</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;userId&quot;: &quot;1080&quot;,
  &quot;page&quot;: 1,
  &quot;size&quot;: 20,
  &quot;start&quot;: &quot;2026-09-01 00:00:00&quot;,
  &quot;end&quot;: &quot;2026-09-11 00:00:00&quot;
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>total</td><td>Number</td><td>19</td><td><span>是</span></td><td>1</td><td>总记录条数</td></tr><tr><td><span></span>page</td><td>Number</td><td>11</td><td><span>是</span></td><td>1</td><td>当前页码，缺省 1</td></tr><tr><td><span></span>size</td><td>Number</td><td>11</td><td><span>是</span></td><td>20</td><td>每页条数，缺省 20</td></tr><tr><td><span></span>list</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>-</td><td>截屏记录数组，只返回有值的字段，为 null 的字段不返回；数组项字段见下方</td></tr><tr><td><span></span>id</td><td>Number</td><td>10</td><td>否</td><td>1082</td><td>截屏记录ID</td></tr><tr><td><span></span>uid</td><td>String</td><td>36</td><td>否</td><td>0000000000000000000000000000043b</td><td>截屏文件唯一标识</td></tr><tr><td><span></span>userId</td><td>String</td><td>64</td><td>否</td><td>1080</td><td>记录对应的用户id</td></tr><tr><td><span></span>username</td><td>String</td><td>50</td><td>否</td><td>张三</td><td>用户名称</td></tr><tr><td><span></span>deptName</td><td>String</td><td>128</td><td>否</td><td>示例人员</td><td>用户所属部门名称</td></tr><tr><td><span></span>imei</td><td>String</td><td>32</td><td>否</td><td>000000000000000</td><td>截屏设备IMEI</td></tr><tr><td><span></span>createTime</td><td>String</td><td>19</td><td>否</td><td>2026-09-01 10:00:00</td><td>截屏时间（yyyy-MM-dd HH:mm:ss）</td></tr><tr><td><span></span>url</td><td>String</td><td>100</td><td>否</td><td>https://example.invalid/resource</td><td>截屏文件访问地址</td></tr><tr><td><span></span>fileType</td><td>String</td><td>50</td><td>否</td><td>screenshot</td><td>文件类型</td></tr><tr><td><span></span>thumbnail</td><td>String</td><td>500</td><td>否</td><td>https://example.invalid/resource</td><td>缩略图地址</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;查询成功&quot;,
  &quot;body&quot;: {
    &quot;total&quot;: 1,
    &quot;page&quot;: 1,
    &quot;size&quot;: 20,
    &quot;list&quot;: [
      {
        &quot;id&quot;: 1082,
        &quot;uid&quot;: &quot;0000000000000000000000000000043b&quot;,
        &quot;userId&quot;: &quot;1080&quot;,
        &quot;username&quot;: &quot;张三&quot;,
        &quot;deptName&quot;: &quot;示例人员&quot;,
        &quot;imei&quot;: &quot;000000000000000&quot;,
        &quot;createTime&quot;: &quot;2026-09-01 10:00:00&quot;,
        &quot;url&quot;: &quot;https://example.invalid/resource&quot;,
        &quot;fileType&quot;: &quot;screenshot&quot;,
        &quot;thumbnail&quot;: &quot;https://example.invalid/resource&quot;
      }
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
PLAIN=&#39;{&quot;userId&quot;:&quot;1080&quot;,&quot;page&quot;:1,&quot;size&quot;:20,&quot;start&quot;:&quot;2026-09-01 00:00:00&quot;,&quot;end&quot;:&quot;2026-09-11 00:00:00&quot;}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/mdm/document/screenshot/query&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const S=n(u,[["render",c]]);export{b as __pageData,S as default};
