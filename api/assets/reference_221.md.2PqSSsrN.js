import{_ as n,C as a,o,c as s,j as d,a as r,E as u,a5 as i}from"./chunks/framework.BCVhNqiI.js";const S=JSON.parse('{"title":"查询员工执行任务详情","description":"微小助营销管理","frontmatter":{"title":"查询员工执行任务详情","description":"微小助营销管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/wxTask/getTaskDetailListDoMans","contentType":"application/json","request":"{\\n  \\"taskKey\\": \\"00000000000000000000000000000465\\",\\n  \\"doMans\\": \\"张三\\",\\n  \\"doStatus\\": \\"2\\",\\n  \\"pageNum\\": 1,\\n  \\"pageSize\\": 20,\\n  \\"startTime\\": \\"2024-01-01 00:00:00\\",\\n  \\"endTime\\": \\"2024-12-31 23:59:59\\"\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"操作成功\\",\\n  \\"body\\": {\\n    \\"data\\": [\\n      {\\n        \\"userId\\": \\"user_001\\",\\n        \\"partnerId\\": \\"partner_001\\",\\n        \\"userName\\": \\"张三\\",\\n        \\"phone\\": \\"138****8000\\",\\n        \\"deptId\\": \\"dept_001\\",\\n        \\"dept\\": \\"销售部\\",\\n        \\"rank\\": 1,\\n        \\"num\\": \\"10\\",\\n        \\"doStatus\\": \\"2\\",\\n        \\"createTime\\": \\"2024-01-15 10:00\\",\\n        \\"userWxAlias\\": \\"wxid_abc\\",\\n        \\"userWxPhone\\": \\"138****8000\\",\\n        \\"rewardMoney\\": 500,\\n        \\"isAgency\\": \\"2\\",\\n        \\"remark\\": \\"备注1\\\\\\\\\\",\\n        \\"notExecutedNum\\": 5,\\n        \\"sendNum\\": 10,\\n        \\"notExistNum\\": 2,\\n        \\"interactRecord\\": {},\\n        \\"userInfo\\": {},\\n        \\"url\\": \\"https://example.invalid/resource...\\",\\n        \\"farmExecuteStat\\": {}\\n      }\\n    ],\\n    \\"pageCount\\": 10,\\n    \\"total\\": 100,\\n    \\"pageNum\\": 1,\\n    \\"pageSize\\": 20\\n  }\\n}","failure":"{\\n  \\"code\\": 400,\\n  \\"message\\": \\"<error message>\\"\\n}"}},"headers":[],"relativePath":"reference/221.md","filePath":"reference/221.md"}'),p={name:"reference/221.md"};function q(c,t,h,l,m,v){const e=a("ApiSandbox");return o(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[r("查询员工执行任务详情"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 微小助营销管理"),d("span",null,"采集日期 2026-11-26")],-1)),u(e),t[2]||(t[2]=i(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/wxTask/getTaskDetailListDoMans</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>10次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>查询员工执行任务详情(添加好友、备注、群发、标签、拉群)</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>taskKey</td><td>String</td><td>32</td><td><span>是</span></td><td>00000000000000000000000000000465</td><td>任务Key</td></tr><tr><td>doMans</td><td>String</td><td>255</td><td>否</td><td>张三</td><td>用户名</td></tr><tr><td>doStatus</td><td>String</td><td>255</td><td>否</td><td>2</td><td>任务状态：0=全部，1=未开始，2=进行中，3=已完成</td></tr><tr><td>pageNum</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>当前页</td></tr><tr><td>pageSize</td><td>Number</td><td>10</td><td>否</td><td>20</td><td>页行数</td></tr><tr><td>startTime</td><td>String</td><td>20</td><td>否</td><td>2024-01-01 00:00:00</td><td>开始时间</td></tr><tr><td>endTime</td><td>String</td><td>20</td><td>否</td><td>2024-12-31 23:59:59</td><td>结束时间</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;taskKey&quot;: &quot;00000000000000000000000000000465&quot;,
  &quot;doMans&quot;: &quot;张三&quot;,
  &quot;doStatus&quot;: &quot;2&quot;,
  &quot;pageNum&quot;: 1,
  &quot;pageSize&quot;: 20,
  &quot;startTime&quot;: &quot;2024-01-01 00:00:00&quot;,
  &quot;endTime&quot;: &quot;2024-12-31 23:59:59&quot;
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>data</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>执行人详情列表（Page&lt;TaskLogView&gt;）</td></tr><tr><td><span></span>userId</td><td>String</td><td>50</td><td>否</td><td>user_001</td><td>[S] 执行人用户ID（crm_t_portaluser.user_id）</td></tr><tr><td><span></span>partnerId</td><td>String</td><td>50</td><td>否</td><td>partner_001</td><td>[S] 第三方用户ID（crm_t_portaluser.partner_id）</td></tr><tr><td><span></span>userName</td><td>String</td><td>50</td><td>否</td><td>张三</td><td>[S] 执行人姓名（crm_t_portaluser.User_RealName）</td></tr><tr><td><span></span>phone</td><td>String</td><td>20</td><td>否</td><td>138****8000</td><td>[S] 用户手机号（CryptString 加密类型）</td></tr><tr><td><span></span>deptId</td><td>String</td><td>50</td><td>否</td><td>dept_001</td><td>[S] 部门ID（crm_t_portaluser.department_id）</td></tr><tr><td><span></span>dept</td><td>String</td><td>100</td><td>否</td><td>销售部</td><td>[A] 部门名称（Service 层 getFallDeptName 填充）</td></tr><tr><td><span></span>rank</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>[S] 部门层级（crm_t_department.rank）</td></tr><tr><td><span></span>num</td><td>String</td><td>10</td><td>否</td><td>10</td><td>[S] 执行量（crm_t_wx_task_log.num 求和），任务类型2/12/15/16/17/25-28会覆盖</td></tr><tr><td><span></span>doStatus</td><td>String</td><td>2</td><td>否</td><td>2</td><td>[S] 个人任务执行状态：1=未执行，2=执行中，3=已执行（空值默认1）</td></tr><tr><td><span></span>createTime</td><td>String</td><td>20</td><td>否</td><td>2024-01-15 10:00</td><td>[S] 最近执行时间（crm_t_wx_task_log.create_time），空值默认&quot;-&quot;</td></tr><tr><td><span></span>userWxAlias</td><td>String</td><td>50</td><td>否</td><td>wxid_abc</td><td>[A] 执行人微信号（crm_t_wx_task_friend_send_record）</td></tr><tr><td><span></span>userWxPhone</td><td>String</td><td>20</td><td>否</td><td>138****8000</td><td>[A] 执行人微信手机号（crm_t_wx_task_friend_send_record）</td></tr><tr><td><span></span>rewardMoney</td><td>Number</td><td>10</td><td>否</td><td>500</td><td>[A] 任务奖励金额，单位：分（crm_t_task_reward_log），未发放则为 null</td></tr><tr><td><span></span>isAgency</td><td>String</td><td>2</td><td>否</td><td>2</td><td>[A] 是否是趣销销代理：1=是，2=否（默认2）</td></tr><tr><td><span></span>remark</td><td>String</td><td>500</td><td>否</td><td>备注1\\</td><td>&amp;\\|备注2 | [C] 任务备注（群发消息 type=2 时填充，多个用 \\|&amp;\\| 分隔）</td></tr><tr><td><span></span>notExecutedNum</td><td>Number</td><td>10</td><td>否</td><td>5</td><td>[C] 未执行数量（自动化群发 type=12 时填充）</td></tr><tr><td><span></span>sendNum</td><td>Number</td><td>10</td><td>否</td><td>10</td><td>[C] 已发送数量（自动化群发 type=12 时填充）</td></tr><tr><td><span></span>notExistNum</td><td>Number</td><td>10</td><td>否</td><td>2</td><td>[C] 不存在数量（自动化群发 type=12 时填充）</td></tr><tr><td><span></span>interactRecord</td><td>Object</td><td>-</td><td>否</td><td>{...}</td><td>[C] 最近一条互动记录（互动任务 type=22/23/24/32/33/34 时填充）</td></tr><tr><td><span></span>userInfo</td><td>Object</td><td>-</td><td>否</td><td>{...}</td><td>[C] 用户执行详情（视频发布 type=15 时填充，含 url/remark/topic）</td></tr><tr><td><span></span>url</td><td>String</td><td>500</td><td>否</td><td>https://example.invalid/resource...</td><td>[C] 视频链接（视频发布 type=15 时填充，阿里云签名URL）</td></tr><tr><td><span></span>farmExecuteStat</td><td>Object</td><td>-</td><td>否</td><td>{...}</td><td>[C] 养号任务统计（养号 type=30 时填充）</td></tr><tr><td><span></span>pageCount</td><td>Number</td><td>10</td><td>否</td><td>10</td><td>总页数</td></tr><tr><td><span></span>total</td><td>Number</td><td>10</td><td>否</td><td>100</td><td>总记录数</td></tr><tr><td><span></span>pageNum</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>当前页码</td></tr><tr><td><span></span>pageSize</td><td>Number</td><td>10</td><td>否</td><td>20</td><td>每页条数</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;操作成功&quot;,
  &quot;body&quot;: {
    &quot;data&quot;: [
      {
        &quot;userId&quot;: &quot;user_001&quot;,
        &quot;partnerId&quot;: &quot;partner_001&quot;,
        &quot;userName&quot;: &quot;张三&quot;,
        &quot;phone&quot;: &quot;138****8000&quot;,
        &quot;deptId&quot;: &quot;dept_001&quot;,
        &quot;dept&quot;: &quot;销售部&quot;,
        &quot;rank&quot;: 1,
        &quot;num&quot;: &quot;10&quot;,
        &quot;doStatus&quot;: &quot;2&quot;,
        &quot;createTime&quot;: &quot;2024-01-15 10:00&quot;,
        &quot;userWxAlias&quot;: &quot;wxid_abc&quot;,
        &quot;userWxPhone&quot;: &quot;138****8000&quot;,
        &quot;rewardMoney&quot;: 500,
        &quot;isAgency&quot;: &quot;2&quot;,
        &quot;remark&quot;: &quot;备注1\\\\&quot;,
        &quot;notExecutedNum&quot;: 5,
        &quot;sendNum&quot;: 10,
        &quot;notExistNum&quot;: 2,
        &quot;interactRecord&quot;: {},
        &quot;userInfo&quot;: {},
        &quot;url&quot;: &quot;https://example.invalid/resource...&quot;,
        &quot;farmExecuteStat&quot;: {}
      }
    ],
    &quot;pageCount&quot;: 10,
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
PLAIN=&#39;{&quot;taskKey&quot;:&quot;00000000000000000000000000000465&quot;,&quot;doMans&quot;:&quot;张三&quot;,&quot;doStatus&quot;:&quot;2&quot;,&quot;pageNum&quot;:1,&quot;pageSize&quot;:20,&quot;startTime&quot;:&quot;2024-01-01 00:00:00&quot;,&quot;endTime&quot;:&quot;2024-12-31 23:59:59&quot;}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/wxTask/getTaskDetailListDoMans&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const g=n(p,[["render",q]]);export{S as __pageData,g as default};
