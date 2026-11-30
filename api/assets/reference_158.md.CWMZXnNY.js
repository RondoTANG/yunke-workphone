import{_ as e,C as n,o as s,c as a,j as d,a as i,E as r,a5 as u}from"./chunks/framework.BCVhNqiI.js";const I=JSON.parse('{"title":"SIM卡插拔状态记录查询","description":"手机设备管理","frontmatter":{"title":"SIM卡插拔状态记录查询","description":"手机设备管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/simstatus/v1/records","contentType":"application/json","request":"{\\n  \\"simInOutStartDate\\": \\"2024-01-01\\",\\n  \\"simInOutEndDate\\": \\"2024-01-31\\",\\n  \\"sim1Status\\": 1,\\n  \\"sim2Status\\": 1,\\n  \\"sortReq\\": {},\\n  \\"pageNumber\\": 1,\\n  \\"pageSize\\": 10,\\n  \\"imei\\": \\"000000000000000\\"\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"查询成功\\",\\n  \\"body\\": [\\n    {\\n      \\"simStatusRecordId\\": \\"record001\\",\\n      \\"simUserName\\": \\"张三\\",\\n      \\"simDepartmentName\\": \\"研发部\\",\\n      \\"simImei\\": \\"861234567890123\\",\\n      \\"simInOutDate\\": \\"2024-01-15 10:30:00\\",\\n      \\"sim1OperatorsInfo\\": \\"中国移动\\",\\n      \\"sim1Phone\\": \\"13800000000\\",\\n      \\"sim1StatusInfo\\": \\"正常\\",\\n      \\"sim2OperatorsInfo\\": \\"中国联通\\",\\n      \\"sim2Phone\\": \\"13800000000\\",\\n      \\"sim2StatusInfo\\": \\"正常\\",\\n      \\"userId\\": \\"demo-record-1026\\",\\n      \\"userPhone\\": \\"13800000000\\",\\n      \\"departmentId\\": \\"demo-record-1079\\"\\n    }\\n  ]\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/158.md","filePath":"reference/158.md"}'),q={name:"reference/158.md"};function p(c,t,m,h,v,S){const o=n("ApiSandbox");return s(),a("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[i("SIM卡插拔状态记录查询"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 手机设备管理"),d("span",null,"采集日期 2026-11-26")],-1)),r(o),t[2]||(t[2]=u(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/simstatus/v1/records</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>1次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>获取SIM卡插拔状态、运营商筛选选项；调用SIM卡插拔状态查询接口时，需传入本接口返回的对应参数值。</p><p><span>注：需要联系售后同事打开【开启插拔卡统计开关】配置开关。</span></p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>simInOutStartDate</td><td>String</td><td>20</td><td>否</td><td>2024-01-01</td><td>SIM卡插拔开始时间</td></tr><tr><td>simInOutEndDate</td><td>String</td><td>20</td><td>否</td><td>2024-01-31</td><td>SIM卡插拔结束时间</td></tr><tr><td>sim1Status</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>SIM卡1状态。值参见【获取插拔卡sim卡状态和运营商的筛选条件选项】接口</td></tr><tr><td>sim2Status</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>SIM卡2状态。值参见【获取插拔卡sim卡状态和运营商的筛选条件选项】接口</td></tr><tr><td>sortReq</td><td>Object</td><td>-</td><td>否</td><td>{&quot;field&quot;:&quot;simInOutDate&quot;,&quot;order&quot;:&quot;desc&quot;}</td><td>排序参数，field为排序字段，order为asc/desc</td></tr><tr><td>pageNumber</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>查询页数，默认1</td></tr><tr><td>pageSize</td><td>Number</td><td>10</td><td>否</td><td>10</td><td>每页数量，默认10</td></tr><tr><td>imei</td><td>String</td><td>50</td><td>否</td><td>000000000000000</td><td>设备IMEI号，传入后自动转为查询对应用户</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;simInOutStartDate&quot;: &quot;2024-01-01&quot;,
  &quot;simInOutEndDate&quot;: &quot;2024-01-31&quot;,
  &quot;sim1Status&quot;: 1,
  &quot;sim2Status&quot;: 1,
  &quot;sortReq&quot;: {},
  &quot;pageNumber&quot;: 1,
  &quot;pageSize&quot;: 10,
  &quot;imei&quot;: &quot;000000000000000&quot;
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>simStatusRecordId</td><td>String</td><td>32</td><td>否</td><td>record001</td><td>SIM卡状态记录ID</td></tr><tr><td>simUserName</td><td>String</td><td>50</td><td>否</td><td>张三</td><td>SIM卡用户姓名</td></tr><tr><td>simImei</td><td>String</td><td>50</td><td>否</td><td>861234567890123</td><td>SIM卡绑定的设备IMEI</td></tr><tr><td>simInOutDate</td><td>String</td><td>20</td><td>否</td><td>2024-01-15 10:30:00</td><td>SIM卡插拔时间</td></tr><tr><td>sim1OperatorsInfo</td><td>String</td><td>500</td><td>否</td><td>中国移动</td><td>SIM卡1运营商</td></tr><tr><td>sim1Phone</td><td>String</td><td>20</td><td>否</td><td>13800000000</td><td>SIM卡1手机号</td></tr><tr><td>sim1StatusInfo</td><td>String</td><td>500</td><td>否</td><td>正常</td><td>SIM卡1状态</td></tr><tr><td>sim2OperatorsInfo</td><td>String</td><td>500</td><td>否</td><td>中国联通</td><td>SIM卡2运营商</td></tr><tr><td>sim2Phone</td><td>String</td><td>20</td><td>否</td><td>13800000000</td><td>SIM卡2手机号</td></tr><tr><td>sim2StatusInfo</td><td>String</td><td>500</td><td>否</td><td>正常</td><td>SIM卡2状态</td></tr><tr><td>userId</td><td>String</td><td>64</td><td>否</td><td>demo-record-1026</td><td>用户ID(来源新建用户接口入参userId)</td></tr><tr><td>userPhone</td><td>String</td><td>20</td><td>否</td><td>13800000000</td><td>用户账号（手机号）</td></tr><tr><td>departmentId</td><td>String</td><td>32</td><td>否</td><td>demo-record-1079</td><td>部门ID(来源创建部门接口入参id)</td></tr><tr><td>triggerSource</td><td>String</td><td>50</td><td>否</td><td>-</td><td>记录上传原因</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;查询成功&quot;,
  &quot;body&quot;: [
    {
      &quot;simStatusRecordId&quot;: &quot;record001&quot;,
      &quot;simUserName&quot;: &quot;张三&quot;,
      &quot;simDepartmentName&quot;: &quot;研发部&quot;,
      &quot;simImei&quot;: &quot;861234567890123&quot;,
      &quot;simInOutDate&quot;: &quot;2024-01-15 10:30:00&quot;,
      &quot;sim1OperatorsInfo&quot;: &quot;中国移动&quot;,
      &quot;sim1Phone&quot;: &quot;13800000000&quot;,
      &quot;sim1StatusInfo&quot;: &quot;正常&quot;,
      &quot;sim2OperatorsInfo&quot;: &quot;中国联通&quot;,
      &quot;sim2Phone&quot;: &quot;13800000000&quot;,
      &quot;sim2StatusInfo&quot;: &quot;正常&quot;,
      &quot;userId&quot;: &quot;demo-record-1026&quot;,
      &quot;userPhone&quot;: &quot;13800000000&quot;,
      &quot;departmentId&quot;: &quot;demo-record-1079&quot;
    }
  ]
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
PLAIN=&#39;{&quot;simInOutStartDate&quot;:&quot;2024-01-01&quot;,&quot;simInOutEndDate&quot;:&quot;2024-01-31&quot;,&quot;sim1Status&quot;:1,&quot;sim2Status&quot;:1,&quot;sortReq&quot;:{},&quot;pageNumber&quot;:1,&quot;pageSize&quot;:10,&quot;imei&quot;:&quot;000000000000000&quot;}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/simstatus/v1/records&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const b=e(q,[["render",p]]);export{I as __pageData,b as default};
