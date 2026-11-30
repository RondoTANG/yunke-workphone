import{_ as a,C as s,o as e,c as o,j as d,a as i,E as p,a5 as r}from"./chunks/framework.BCVhNqiI.js";const S=JSON.parse('{"title":"WhatsApp-新建批量加好友任","description":"微小助营销管理","frontmatter":{"title":"WhatsApp-新建批量加好友任","description":"微小助营销管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/wxTask/whatsappBusiness/createAddCustomerTask","contentType":"application/json","request":"{\\n  \\"taskName\\": \\"WhatsApp商业版加好友任务\\",\\n  \\"addType\\": 0,\\n  \\"taskKey\\": \\"demo-record-1143\\",\\n  \\"taskQuan\\": 100,\\n  \\"tasks\\": [\\n    {\\n      \\"mobileCountryCode\\": \\"+86\\",\\n      \\"friendKey\\": \\"1128\\"\\n    }\\n  ],\\n  \\"doMansElement\\": [\\n    {\\n      \\"id\\": \\"user_001\\",\\n      \\"isDept\\": \\"false\\",\\n      \\"name\\": \\"张三\\"\\n    }\\n  ],\\n  \\"startTime\\": \\"2024-01-01 00:00:00\\",\\n  \\"endTime\\": \\"2024-12-31 23:59:59\\"\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"操作成功\\",\\n  \\"body\\": \\"92B1CFD36C9E4FE4BB67278E91C5A33A\\"\\n}","failure":"{\\n  \\"code\\": 400,\\n  \\"message\\": \\"<error message>\\"\\n}"}},"headers":[],"relativePath":"reference/275.md","filePath":"reference/275.md"}'),u={name:"reference/275.md"};function q(c,t,h,v,l,m){const n=s("ApiSandbox");return e(),o("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[i("WhatsApp-新建批量加好友任"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 微小助营销管理"),d("span",null,"采集日期 2026-11-26")],-1)),p(n),t[2]||(t[2]=r(`<div class="source-content"><div><div><div></div><div><span>高级版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/wxTask/whatsappBusiness/createAddCustomerTask</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>20次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>新建批量加好友任务，支持文件导入和手动输入两种创建方式</p><p>1、文件导入：可在表中填写区号、手机号、验证消息（每个人可配置不同）、姓名</p><p>                           2、手动输入：统一配置验证消息，支持文本、图片、视频</p><p><br></p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>taskName</td><td>String</td><td>100</td><td><span>是</span></td><td>WhatsApp商业版加好友任务</td><td>任务名称</td></tr><tr><td><span></span>addType</td><td>Number</td><td>3</td><td><span>是</span></td><td>0</td><td>添加方式：0-模板上传，1-个人手动添加</td></tr><tr><td><span></span>taskKey</td><td>String</td><td>50</td><td>否</td><td>demo-record-1143</td><td>任务Key，addType=0时必填</td></tr><tr><td><span></span>taskQuan</td><td>Number</td><td>10</td><td>否</td><td>100</td><td>好友数量，addType=0时必填</td></tr><tr><td><span></span>tasks</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>好友列表，addType=1时必填</td></tr><tr><td><span></span>mobileCountryCode</td><td>String</td><td>10</td><td><span>是</span></td><td>+86</td><td>手机号区号</td></tr><tr><td><span></span>friendKey</td><td>String</td><td>20</td><td><span>是</span></td><td>1128</td><td>手机号</td></tr><tr><td><span></span>doMansElement</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>[...]</td><td>执行人列表</td></tr><tr><td><span></span>id</td><td>String</td><td>64</td><td><span>是</span></td><td>user_001</td><td>执行人ID</td></tr><tr><td><span></span>isDept</td><td>String</td><td>5</td><td><span>是</span></td><td>false</td><td>是否为部门</td></tr><tr><td><span></span>name</td><td>String</td><td>50</td><td>否</td><td>张三</td><td>执行人名称</td></tr><tr><td><span></span>startTime</td><td>String</td><td>19</td><td>否</td><td>2024-01-01 00:00:00</td><td>任务开始时间</td></tr><tr><td><span></span>endTime</td><td>String</td><td>19</td><td>否</td><td>2024-12-31 23:59:59</td><td>任务结束时间</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;taskName&quot;: &quot;WhatsApp商业版加好友任务&quot;,
  &quot;addType&quot;: 0,
  &quot;taskKey&quot;: &quot;demo-record-1143&quot;,
  &quot;taskQuan&quot;: 100,
  &quot;tasks&quot;: [
    {
      &quot;mobileCountryCode&quot;: &quot;+86&quot;,
      &quot;friendKey&quot;: &quot;1128&quot;
    }
  ],
  &quot;doMansElement&quot;: [
    {
      &quot;id&quot;: &quot;user_001&quot;,
      &quot;isDept&quot;: &quot;false&quot;,
      &quot;name&quot;: &quot;张三&quot;
    }
  ],
  &quot;startTime&quot;: &quot;2024-01-01 00:00:00&quot;,
  &quot;endTime&quot;: &quot;2024-12-31 23:59:59&quot;
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 基础类型<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><span></span><div><div>body 为 String 基础类型</div><div>示例值：92B1CFD36C9E4FE4BB67278E91C5A33A</div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>200</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;操作成功&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>&quot;92B1CFD36C9E4FE4BB67278E91C5A33A&quot;</span>
<span>}</span></pre></div></div><div><div><span></span>失败响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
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
PLAIN=&#39;{&quot;taskName&quot;:&quot;WhatsApp商业版加好友任务&quot;,&quot;addType&quot;:0,&quot;taskKey&quot;:&quot;demo-record-1143&quot;,&quot;taskQuan&quot;:100,&quot;tasks&quot;:[{&quot;mobileCountryCode&quot;:&quot;+86&quot;,&quot;friendKey&quot;:&quot;1128&quot;}],&quot;doMansElement&quot;:[{&quot;id&quot;:&quot;user_001&quot;,&quot;isDept&quot;:&quot;false&quot;,&quot;name&quot;:&quot;张三&quot;}],&quot;startTime&quot;:&quot;2024-01-01 00:00:00&quot;,&quot;endTime&quot;:&quot;2024-12-31 23:59:59&quot;}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/wxTask/whatsappBusiness/createAddCustomerTask&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const b=a(u,[["render",q]]);export{S as __pageData,b as default};
