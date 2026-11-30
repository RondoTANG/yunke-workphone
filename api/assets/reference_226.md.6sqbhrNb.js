import{_ as n,C as o,o as a,c as s,j as d,a as r,E as u,a5 as i}from"./chunks/framework.BCVhNqiI.js";const S=JSON.parse('{"title":"发朋友圈获取素材","description":"微小助营销管理","frontmatter":{"title":"发朋友圈获取素材","description":"微小助营销管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/wxTask/getMaterial","contentType":"application/json","request":"{\\n  \\"pageNum\\": 1,\\n  \\"pageSize\\": 20,\\n  \\"type\\": 1,\\n  \\"title\\": \\"素材标题\\",\\n  \\"labels\\": \\"标签1,标签2\\",\\n  \\"status\\": 2,\\n  \\"id\\": \\"demo-record-1126\\",\\n  \\"spaceType\\": 2,\\n  \\"content\\": \\"素材内容\\",\\n  \\"createUserId\\": \\"user_001\\",\\n  \\"departmentId\\": \\"dept_001\\"\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"success\\",\\n  \\"body\\": {\\n    \\"data\\": [\\n      {\\n        \\"id\\": \\"1\\",\\n        \\"title\\": \\"素材标题\\",\\n        \\"content\\": \\"素材内容\\",\\n        \\"type\\": 1,\\n        \\"imagePath\\": \\"https://example.invalid/resource...\\",\\n        \\"labels\\": \\"标签1,标签2\\",\\n        \\"status\\": 2,\\n        \\"createTime\\": \\"2024-01-01 00:00:00\\",\\n        \\"userName\\": \\"张三\\",\\n        \\"remark\\": \\"备注\\",\\n        \\"spaceType\\": 2,\\n        \\"praiseNum\\": 5,\\n        \\"commentNum\\": 3,\\n        \\"transmitCount\\": 10\\n      }\\n    ],\\n    \\"pageCount\\": 5,\\n    \\"total\\": 100,\\n    \\"pageNum\\": 1,\\n    \\"pageSize\\": 20\\n  }\\n}","failure":"{\\n  \\"code\\": 400,\\n  \\"message\\": \\"<error message>\\"\\n}"}},"headers":[],"relativePath":"reference/226.md","filePath":"reference/226.md"}'),p={name:"reference/226.md"};function q(c,t,l,h,v,m){const e=o("ApiSandbox");return a(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[r("发朋友圈获取素材"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 微小助营销管理"),d("span",null,"采集日期 2026-11-26")],-1)),u(e),t[2]||(t[2]=i(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/wxTask/getMaterial</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>无限制</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>发朋友圈获取素材接口</p><p>用于查询朋友圈素材信息。</p><p>⚠️注意控制调用频率，以免触发平台安全机制，导致接口封禁，影响业务正常使用。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>pageNum</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>页码（默认1）</td></tr><tr><td>pageSize</td><td>Number</td><td>10</td><td>否</td><td>20</td><td>每页条数（默认20）</td></tr><tr><td>type</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>素材类型：1=文本，2=图片，3=视频，4=链接</td></tr><tr><td>title</td><td>String</td><td>100</td><td>否</td><td>素材标题</td><td>素材标题（模糊搜索）</td></tr><tr><td>labels</td><td>String</td><td>500</td><td>否</td><td>标签1,标签2</td><td>素材标签（逗号分隔）</td></tr><tr><td>status</td><td>Number</td><td>3</td><td>否</td><td>2</td><td>审核状态：1=待审核，2=已审核，3=拒绝</td></tr><tr><td>id</td><td>String</td><td>50</td><td>否</td><td>demo-record-1126</td><td>素材ID（精确查询）</td></tr><tr><td>spaceType</td><td>Number</td><td>3</td><td>否</td><td>2</td><td>转发类型：1=微信好友，2=朋友圈，3=微销好友，4=微销朋友圈</td></tr><tr><td>content</td><td>String</td><td>5000</td><td>否</td><td>素材内容</td><td>素材内容（模糊搜索）</td></tr><tr><td>createUserId</td><td>String</td><td>50</td><td>否</td><td>user_001</td><td>素材创建人ID</td></tr><tr><td>departmentId</td><td>String</td><td>50</td><td>否</td><td>dept_001</td><td>素材创建人部门ID</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;pageNum&quot;: 1,
  &quot;pageSize&quot;: 20,
  &quot;type&quot;: 1,
  &quot;title&quot;: &quot;素材标题&quot;,
  &quot;labels&quot;: &quot;标签1,标签2&quot;,
  &quot;status&quot;: 2,
  &quot;id&quot;: &quot;demo-record-1126&quot;,
  &quot;spaceType&quot;: 2,
  &quot;content&quot;: &quot;素材内容&quot;,
  &quot;createUserId&quot;: &quot;user_001&quot;,
  &quot;departmentId&quot;: &quot;dept_001&quot;
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>data</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>素材列表</td></tr><tr><td><span></span>id</td><td>String</td><td>20</td><td>否</td><td>1</td><td>素材ID</td></tr><tr><td><span></span>title</td><td>String</td><td>100</td><td>否</td><td>素材标题</td><td>素材标题</td></tr><tr><td><span></span>content</td><td>String</td><td>5000</td><td>否</td><td>素材内容</td><td>素材内容（图片/视频为URL）</td></tr><tr><td><span></span>type</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>素材类型：1=文本，2=图片，3=视频，4=链接</td></tr><tr><td><span></span>imagePath</td><td>String</td><td>200</td><td>否</td><td>https://example.invalid/resource...</td><td>封面图片路径</td></tr><tr><td><span></span>labels</td><td>String</td><td>500</td><td>否</td><td>标签1,标签2</td><td>素材标签</td></tr><tr><td><span></span>status</td><td>Number</td><td>3</td><td>否</td><td>2</td><td>审核状态：1=待审核，2=已审核，3=拒绝</td></tr><tr><td><span></span>createTime</td><td>String</td><td>20</td><td>否</td><td>2024-01-01 00:00:00</td><td>创建时间</td></tr><tr><td><span></span>userName</td><td>String</td><td>50</td><td>否</td><td>张三</td><td>创建人名称</td></tr><tr><td><span></span>remark</td><td>String</td><td>500</td><td>否</td><td>备注</td><td>备注</td></tr><tr><td><span></span>spaceType</td><td>Number</td><td>3</td><td>否</td><td>2</td><td>转发类型</td></tr><tr><td><span></span>praiseNum</td><td>Number</td><td>10</td><td>否</td><td>5</td><td>点赞数</td></tr><tr><td><span></span>commentNum</td><td>Number</td><td>10</td><td>否</td><td>3</td><td>评论数</td></tr><tr><td><span></span>transmitCount</td><td>Number</td><td>10</td><td>否</td><td>10</td><td>转发数</td></tr><tr><td><span></span>pageCount</td><td>Number</td><td>10</td><td>否</td><td>5</td><td>总页数</td></tr><tr><td><span></span>total</td><td>Number</td><td>10</td><td>否</td><td>100</td><td>总记录数</td></tr><tr><td><span></span>pageNum</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>当前页码</td></tr><tr><td><span></span>pageSize</td><td>Number</td><td>10</td><td>否</td><td>20</td><td>每页条数</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;success&quot;,
  &quot;body&quot;: {
    &quot;data&quot;: [
      {
        &quot;id&quot;: &quot;1&quot;,
        &quot;title&quot;: &quot;素材标题&quot;,
        &quot;content&quot;: &quot;素材内容&quot;,
        &quot;type&quot;: 1,
        &quot;imagePath&quot;: &quot;https://example.invalid/resource...&quot;,
        &quot;labels&quot;: &quot;标签1,标签2&quot;,
        &quot;status&quot;: 2,
        &quot;createTime&quot;: &quot;2024-01-01 00:00:00&quot;,
        &quot;userName&quot;: &quot;张三&quot;,
        &quot;remark&quot;: &quot;备注&quot;,
        &quot;spaceType&quot;: 2,
        &quot;praiseNum&quot;: 5,
        &quot;commentNum&quot;: 3,
        &quot;transmitCount&quot;: 10
      }
    ],
    &quot;pageCount&quot;: 5,
    &quot;total&quot;: 100,
    &quot;pageNum&quot;: 1,
    &quot;pageSize&quot;: 20
  }
}</pre></div></div><div><div><span></span>失败响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>400</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;&lt;error message&gt;&quot;</span>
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
PLAIN=&#39;{&quot;pageNum&quot;:1,&quot;pageSize&quot;:20,&quot;type&quot;:1,&quot;title&quot;:&quot;素材标题&quot;,&quot;labels&quot;:&quot;标签1,标签2&quot;,&quot;status&quot;:2,&quot;id&quot;:&quot;demo-record-1126&quot;,&quot;spaceType&quot;:2,&quot;content&quot;:&quot;素材内容&quot;,&quot;createUserId&quot;:&quot;user_001&quot;,&quot;departmentId&quot;:&quot;dept_001&quot;}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/wxTask/getMaterial&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const g=n(p,[["render",q]]);export{S as __pageData,g as default};
