import{_ as a,C as o,o as s,c as e,j as d,a as p,E as r,a5 as u}from"./chunks/framework.BCVhNqiI.js";const g=JSON.parse('{"title":"查询企业微信内部联系人","description":"企业微信管理","frontmatter":{"title":"查询企业微信内部联系人","description":"企业微信管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/corpWechat/getCorpUsersV2","contentType":"application/json","request":"{\\n  \\"corpId\\": \\"1112\\",\\n  \\"pageSize\\": 100,\\n  \\"nextId\\": 0,\\n  \\"startTime\\": 123123123,\\n  \\"endTime\\": 123123123\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"操作成功\\",\\n  \\"body\\": {\\n    \\"overviews\\": [\\n      {\\n        \\"id\\": \\"1113\\",\\n        \\"corpId\\": \\"1114\\",\\n        \\"corpName\\": \\"企微主体\\",\\n        \\"userId\\": \\"1116\\",\\n        \\"corpWechatUserId\\": \\"1116\\",\\n        \\"name\\": \\"示例人员\\",\\n        \\"departmentIds\\": \\"1688855426510000\\",\\n        \\"departmentName\\": \\"安卓组\\",\\n        \\"orders\\": \\"\\",\\n        \\"position\\": \\"\\",\\n        \\"mobile\\": \\"\\",\\n        \\"gender\\": \\"1\\",\\n        \\"msgaudit\\": 1,\\n        \\"email\\": \\"\\",\\n        \\"avatar\\": \\"https://example.invalid/resource...\\",\\n        \\"telephone\\": \\"\\",\\n        \\"alias\\": \\"余彬\\",\\n        \\"address\\": \\"\\",\\n        \\"userCount\\": 421,\\n        \\"customerCount\\": 31,\\n        \\"newlyIncreasedCustomerCount\\": 0,\\n        \\"newlyDecreasedCustomerCount\\": 0,\\n        \\"chatRoomCount\\": 3,\\n        \\"newlyIncreasedChatRoomCount\\": 0,\\n        \\"sensitiveWordCount\\": 0,\\n        \\"sourceTypeNew\\": 3,\\n        \\"todayOnline\\": 0,\\n        \\"totalOnline\\": 0,\\n        \\"averageOnline\\": 0,\\n        \\"inSendMsgCount\\": \\"\\",\\n        \\"inRecMsgCount\\": \\"\\",\\n        \\"outSendMsgCount\\": \\"\\",\\n        \\"outRecMsgCount\\": \\"\\",\\n        \\"nextId\\": \\"4317440\\",\\n        \\"ykPhone\\": \\"13800000000\\",\\n        \\"ykUserName\\": \\"研发测试\\",\\n        \\"ykUserId\\": \\"1EEED5CBC6C34BD4A545A65000000\\",\\n        \\"uploadStatus\\": 0,\\n        \\"lastUpdate\\": \\"2024-12-24 08:36:38\\",\\n        \\"uploadTime\\": \\"2025-08-28 09:45:15\\",\\n        \\"userStatus\\": 1\\n      }\\n    ],\\n    \\"pageNum\\": 1,\\n    \\"pageSize\\": 10,\\n    \\"totalCount\\": 0,\\n    \\"pageCount\\": 0\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/207.md","filePath":"reference/207.md"}'),i={name:"reference/207.md"};function q(c,t,l,h,v,m){const n=o("ApiSandbox");return s(),e("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[p("查询企业微信内部联系人"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 企业微信管理"),d("span",null,"采集日期 2026-11-26")],-1)),r(n),t[2]||(t[2]=u(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/corpWechat/getCorpUsersV2</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>10次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>接口描述：企业微信内部联系人列表分页查询接口，采用游标分页方式，使用nextId作为游标实现高效拉取数据；数据按照数据库主键ID升序排序。</p><p>请求格式：JSON格式提交，请求体为纯JSON字符串</p><p>使用流程：</p><p>1. 首次调用nextId设为null；</p><p>2. 记录返回列表最后一条数据的nextId，作为下一次请求入参；</p><p>3. 循环持续拉取，直至接口返回空数据，代表全部数据获取完成。</p><p>注意事项：</p><p>1、游标分页不支持跳页查询，必须顺序拉取；</p><p>2、pageSize建议设置10~100，最大上限2000；</p><p>3、若使用时间范围筛选，起止时间跨度不能超过30天。</p><p>⚠️注意控制调用频率，以免触发平台安全机制，导致接口封禁，影响业务正常使用。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>corpId</td><td>String</td><td>64</td><td>否</td><td>1112</td><td>企微公司编码</td></tr><tr><td>pageSize</td><td>Number</td><td>10</td><td>否</td><td>100</td><td>每页条数，默认10，最大2000</td></tr><tr><td>nextId</td><td>Number</td><td>20</td><td>否</td><td>-</td><td>增量查询游标ID（首次为空，后续传上次返回的最后一条nextId）</td></tr><tr><td>startTime</td><td>Number</td><td>20</td><td>否</td><td>123123123</td><td>数据统计开始时间(格式：时间戳，单位毫秒);时间范围不能超过30天</td></tr><tr><td>endTime</td><td>Number</td><td>20</td><td>否</td><td>123123123</td><td>数据统计结束时间(格式：时间戳，单位：毫秒);时间范围不能超过30天</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;corpId&quot;: &quot;1112&quot;,
  &quot;pageSize&quot;: 100,
  &quot;nextId&quot;: 0,
  &quot;startTime&quot;: 123123123,
  &quot;endTime&quot;: 123123123
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>overviews</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>[...]</td><td>企业微信内部联系人列表数据</td></tr><tr><td><span></span>id</td><td>String</td><td>100</td><td><span>是</span></td><td>1113</td><td>主键</td></tr><tr><td><span></span>corpId</td><td>String</td><td>64</td><td><span>是</span></td><td>1114</td><td>企微公司编码</td></tr><tr><td><span></span>corpName</td><td>String</td><td>200</td><td><span>是</span></td><td>企微主体</td><td>企微公司名称</td></tr><tr><td><span></span>userId</td><td>String</td><td>64</td><td><span>是</span></td><td>0000000000000000000000000045b</td><td>用户ID(来源新建用户接口入参userId)</td></tr><tr><td><span></span>corpWechatUserId</td><td>String</td><td>64</td><td><span>是</span></td><td>1116</td><td>企微账号Id</td></tr><tr><td><span></span>name</td><td>String</td><td>50</td><td><span>是</span></td><td>示例人员</td><td>企微账号名</td></tr><tr><td><span></span>departmentIds</td><td>String</td><td>500</td><td><span>是</span></td><td>1688855426510000</td><td>企微部门ID（逗号分隔）</td></tr><tr><td><span></span>departmentName</td><td>String</td><td>500</td><td><span>是</span></td><td>安卓组</td><td>企微部门名称</td></tr><tr><td><span></span>orders</td><td>String</td><td>100</td><td><span>是</span></td><td>-</td><td>排序值</td></tr><tr><td><span></span>position</td><td>String</td><td>100</td><td><span>是</span></td><td>-</td><td>职务</td></tr><tr><td><span></span>mobile</td><td>String</td><td>20</td><td><span>是</span></td><td>-</td><td>手机号码</td></tr><tr><td><span></span>gender</td><td>String</td><td>3</td><td><span>是</span></td><td>1</td><td>性别：0未定义、1男、2女</td></tr><tr><td><span></span>msgaudit</td><td>String</td><td>3</td><td><span>是</span></td><td>1</td><td>是否开启会话存档：0全部、1未开、2开启</td></tr><tr><td><span></span>email</td><td>String</td><td>100</td><td><span>是</span></td><td>-</td><td>邮箱</td></tr><tr><td><span></span>avatar</td><td>String</td><td>500</td><td><span>是</span></td><td>https://example.invalid/resource...</td><td>头像</td></tr><tr><td><span></span>telephone</td><td>String</td><td>20</td><td><span>是</span></td><td>-</td><td>座机</td></tr><tr><td><span></span>alias</td><td>String</td><td>32</td><td><span>是</span></td><td>余彬</td><td>企微账号别名</td></tr><tr><td><span></span>address</td><td>String</td><td>200</td><td>否</td><td>-</td><td>地址</td></tr><tr><td><span></span>userCount</td><td>String</td><td>10</td><td><span>是</span></td><td>421</td><td>内部联系人数</td></tr><tr><td><span></span>customerCount</td><td>String</td><td>10</td><td><span>是</span></td><td>31</td><td>外部联系人数</td></tr><tr><td><span></span>newlyIncreasedCustomerCount</td><td>Number</td><td>10</td><td><span>是</span></td><td>0</td><td>新增客户人数（默认为昨日新增）</td></tr><tr><td><span></span>newlyDecreasedCustomerCount</td><td>Number</td><td>10</td><td><span>是</span></td><td>0</td><td>流失客户人数（默认为昨日流失）</td></tr><tr><td><span></span>chatRoomCount</td><td>String</td><td>10</td><td><span>是</span></td><td>3</td><td>群聊数</td></tr><tr><td><span></span>newlyIncreasedChatRoomCount</td><td>Number</td><td>10</td><td><span>是</span></td><td>0</td><td>新增群聊数（默认为昨日新增）</td></tr><tr><td><span></span>sensitiveWordCount</td><td>Number</td><td>10</td><td><span>是</span></td><td>0</td><td>敏感词触发统计</td></tr><tr><td><span></span>sourceTypeNew</td><td>Number</td><td>3</td><td><span>是</span></td><td>3</td><td>来源：1企微官方、2微小助、3企业微信自研</td></tr><tr><td><span></span>todayOnline</td><td>String</td><td>10</td><td><span>是</span></td><td>0</td><td>今日在线时长（秒）</td></tr><tr><td><span></span>totalOnline</td><td>String</td><td>10</td><td><span>是</span></td><td>0</td><td>总在线时长（秒）</td></tr><tr><td><span></span>averageOnline</td><td>String</td><td>10</td><td><span>是</span></td><td>0</td><td>平均在线时长（秒）</td></tr><tr><td><span></span>inSendMsgCount</td><td>String</td><td>100</td><td>否</td><td>-</td><td>内部联系人发送消息数</td></tr><tr><td><span></span>inRecMsgCount</td><td>String</td><td>100</td><td>否</td><td>-</td><td>内部联系人接收消息数</td></tr><tr><td><span></span>outSendMsgCount</td><td>String</td><td>100</td><td>否</td><td>-</td><td>外部联系人发送消息数</td></tr><tr><td><span></span>outRecMsgCount</td><td>String</td><td>100</td><td>否</td><td>-</td><td>外部联系人接收消息数</td></tr><tr><td><span></span>nextId</td><td>Number</td><td>100</td><td><span>是</span></td><td>4317440</td><td>nextId为下次查询的起始点（游标分页）</td></tr><tr><td><span></span>ykPhone</td><td>String</td><td>20</td><td><span>是</span></td><td>13800000000</td><td>后台账号手机号</td></tr><tr><td><span></span>ykUserName</td><td>String</td><td>50</td><td><span>是</span></td><td>研发测试</td><td>后台账号名称</td></tr><tr><td><span></span>uploadStatus</td><td>Number</td><td>3</td><td><span>是</span></td><td>0</td><td>登录状态：0未登录、1登录</td></tr><tr><td><span></span>lastUpdate</td><td>String</td><td>20</td><td><span>是</span></td><td>2024-12-24 08:36:38</td><td>最新消息时间</td></tr><tr><td><span></span>uploadTime</td><td>String</td><td>20</td><td><span>是</span></td><td>2025-08-28 09:45:15</td><td>数据更新时间</td></tr><tr><td><span></span>userStatus</td><td>Number</td><td>3</td><td><span>是</span></td><td>1</td><td>后台账号在职状态：1在职、2离职</td></tr><tr><td><span></span>pageNum</td><td>Number</td><td>10</td><td><span>是</span></td><td>1</td><td>当前页码</td></tr><tr><td><span></span>pageSize</td><td>Number</td><td>10</td><td><span>是</span></td><td>10</td><td>每页条数</td></tr><tr><td><span></span>totalCount</td><td>Number</td><td>10</td><td><span>是</span></td><td>0</td><td>总记录数</td></tr><tr><td><span></span>pageCount</td><td>Number</td><td>10</td><td><span>是</span></td><td>0</td><td>总页数</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;操作成功&quot;,
  &quot;body&quot;: {
    &quot;overviews&quot;: [
      {
        &quot;id&quot;: &quot;1113&quot;,
        &quot;corpId&quot;: &quot;1114&quot;,
        &quot;corpName&quot;: &quot;企微主体&quot;,
        &quot;userId&quot;: &quot;1116&quot;,
        &quot;corpWechatUserId&quot;: &quot;1116&quot;,
        &quot;name&quot;: &quot;示例人员&quot;,
        &quot;departmentIds&quot;: &quot;1688855426510000&quot;,
        &quot;departmentName&quot;: &quot;安卓组&quot;,
        &quot;orders&quot;: &quot;&quot;,
        &quot;position&quot;: &quot;&quot;,
        &quot;mobile&quot;: &quot;&quot;,
        &quot;gender&quot;: &quot;1&quot;,
        &quot;msgaudit&quot;: 1,
        &quot;email&quot;: &quot;&quot;,
        &quot;avatar&quot;: &quot;https://example.invalid/resource...&quot;,
        &quot;telephone&quot;: &quot;&quot;,
        &quot;alias&quot;: &quot;余彬&quot;,
        &quot;address&quot;: &quot;&quot;,
        &quot;userCount&quot;: 421,
        &quot;customerCount&quot;: 31,
        &quot;newlyIncreasedCustomerCount&quot;: 0,
        &quot;newlyDecreasedCustomerCount&quot;: 0,
        &quot;chatRoomCount&quot;: 3,
        &quot;newlyIncreasedChatRoomCount&quot;: 0,
        &quot;sensitiveWordCount&quot;: 0,
        &quot;sourceTypeNew&quot;: 3,
        &quot;todayOnline&quot;: 0,
        &quot;totalOnline&quot;: 0,
        &quot;averageOnline&quot;: 0,
        &quot;inSendMsgCount&quot;: &quot;&quot;,
        &quot;inRecMsgCount&quot;: &quot;&quot;,
        &quot;outSendMsgCount&quot;: &quot;&quot;,
        &quot;outRecMsgCount&quot;: &quot;&quot;,
        &quot;nextId&quot;: &quot;4317440&quot;,
        &quot;ykPhone&quot;: &quot;13800000000&quot;,
        &quot;ykUserName&quot;: &quot;研发测试&quot;,
        &quot;ykUserId&quot;: &quot;1EEED5CBC6C34BD4A545A65000000&quot;,
        &quot;uploadStatus&quot;: 0,
        &quot;lastUpdate&quot;: &quot;2024-12-24 08:36:38&quot;,
        &quot;uploadTime&quot;: &quot;2025-08-28 09:45:15&quot;,
        &quot;userStatus&quot;: 1
      }
    ],
    &quot;pageNum&quot;: 1,
    &quot;pageSize&quot;: 10,
    &quot;totalCount&quot;: 0,
    &quot;pageCount&quot;: 0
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
PLAIN=&#39;{&quot;corpId&quot;:&quot;1112&quot;,&quot;pageSize&quot;:100,&quot;nextId&quot;:0,&quot;startTime&quot;:123123123,&quot;endTime&quot;:123123123}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/corpWechat/getCorpUsersV2&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const C=a(i,[["render",q]]);export{g as __pageData,C as default};
