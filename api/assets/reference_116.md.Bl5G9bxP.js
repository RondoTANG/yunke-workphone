import{_ as n,C as a,o,c as s,j as d,a as r,E as i,a5 as p}from"./chunks/framework.BCVhNqiI.js";const y=JSON.parse('{"title":"查询意向度模板","description":"AI外呼管理","frontmatter":{"title":"查询意向度模板","description":"AI外呼管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/aiCallOut/pageIntentionTemplate","contentType":"application/json","request":"{\\n  \\"pageNum\\": 1,\\n  \\"pageSize\\": 10,\\n  \\"templateType\\": 1,\\n  \\"name\\": \\"示例人员\\"\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"成功\\",\\n  \\"body\\": {\\n    \\"total\\": 2,\\n    \\"pages\\": 1,\\n    \\"list\\": [\\n      {\\n        \\"createBy\\": \\"AB44D6E3ED6A4179BE34A712EC2041C4\\",\\n        \\"createByName\\": \\"张三\\",\\n        \\"updateByName\\": \\"张三\\",\\n        \\"updateBy\\": \\"AB44D6E3ED6A4179BE34A712EC2041C4\\",\\n        \\"createTime\\": \\"2024-01-01 10:00:00\\",\\n        \\"name\\": \\"示例人员\\",\\n        \\"remark\\": \\"用于外呼意向度打标\\",\\n        \\"updateTime\\": \\"2024-01-01 10:00:00\\",\\n        \\"id\\": 1004,\\n        \\"type\\": 1,\\n        \\"status\\": 1,\\n        \\"tags\\": [\\n          {\\n            \\"tagCode\\": \\"1\\",\\n            \\"sortOrder\\": 0,\\n            \\"tagType\\": 1,\\n            \\"tagName\\": \\"高意向\\",\\n            \\"tagDescription\\": \\"明确表达需求或同意跟进\\"\\n          }\\n        ]\\n      }\\n    ]\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/116.md","filePath":"reference/116.md"}'),u={name:"reference/116.md"};function c(q,t,l,h,v,m){const e=a("ApiSandbox");return o(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[r("查询意向度模板"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / AI外呼管理"),d("span",null,"采集日期 2026-11-26")],-1)),i(e),t[2]||(t[2]=p(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/aiCallOut/pageIntentionTemplate</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>20次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>分页查询意向度模板</p><p>⚠️注意控制调用频率，以免触发平台安全机制，导致接口封禁，影响业务正常使用。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>pageNum</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>当前页码（从1开始，不传默认1）</td></tr><tr><td>pageSize</td><td>Number</td><td>10</td><td>否</td><td>10</td><td>每页条数（不传默认10）</td></tr><tr><td>templateType</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>模版类型：1=意向标签 ，调用方无需传</td></tr><tr><td>name</td><td>String</td><td>50</td><td>否</td><td>示例人员</td><td>模版名称（模糊查询）</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;pageNum&quot;: 1,
  &quot;pageSize&quot;: 10,
  &quot;templateType&quot;: 1,
  &quot;name&quot;: &quot;示例人员&quot;
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>total</td><td>Number</td><td>10</td><td>否</td><td>2</td><td>总记录数</td></tr><tr><td><span></span>pages</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>总页数</td></tr><tr><td><span></span>list</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>意向度模板列表</td></tr><tr><td><span></span>id</td><td>Number</td><td>19</td><td>否</td><td>1004</td><td>模版ID</td></tr><tr><td><span></span>type</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>模版类型：1=意向标签 2=自定义字段</td></tr><tr><td><span></span>name</td><td>String</td><td>50</td><td>否</td><td>示例人员</td><td>模版名称</td></tr><tr><td><span></span>remark</td><td>String</td><td>200</td><td>否</td><td>用于外呼意向度打标</td><td>备注</td></tr><tr><td><span></span>status</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>状态：1=启用 0=禁用</td></tr><tr><td><span></span>createBy</td><td>String</td><td>32</td><td>否</td><td>AB44D6E3ED6A4179BE34A712EC2041C4</td><td>创建人ID（内部userId）</td></tr><tr><td><span></span>createByName</td><td>String</td><td>50</td><td>否</td><td>张三</td><td>创建人名称</td></tr><tr><td><span></span>updateBy</td><td>String</td><td>32</td><td>否</td><td>AB44D6E3ED6A4179BE34A712EC2041C4</td><td>更新人ID（内部userId）</td></tr><tr><td><span></span>updateByName</td><td>String</td><td>50</td><td>否</td><td>张三</td><td>更新人名称</td></tr><tr><td><span></span>createTime</td><td>String</td><td>20</td><td>否</td><td>2024-01-01 10:00:00</td><td>创建时间</td></tr><tr><td><span></span>updateTime</td><td>String</td><td>20</td><td>否</td><td>2024-01-01 10:00:00</td><td>更新时间</td></tr><tr><td><span></span>tags</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>关联标签列表</td></tr><tr><td><span></span>tagCode</td><td>String</td><td>50</td><td>否</td><td>1</td><td>标签标识</td></tr><tr><td><span></span>tagName</td><td>String</td><td>50</td><td>否</td><td>高意向</td><td>标签名称</td></tr><tr><td><span></span>tagDescription</td><td>String</td><td>2000</td><td>否</td><td>明确表达需求或同意跟进</td><td>标签描述</td></tr><tr><td><span></span>tagType</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>标签类型：1=意向标签 2=自定义字段</td></tr><tr><td><span></span>sortOrder</td><td>Number</td><td>10</td><td>否</td><td>0</td><td>排序序号</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;成功&quot;,
  &quot;body&quot;: {
    &quot;total&quot;: 2,
    &quot;pages&quot;: 1,
    &quot;list&quot;: [
      {
        &quot;createBy&quot;: &quot;AB44D6E3ED6A4179BE34A712EC2041C4&quot;,
        &quot;createByName&quot;: &quot;张三&quot;,
        &quot;updateByName&quot;: &quot;张三&quot;,
        &quot;updateBy&quot;: &quot;AB44D6E3ED6A4179BE34A712EC2041C4&quot;,
        &quot;createTime&quot;: &quot;2024-01-01 10:00:00&quot;,
        &quot;name&quot;: &quot;示例人员&quot;,
        &quot;remark&quot;: &quot;用于外呼意向度打标&quot;,
        &quot;updateTime&quot;: &quot;2024-01-01 10:00:00&quot;,
        &quot;id&quot;: 1004,
        &quot;type&quot;: 1,
        &quot;status&quot;: 1,
        &quot;tags&quot;: [
          {
            &quot;tagCode&quot;: &quot;1&quot;,
            &quot;sortOrder&quot;: 0,
            &quot;tagType&quot;: 1,
            &quot;tagName&quot;: &quot;高意向&quot;,
            &quot;tagDescription&quot;: &quot;明确表达需求或同意跟进&quot;
          }
        ]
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
PLAIN=&#39;{&quot;pageNum&quot;:1,&quot;pageSize&quot;:10,&quot;templateType&quot;:1,&quot;name&quot;:&quot;示例人员&quot;}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/aiCallOut/pageIntentionTemplate&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const E=n(u,[["render",c]]);export{y as __pageData,E as default};
