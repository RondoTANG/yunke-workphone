import{_ as e,C as o,o as a,c as s,j as d,a as r,E as i,a5 as u}from"./chunks/framework.BCVhNqiI.js";const g=JSON.parse('{"title":"查询微信新增好友统计","description":"微信管理","frontmatter":{"title":"查询微信新增好友统计","description":"微信管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/wechat/listAddFriendWeChatUser","contentType":"application/json","request":"{\\n  \\"companyCode\\": \\"\\",\\n  \\"start\\": \\"2024-10-08 00:00:00\\",\\n  \\"end\\": \\"2024-10-10 23:59:59\\",\\n  \\"pageNum\\": 1,\\n  \\"pageSize\\": 20,\\n  \\"departmentId\\": \\"0000000000000000000000000000044c\\",\\n  \\"keyword\\": \\"张三\\",\\n  \\"userId\\": \\"demo-record-1047\\"\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"\\",\\n  \\"body\\": {\\n    \\"pageNum\\": 1,\\n    \\"pageSize\\": 20,\\n    \\"total\\": 30,\\n    \\"data\\": [\\n      {\\n        \\"wxId\\": \\"demo-record-1098\\",\\n        \\"alias\\": \\"zhangsan_wx\\",\\n        \\"nickName\\": \\"示例人员\\",\\n        \\"headImg\\": \\"https://example.invalid/resource...\\",\\n        \\"wxPhone\\": \\"13800000000\\",\\n        \\"userId\\": \\"demo-record-1047\\",\\n        \\"userName\\": \\"张三\\",\\n        \\"userPhone\\": \\"13800000000\\",\\n        \\"isDuo\\": 0,\\n        \\"isOpenDuo\\": 1,\\n        \\"uploadTime\\": \\"2024-10-08 12:00:00\\",\\n        \\"addFriendTime\\": \\"2024-10-09 15:30:00\\",\\n        \\"companyCode\\": \\"\\",\\n        \\"statsMap\\": {\\n          \\"addFriendNum\\": 1\\n        }\\n      }\\n    ]\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/190.md","filePath":"reference/190.md"}'),p={name:"reference/190.md"};function q(c,t,h,v,l,m){const n=o("ApiSandbox");return a(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[r("查询微信新增好友统计"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 微信管理"),d("span",null,"采集日期 2026-11-26")],-1)),i(n),t[2]||(t[2]=u(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/wechat/listAddFriendWeChatUser</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>10次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>查询微信新增好友统计</p><p>⚠️注意控制调用频率，以免触发平台安全机制，导致接口封禁，影响业务正常使用。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>companyCode</td><td>String</td><td>50</td><td><span>是</span></td><td>-</td><td>公司码</td></tr><tr><td>start</td><td>String</td><td>20</td><td><span>是</span></td><td>2024-10-08 00:00:00</td><td>开始时间，格式: yyyy-MM-dd HH:mm:ss</td></tr><tr><td>end</td><td>String</td><td>20</td><td><span>是</span></td><td>2024-10-10 23:59:59</td><td>结束时间，格式: yyyy-MM-dd HH:mm:ss</td></tr><tr><td>pageNum</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>页码，默认1</td></tr><tr><td>pageSize</td><td>Number</td><td>10</td><td>否</td><td>20</td><td>每页大小，默认20</td></tr><tr><td>departmentId</td><td>String</td><td>64</td><td>否</td><td>0000000000000000000000000000044c</td><td>部门ID</td></tr><tr><td>keyword</td><td>String</td><td>200</td><td>否</td><td>张三</td><td>关键词（模糊匹配用户姓名、手机号、微信昵称）</td></tr><tr><td>userId</td><td>String</td><td>64</td><td>否</td><td>demo-record-1047</td><td>用户ID</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;companyCode&quot;: &quot;&quot;,
  &quot;start&quot;: &quot;2024-10-08 00:00:00&quot;,
  &quot;end&quot;: &quot;2024-10-10 23:59:59&quot;,
  &quot;pageNum&quot;: 1,
  &quot;pageSize&quot;: 20,
  &quot;departmentId&quot;: &quot;0000000000000000000000000000044c&quot;,
  &quot;keyword&quot;: &quot;张三&quot;,
  &quot;userId&quot;: &quot;demo-record-1047&quot;
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>pageNum</td><td>Number</td><td>10</td><td><span>是</span></td><td>1</td><td>当前页码</td></tr><tr><td><span></span>pageSize</td><td>Number</td><td>10</td><td><span>是</span></td><td>20</td><td>每页大小</td></tr><tr><td><span></span>total</td><td>Number</td><td>10</td><td><span>是</span></td><td>30</td><td>总记录数</td></tr><tr><td><span></span>data</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>[...]</td><td>微信账号列表（WeChatUserDTO）</td></tr><tr><td><span></span>wxId</td><td>String</td><td>200</td><td><span>是</span></td><td>demo-record-1098</td><td>微信ID</td></tr><tr><td><span></span>alias</td><td>String</td><td>32</td><td>否</td><td>zhangsan_wx</td><td>微信号</td></tr><tr><td><span></span>nickName</td><td>String</td><td>100</td><td>否</td><td>示例人员</td><td>微信昵称</td></tr><tr><td><span></span>headImg</td><td>String</td><td>500</td><td>否</td><td>https://example.invalid/resource...</td><td>微信头像</td></tr><tr><td><span></span>wxPhone</td><td>String</td><td>150</td><td>否</td><td>13800000000</td><td>微信绑定手机号</td></tr><tr><td><span></span>userId</td><td>String</td><td>64</td><td><span>是</span></td><td>demo-record-1047</td><td>用户ID（V3：已替换为外部 partnerId）</td></tr><tr><td><span></span>userName</td><td>String</td><td>50</td><td>否</td><td>张三</td><td>用户姓名</td></tr><tr><td><span></span>userPhone</td><td>String</td><td>150</td><td>否</td><td>13800000000</td><td>用户手机号</td></tr><tr><td><span></span>isDuo</td><td>Number</td><td>3</td><td>否</td><td>0</td><td>是否副微信：1副微信 0主微信 null未开启双开</td></tr><tr><td><span></span>isOpenDuo</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>是否开启微信双开：1开启 0未开启</td></tr><tr><td><span></span>wxIsOnline</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>微信是否在线：1在线 0离线</td></tr><tr><td><span></span>uploadTime</td><td>String</td><td>20</td><td>否</td><td>2024-10-08 12:00:00</td><td>最近上传数据时间</td></tr><tr><td><span></span>addFriendTime</td><td>String</td><td>20</td><td>否</td><td>2024-10-09 15:30:00</td><td>最后添加好友时间</td></tr><tr><td><span></span>companyCode</td><td>String</td><td>50</td><td>否</td><td>-</td><td>公司码</td></tr><tr><td><span></span>statsMap</td><td>Object</td><td>-</td><td>否</td><td>-</td><td>统计信息对象</td></tr><tr><td><span></span>addFriendNum</td><td>Number</td><td>11</td><td>否</td><td>1</td><td>新增好友量</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;&quot;,
  &quot;body&quot;: {
    &quot;pageNum&quot;: 1,
    &quot;pageSize&quot;: 20,
    &quot;total&quot;: 30,
    &quot;data&quot;: [
      {
        &quot;wxId&quot;: &quot;demo-record-1098&quot;,
        &quot;alias&quot;: &quot;zhangsan_wx&quot;,
        &quot;nickName&quot;: &quot;示例人员&quot;,
        &quot;headImg&quot;: &quot;https://example.invalid/resource...&quot;,
        &quot;wxPhone&quot;: &quot;13800000000&quot;,
        &quot;userId&quot;: &quot;demo-record-1047&quot;,
        &quot;userName&quot;: &quot;张三&quot;,
        &quot;userPhone&quot;: &quot;13800000000&quot;,
        &quot;isDuo&quot;: 0,
        &quot;isOpenDuo&quot;: 1,
        &quot;uploadTime&quot;: &quot;2024-10-08 12:00:00&quot;,
        &quot;addFriendTime&quot;: &quot;2024-10-09 15:30:00&quot;,
        &quot;companyCode&quot;: &quot;&quot;,
        &quot;statsMap&quot;: {
          &quot;addFriendNum&quot;: 1
        }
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
PLAIN=&#39;{&quot;companyCode&quot;:&quot;&quot;,&quot;start&quot;:&quot;2024-10-08 00:00:00&quot;,&quot;end&quot;:&quot;2024-10-10 23:59:59&quot;,&quot;pageNum&quot;:1,&quot;pageSize&quot;:20,&quot;departmentId&quot;:&quot;0000000000000000000000000000044c&quot;,&quot;keyword&quot;:&quot;张三&quot;,&quot;userId&quot;:&quot;demo-record-1047&quot;}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/wechat/listAddFriendWeChatUser&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const y=e(p,[["render",q]]);export{g as __pageData,y as default};
