import{_ as n,C as e,o as a,c as s,j as d,a as u,E as p,a5 as r}from"./chunks/framework.BCVhNqiI.js";const P=JSON.parse('{"title":"批量保存SIP账户信息","description":"双向外呼管理","frontmatter":{"title":"批量保存SIP账户信息","description":"双向外呼管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/sipCall/batchSaveSipAccount","contentType":"application/json","request":"[\\n  {\\n    \\"account\\": \\"demo-record-1072\\",\\n    \\"pwd\\": \\"******\\",\\n    \\"host\\": \\"sip.example.com\\",\\n    \\"showNum\\": \\"01012345678\\",\\n    \\"accountPhone\\": \\"sip_m_001\\",\\n    \\"pwdPhone\\": \\"xyz789\\",\\n    \\"hostPhone\\": \\"m.sip.example.com\\",\\n    \\"showNumPhone\\": \\"01087654321\\",\\n    \\"username\\": \\"张三\\",\\n    \\"cellphone\\": \\"13800000000\\",\\n    \\"departmentName\\": \\"销售部\\",\\n    \\"userId\\": \\"demo-record-1070\\"\\n  }\\n]","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"操作完成\\",\\n  \\"body\\": {\\n    \\"totalCount\\": 2,\\n    \\"successCount\\": 2,\\n    \\"failCount\\": 0,\\n    \\"failDetails\\": [\\n      {\\n        \\"sipAccount\\": {\\n          \\"account\\": \\"demo-record-1073\\",\\n          \\"pwd\\": \\"******\\",\\n          \\"host\\": \\"sip.example.com\\",\\n          \\"showNum\\": \\"01012345680\\",\\n          \\"username\\": \\"王五\\",\\n          \\"cellphone\\": \\"13800000000\\",\\n          \\"userId\\": \\"demo-record-1074\\",\\n          \\"departmentName\\": \\"技术部\\",\\n          \\"sipType\\": \\"yongyou\\"\\n        },\\n        \\"code\\": 1,\\n        \\"failReason\\": \\"账户已存在\\"\\n      }\\n    ]\\n  }\\n}","failure":"{\\n  \\"code\\": 400,\\n  \\"message\\": \\"<error message>\\"\\n}"}},"headers":[],"relativePath":"reference/146.md","filePath":"reference/146.md"}'),i={name:"reference/146.md"};function c(q,t,h,l,m,v){const o=e("ApiSandbox");return a(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[u("批量保存SIP账户信息"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 双向外呼管理"),d("span",null,"采集日期 2026-11-26")],-1)),p(o),t[2]||(t[2]=r(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/sipCall/batchSaveSipAccount</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>1次/秒</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>批量保存SIP账户信息接口</p><p>接口描述：批量保存SIP账户信息，传入数据集合数量上限1000条；请求格式采用JSON提交，请求体为JSON数组。特别说明：userId属于第三方标识，仅接口新建用户时同步生成；非接口创建的用户不存在该标识，后续业务接口如需使用userId，可通过用户模块手机号补全用户ID流程补齐数据。</p><p>⚠️注意控制调用频率，以免触发平台安全机制，导致接口封禁，影响业务正常使用。</p></div></section><section><h2 id="section-3">请求参数（数组元素）<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><span></span><div><div>请求体为对象数组（List），以下为每个数组元素的字段定义</div></div></div><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>account</td><td>String</td><td>20</td><td><span>是</span></td><td>demo-record-1072</td><td>PC端 SIP 账户</td></tr><tr><td>pwd</td><td>String</td><td>50</td><td><span>是</span></td><td>******</td><td>PC端 SIP 密码</td></tr><tr><td>host</td><td>String</td><td>50</td><td><span>是</span></td><td>sip.example.com</td><td>PC端 SIP 域名</td></tr><tr><td>showNum</td><td>String</td><td>20</td><td><span>是</span></td><td>01012345678</td><td>PC端 SIP 外显号码</td></tr><tr><td>accountPhone</td><td>String</td><td>50</td><td>否</td><td>sip_m_001</td><td>手机端 SIP 账户</td></tr><tr><td>pwdPhone</td><td>String</td><td>50</td><td>否</td><td>xyz789</td><td>手机端 SIP 密码</td></tr><tr><td>hostPhone</td><td>String</td><td>50</td><td>否</td><td>m.sip.example.com</td><td>手机端 SIP 域名</td></tr><tr><td>showNumPhone</td><td>String</td><td>20</td><td>否</td><td>01087654321</td><td>手机端 SIP 外显号码</td></tr><tr><td>username</td><td>String</td><td>50</td><td><span>是</span></td><td>张三</td><td>用户名</td></tr><tr><td>cellphone</td><td>String</td><td>20</td><td><span>是</span></td><td>13800000000</td><td>工作台账户（登录手机号）</td></tr><tr><td>departmentName</td><td>String</td><td>50</td><td>否</td><td>销售部</td><td>部门名称</td></tr><tr><td>userId</td><td>String</td><td>64</td><td><span>是</span></td><td>demo-record-1070</td><td>用户ID</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON（数组）<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>[
  {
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
    &quot;userId&quot;: &quot;demo-record-1070&quot;
  }
]</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>totalCount</td><td>Number</td><td>10</td><td><span>是</span></td><td>2</td><td>总处理数</td></tr><tr><td><span></span>successCount</td><td>Number</td><td>10</td><td><span>是</span></td><td>2</td><td>成功数</td></tr><tr><td><span></span>failCount</td><td>Number</td><td>10</td><td><span>是</span></td><td>0</td><td>失败数</td></tr><tr><td><span></span>failDetails</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>失败详情列表（全部成功时为空数组）</td></tr><tr><td><span></span>sipAccount</td><td>Object</td><td>-</td><td><span>是</span></td><td>{...}</td><td>失败的 SIP 账户</td></tr><tr><td><span></span>account</td><td>String</td><td>50</td><td><span>是</span></td><td>demo-record-1073</td><td>PC端 SIP 账户</td></tr><tr><td><span></span>pwd</td><td>String</td><td>50</td><td><span>是</span></td><td>******</td><td>PC端 SIP 密码</td></tr><tr><td><span></span>host</td><td>String</td><td>50</td><td><span>是</span></td><td>sip.example.com</td><td>PC端 SIP 域名</td></tr><tr><td><span></span>showNum</td><td>String</td><td>20</td><td><span>是</span></td><td>01012345680</td><td>PC端 SIP 外显号码</td></tr><tr><td><span></span>username</td><td>String</td><td>50</td><td><span>是</span></td><td>王五</td><td>用户名</td></tr><tr><td><span></span>cellphone</td><td>String</td><td>20</td><td><span>是</span></td><td>13800000000</td><td>工作台账户</td></tr><tr><td><span></span>userId</td><td>String</td><td>50</td><td><span>是</span></td><td>demo-record-1074</td><td>用户ID</td></tr><tr><td><span></span>departmentName</td><td>String</td><td>50</td><td>否</td><td>技术部</td><td>部门名称</td></tr><tr><td><span></span>sipType</td><td>String</td><td>20</td><td>否</td><td>yongyou</td><td>SIP 外呼类型</td></tr><tr><td><span></span>companyCode</td><td>String</td><td>50</td><td><span>是</span></td><td>company001</td><td>企业编码（由请求头企业码注入）</td></tr><tr><td><span></span>code</td><td>Number</td><td>10</td><td><span>是</span></td><td>0</td><td>失败错误码</td></tr><tr><td><span></span>failReason</td><td>String</td><td>255</td><td><span>是</span></td><td>账户已存在</td><td>失败原因</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;操作完成&quot;,
  &quot;body&quot;: {
    &quot;totalCount&quot;: 2,
    &quot;successCount&quot;: 2,
    &quot;failCount&quot;: 0,
    &quot;failDetails&quot;: [
      {
        &quot;sipAccount&quot;: {
          &quot;account&quot;: &quot;demo-record-1073&quot;,
          &quot;pwd&quot;: &quot;******&quot;,
          &quot;host&quot;: &quot;sip.example.com&quot;,
          &quot;showNum&quot;: &quot;01012345680&quot;,
          &quot;username&quot;: &quot;王五&quot;,
          &quot;cellphone&quot;: &quot;13800000000&quot;,
          &quot;userId&quot;: &quot;demo-record-1074&quot;,
          &quot;departmentName&quot;: &quot;技术部&quot;,
          &quot;sipType&quot;: &quot;yongyou&quot;
        },
        &quot;code&quot;: 1,
        &quot;failReason&quot;: &quot;账户已存在&quot;
      }
    ]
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
PLAIN=&#39;[{&quot;account&quot;:&quot;demo-record-1072&quot;,&quot;pwd&quot;:&quot;demo-placeholder&quot;,&quot;host&quot;:&quot;sip.example.com&quot;,&quot;showNum&quot;:&quot;01012345678&quot;,&quot;accountPhone&quot;:&quot;sip_m_001&quot;,&quot;pwdPhone&quot;:&quot;xyz789&quot;,&quot;hostPhone&quot;:&quot;m.sip.example.com&quot;,&quot;showNumPhone&quot;:&quot;01087654321&quot;,&quot;username&quot;:&quot;张三&quot;,&quot;cellphone&quot;:&quot;13800000000&quot;,&quot;departmentName&quot;:&quot;销售部&quot;,&quot;userId&quot;:&quot;demo-record-1070&quot;}]&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/sipCall/batchSaveSipAccount&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const I=n(i,[["render",c]]);export{P as __pageData,I as default};
