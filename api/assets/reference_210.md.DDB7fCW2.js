import{_ as a,C as e,o,c as s,j as d,a as r,E as p,a5 as u}from"./chunks/framework.BCVhNqiI.js";const b=JSON.parse('{"title":"批量拉取客户列表","description":"企业微信管理","frontmatter":{"title":"批量拉取客户列表","description":"企业微信管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/corpWechat/fetchCustomerList","contentType":"application/json","request":"{\\n  \\"updateTimeStart\\": \\"2024-01-01 00:00:00\\",\\n  \\"batchSize\\": 100,\\n  \\"cursor\\": \\"\\",\\n  \\"corpId\\": \\"1112\\"\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"操作成功\\",\\n  \\"body\\": {\\n    \\"dataList\\": [\\n      {\\n        \\"corpId\\": \\"1112\\",\\n        \\"wechatId\\": \\"1119\\",\\n        \\"headUrl\\": \\"\\",\\n        \\"customerId\\": \\"1120\\",\\n        \\"customerName\\": \\"示例人员\\",\\n        \\"avatar\\": \\"https://example.invalid/resource...\\",\\n        \\"sex\\": 0,\\n        \\"position\\": \\"\\",\\n        \\"remark\\": \\"\\",\\n        \\"description\\": \\"\\",\\n        \\"sourceType\\": 3,\\n        \\"isCustomer\\": 2,\\n        \\"main\\": 0,\\n        \\"isDel\\": 1,\\n        \\"addTimeStr\\": \\"\\",\\n        \\"lastChatTimeStr\\": \\"\\",\\n        \\"corpDepartmentId\\": \\"\\",\\n        \\"corpDepartmentName\\": \\"\\",\\n        \\"corpName\\": \\"南京销云天下信息技术有限公司\\",\\n        \\"userName\\": \\"demo-record-1121\\",\\n        \\"userId\\": \\"\\",\\n        \\"salePhone\\": \\"13800000000\\",\\n        \\"wechatName\\": \\"\\",\\n        \\"wechatAlias\\": \\"\\",\\n        \\"friendSource\\": 0,\\n        \\"friendSourceName\\": \\"未知\\",\\n        \\"remarkMobiles\\": \\"\\",\\n        \\"updateTime\\": \\"2023-06-06 16:18:08\\",\\n        \\"labelInfoList\\": [\\n          {\\n            \\"labelId\\": \\"tag_001\\",\\n            \\"labelPid\\": \\"0\\",\\n            \\"labelName\\": \\"VIP客户\\",\\n            \\"labelType\\": 1,\\n            \\"labelTypeName\\": \\"公司标签\\"\\n          }\\n        ]\\n      }\\n    ],\\n    \\"nextCursor\\": \\"\\",\\n    \\"hasMore\\": true,\\n    \\"currentSize\\": 1,\\n    \\"totalCount\\": 453\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/210.md","filePath":"reference/210.md"}'),i={name:"reference/210.md"};function q(c,t,l,h,m,v){const n=e("ApiSandbox");return o(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[r("批量拉取客户列表"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 企业微信管理"),d("span",null,"采集日期 2026-11-26")],-1)),p(n),t[2]||(t[2]=u(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/corpWechat/fetchCustomerList</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>10次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>接口描述：基于游标批量拉取客户列表数据</p><p>请求格式：JSON格式提交，请求体为纯JSON字符串</p><p>使用规则：</p><p>1. 首次查询：填写基础筛选条件，cursor传空；</p><p>2. 后续查询：将上一轮返回的nextCursor赋值给cursor，同时使用返回的updateTime更新筛选条件中的updateTimeStart；</p><p>注意事项：</p><p>1、游标有效期默认5分钟，游标过期后系统会忽略cursor，仅依靠其余筛选条件查询数据；</p><p>2、数据排序规则：updateTime升序、_id升序，保障游标分页稳定；</p><p>3、建议单批次拉取100~1000条，batchSize上限1000；</p><p>4、游标由ES排序字段生成，不允许手动拼接、构造cursor值；</p><p>5、对比传统分页，游标分页深度查询性能更好，不受max_result_window参数限制。</p><p>⚠️注意控制调用频率，以免触发平台安全机制，导致接口封禁，影响业务正常使用。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>updateTimeStart</td><td>String</td><td>20</td><td><span>是</span></td><td>2024-01-01 00:00:00</td><td>数据拉取开始时间，格式: yyyy-MM-dd HH:mm:ss</td></tr><tr><td>batchSize</td><td>Number</td><td>10</td><td><span>是</span></td><td>100</td><td>每批数量，范围 1-1000</td></tr><tr><td>cursor</td><td>String</td><td>200</td><td>否</td><td>-</td><td>游标值（首次为空，后续传上次返回的nextCursor）</td></tr><tr><td>corpId</td><td>String</td><td>64</td><td>否</td><td>1112</td><td>企微公司ID（选填筛选）</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;updateTimeStart&quot;: &quot;2024-01-01 00:00:00&quot;,
  &quot;batchSize&quot;: 100,
  &quot;cursor&quot;: &quot;&quot;,
  &quot;corpId&quot;: &quot;1112&quot;
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>dataList</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>[...]</td><td>客户列表集合数据，本批次拉取的客户信息数组</td></tr><tr><td><span></span>corpId</td><td>String</td><td>64</td><td><span>是</span></td><td>1112</td><td>员工企微公司ID</td></tr><tr><td><span></span>wechatId</td><td>String</td><td>200</td><td><span>是</span></td><td>1119</td><td>员工企微用户ID</td></tr><tr><td><span></span>headUrl</td><td>String</td><td>500</td><td>否</td><td>-</td><td>员工企微用户头像</td></tr><tr><td><span></span>customerId</td><td>String</td><td>64</td><td><span>是</span></td><td>1120</td><td>企微客户ID</td></tr><tr><td><span></span>customerName</td><td>String</td><td>100</td><td>否</td><td>示例人员</td><td>企微客户名称</td></tr><tr><td><span></span>avatar</td><td>String</td><td>500</td><td>否</td><td>https://example.invalid/resource...</td><td>企微客户头像</td></tr><tr><td><span></span>sex</td><td>Number</td><td>3</td><td>否</td><td>0</td><td>企微客户性别：0-未知、1-男性、2-女性</td></tr><tr><td><span></span>position</td><td>String</td><td>100</td><td>否</td><td>-</td><td>企微客户职位</td></tr><tr><td><span></span>remark</td><td>String</td><td>200</td><td>否</td><td>-</td><td>企微客户备注</td></tr><tr><td><span></span>description</td><td>String</td><td>500</td><td>否</td><td>-</td><td>企微客户描述</td></tr><tr><td><span></span>sourceType</td><td>Number</td><td>3</td><td>否</td><td>3</td><td>来源类型：3-自研</td></tr><tr><td><span></span>isCustomer</td><td>Number</td><td>3</td><td>否</td><td>2</td><td>是否是客户：1-是、2-仅为外部联系人</td></tr><tr><td><span></span>main</td><td>Number</td><td>3</td><td>否</td><td>-</td><td>主副微信：1-主、0-副</td></tr><tr><td><span></span>isDel</td><td>Number</td><td>3</td><td><span>是</span></td><td>1</td><td>删除状态：1-未删除、2-已删除</td></tr><tr><td><span></span>addTimeStr</td><td>String</td><td>20</td><td>否</td><td>-</td><td>客户添加时间</td></tr><tr><td><span></span>lastChatTimeStr</td><td>String</td><td>20</td><td>否</td><td>-</td><td>最后聊天时间</td></tr><tr><td><span></span>corpDepartmentId</td><td>String</td><td>64</td><td>否</td><td>-</td><td>企微部门ID</td></tr><tr><td><span></span>corpDepartmentName</td><td>String</td><td>200</td><td>否</td><td>-</td><td>企微部门名称</td></tr><tr><td><span></span>corpName</td><td>String</td><td>200</td><td>否</td><td>南京销云天下信息技术有限公司</td><td>所属企业微信企业名称</td></tr><tr><td><span></span>userName</td><td>String</td><td>50</td><td>否</td><td>demo-record-1121</td><td>员工后台账号名称</td></tr><tr><td><span></span>userId</td><td>String</td><td>64</td><td>否</td><td>-</td><td>用户ID</td></tr><tr><td><span></span>salePhone</td><td>String</td><td>20</td><td>否</td><td>13800000000</td><td>员工后台手机号</td></tr><tr><td><span></span>wechatName</td><td>String</td><td>100</td><td>否</td><td>-</td><td>员工企微用户名称</td></tr><tr><td><span></span>wechatAlias</td><td>String</td><td>32</td><td>否</td><td>-</td><td>员工企微用户Alias</td></tr><tr><td><span></span>friendSource</td><td>Number</td><td>10</td><td>否</td><td>0</td><td>企微客户来源code</td></tr><tr><td><span></span>friendSourceName</td><td>String</td><td>50</td><td>否</td><td>未知</td><td>企微客户来源名称</td></tr><tr><td><span></span>remarkMobile</td><td>String</td><td>150</td><td>否</td><td>-</td><td>客户备注手机号</td></tr><tr><td><span></span>updateTime</td><td>String</td><td>20</td><td><span>是</span></td><td>2023-06-06 16:18:08</td><td>客户信息更新时间，后续查询需将该值作为updateTimeStart</td></tr><tr><td><span></span>labelInfoList</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>客户标签集合</td></tr><tr><td><span></span>labelId</td><td>String</td><td>64</td><td><span>是</span></td><td>tag_001</td><td>标签ID</td></tr><tr><td><span></span>labelPid</td><td>String</td><td>64</td><td><span>是</span></td><td>0</td><td>标签父ID</td></tr><tr><td><span></span>labelName</td><td>String</td><td>100</td><td><span>是</span></td><td>VIP客户</td><td>标签名称</td></tr><tr><td><span></span>labelType</td><td>Number</td><td>3</td><td><span>是</span></td><td>1</td><td>标签类型：1-公司标签、2-个人标签</td></tr><tr><td><span></span>labelTypeName</td><td>String</td><td>50</td><td><span>是</span></td><td>公司标签</td><td>标签类型名称</td></tr><tr><td><span></span>nextCursor</td><td>String</td><td>500</td><td>否</td><td>-</td><td>下一个游标值，用于下次查询，为null表示无更多数据</td></tr><tr><td><span></span>hasMore</td><td>Boolean</td><td>-</td><td><span>是</span></td><td>true</td><td>是否还有更多数据</td></tr><tr><td><span></span>currentSize</td><td>Number</td><td>10</td><td><span>是</span></td><td>1</td><td>本批次返回的数据量</td></tr><tr><td><span></span>totalCount</td><td>Number</td><td>20</td><td><span>是</span></td><td>453</td><td>符合查询条件的总数据量</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;操作成功&quot;,
  &quot;body&quot;: {
    &quot;dataList&quot;: [
      {
        &quot;corpId&quot;: &quot;1112&quot;,
        &quot;wechatId&quot;: &quot;1119&quot;,
        &quot;headUrl&quot;: &quot;&quot;,
        &quot;customerId&quot;: &quot;1120&quot;,
        &quot;customerName&quot;: &quot;示例人员&quot;,
        &quot;avatar&quot;: &quot;https://example.invalid/resource...&quot;,
        &quot;sex&quot;: 0,
        &quot;position&quot;: &quot;&quot;,
        &quot;remark&quot;: &quot;&quot;,
        &quot;description&quot;: &quot;&quot;,
        &quot;sourceType&quot;: 3,
        &quot;isCustomer&quot;: 2,
        &quot;main&quot;: 0,
        &quot;isDel&quot;: 1,
        &quot;addTimeStr&quot;: &quot;&quot;,
        &quot;lastChatTimeStr&quot;: &quot;&quot;,
        &quot;corpDepartmentId&quot;: &quot;&quot;,
        &quot;corpDepartmentName&quot;: &quot;&quot;,
        &quot;corpName&quot;: &quot;南京销云天下信息技术有限公司&quot;,
        &quot;userName&quot;: &quot;demo-record-1121&quot;,
        &quot;userId&quot;: &quot;&quot;,
        &quot;salePhone&quot;: &quot;13800000000&quot;,
        &quot;wechatName&quot;: &quot;&quot;,
        &quot;wechatAlias&quot;: &quot;&quot;,
        &quot;friendSource&quot;: 0,
        &quot;friendSourceName&quot;: &quot;未知&quot;,
        &quot;remarkMobiles&quot;: &quot;&quot;,
        &quot;updateTime&quot;: &quot;2023-06-06 16:18:08&quot;,
        &quot;labelInfoList&quot;: [
          {
            &quot;labelId&quot;: &quot;tag_001&quot;,
            &quot;labelPid&quot;: &quot;0&quot;,
            &quot;labelName&quot;: &quot;VIP客户&quot;,
            &quot;labelType&quot;: 1,
            &quot;labelTypeName&quot;: &quot;公司标签&quot;
          }
        ]
      }
    ],
    &quot;nextCursor&quot;: &quot;&quot;,
    &quot;hasMore&quot;: true,
    &quot;currentSize&quot;: 1,
    &quot;totalCount&quot;: 453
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
PLAIN=&#39;{&quot;updateTimeStart&quot;:&quot;2024-01-01 00:00:00&quot;,&quot;batchSize&quot;:100,&quot;cursor&quot;:&quot;&quot;,&quot;corpId&quot;:&quot;1112&quot;}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/corpWechat/fetchCustomerList&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const I=a(i,[["render",q]]);export{b as __pageData,I as default};
