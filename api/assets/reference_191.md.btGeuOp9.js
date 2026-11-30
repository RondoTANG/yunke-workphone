import{_ as a,C as s,o as e,c as o,j as d,a as p,E as r,a5 as i}from"./chunks/framework.BCVhNqiI.js";const S=JSON.parse('{"title":"查询好友信息以及用户列表","description":"微信管理","frontmatter":{"title":"查询好友信息以及用户列表","description":"微信管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/wechat/getCustomerByWechatAlias","contentType":"application/json","request":"{\\n  \\"wxAliasList\\": [\\n    \\"zhangsan_wx\\",\\n    \\"lisi_wx\\"\\n  ]\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"查询成功\\",\\n  \\"body\\": [\\n    {\\n      \\"friendWxAlias\\": \\"zhangsan_wx\\",\\n      \\"friendWxId\\": \\"demo-record-1099\\",\\n      \\"friendNickName\\": \\"客户小王\\",\\n      \\"friendWxRemark\\": \\"重要客户\\",\\n      \\"type\\": 1,\\n      \\"fromType\\": \\"14\\",\\n      \\"headUrl\\": \\"https://example.invalid/resource...\\",\\n      \\"phone\\": \\"13800000000\\",\\n      \\"label\\": \\"客户,重要\\",\\n      \\"gender\\": 1,\\n      \\"region\\": \\"北京\\",\\n      \\"createTime\\": \\"2025-04-25 10:00:00\\",\\n      \\"saleList\\": [\\n        {\\n          \\"wxId\\": \\"demo-record-1098\\",\\n          \\"alias\\": \\"sale_wx\\",\\n          \\"nickName\\": \\"示例人员\\",\\n          \\"headImg\\": \\"https://example.invalid/resource...\\",\\n          \\"userId\\": \\"demo-record-1047\\",\\n          \\"userName\\": \\"张三\\",\\n          \\"userPhone\\": \\"13800000000\\",\\n          \\"addFriendTime\\": \\"2025-09-09 12:12:12\\"\\n        }\\n      ]\\n    }\\n  ]\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/191.md","filePath":"reference/191.md"}'),u={name:"reference/191.md"};function c(q,t,h,l,v,m){const n=s("ApiSandbox");return e(),o("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[p("查询好友信息以及用户列表"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 微信管理"),d("span",null,"采集日期 2026-11-26")],-1)),r(n),t[2]||(t[2]=i(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/wechat/getCustomerByWechatAlias</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>10次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>根据好友微信号查询好友信息以及用户列表接口</p><p>说明：传入好友微信号集合批量查询好友信息，单次传入微信号数量最多100个。</p><p>⚠️注意控制调用频率，以免触发平台安全机制，导致接口封禁，影响业务正常使用。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>wxAliasList</td><td>Array&lt;String&gt;</td><td>-</td><td><span>是</span></td><td>[&quot;zhangsan_wx&quot;,&quot;lisi_wx&quot;]</td><td>微信号/微信ID集合，最多100个</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;wxAliasList&quot;</span>: <span>[</span>
    <span>&quot;zhangsan_wx&quot;</span><span>,</span>
    <span>&quot;lisi_wx&quot;</span>
  <span>]</span>
<span>}</span></pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>friendWxAlias</td><td>String</td><td>32</td><td>否</td><td>zhangsan_wx</td><td>好友微信号</td></tr><tr><td><span></span>friendWxId</td><td>String</td><td>200</td><td>否</td><td>demo-record-1099</td><td>好友微信ID</td></tr><tr><td><span></span>friendNickName</td><td>String</td><td>100</td><td>否</td><td>客户小王</td><td>好友微信昵称</td></tr><tr><td><span></span>friendWxRemark</td><td>String</td><td>200</td><td>否</td><td>重要客户</td><td>好友备注</td></tr><tr><td><span></span>type</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>类型：1好友 2群</td></tr><tr><td><span></span>fromType</td><td>String</td><td>50</td><td>否</td><td>14</td><td>好友来源编码（14-通过群聊添加、15-通过搜索手机号添加 等）</td></tr><tr><td><span></span>headUrl</td><td>String</td><td>500</td><td>否</td><td>https://example.invalid/resource...</td><td>好友头像</td></tr><tr><td><span></span>phone</td><td>String</td><td>150</td><td>否</td><td>13800000000</td><td>好友手机号</td></tr><tr><td><span></span>label</td><td>String</td><td>500</td><td>否</td><td>客户,重要</td><td>微信好友标签（多个逗号分隔）</td></tr><tr><td><span></span>gender</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>性别：1男 2女</td></tr><tr><td><span></span>region</td><td>String</td><td>100</td><td>否</td><td>北京</td><td>微信好友地区</td></tr><tr><td><span></span>createTime</td><td>String</td><td>20</td><td>否</td><td>2025-04-25 10:00:00</td><td>数据入库时间</td></tr><tr><td><span></span>saleList</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>添加该客户的员工列表（WeChatUserDTO）</td></tr><tr><td><span></span>wxId</td><td>String</td><td>200</td><td>否</td><td>demo-record-1098</td><td>微信ID</td></tr><tr><td><span></span>alias</td><td>String</td><td>32</td><td>否</td><td>sale_wx</td><td>微信号</td></tr><tr><td><span></span>nickName</td><td>String</td><td>100</td><td>否</td><td>示例人员</td><td>微信昵称</td></tr><tr><td><span></span>phone</td><td>String</td><td>20</td><td>否</td><td>13800000000</td><td>用户手机号</td></tr><tr><td><span></span>headImg</td><td>String</td><td>500</td><td>否</td><td>https://example.invalid/resource...</td><td>微信头像</td></tr><tr><td><span></span>userId</td><td>String</td><td>64</td><td>否</td><td>demo-record-1047</td><td>用户ID(来源新建用户接口入参userId)</td></tr><tr><td><span></span>userName</td><td>String</td><td>50</td><td>否</td><td>张三</td><td>用户姓名</td></tr><tr><td><span></span>userPhone</td><td>String</td><td>150</td><td>否</td><td>13800000000</td><td>用户手机号</td></tr><tr><td><span></span>addFriendTime</td><td>String</td><td>19</td><td>否</td><td>2025-09-09 12:12:12</td><td>添加好友时间</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;查询成功&quot;,
  &quot;body&quot;: [
    {
      &quot;friendWxAlias&quot;: &quot;zhangsan_wx&quot;,
      &quot;friendWxId&quot;: &quot;demo-record-1099&quot;,
      &quot;friendNickName&quot;: &quot;客户小王&quot;,
      &quot;friendWxRemark&quot;: &quot;重要客户&quot;,
      &quot;type&quot;: 1,
      &quot;fromType&quot;: &quot;14&quot;,
      &quot;headUrl&quot;: &quot;https://example.invalid/resource...&quot;,
      &quot;phone&quot;: &quot;13800000000&quot;,
      &quot;label&quot;: &quot;客户,重要&quot;,
      &quot;gender&quot;: 1,
      &quot;region&quot;: &quot;北京&quot;,
      &quot;createTime&quot;: &quot;2025-04-25 10:00:00&quot;,
      &quot;saleList&quot;: [
        {
          &quot;wxId&quot;: &quot;demo-record-1098&quot;,
          &quot;alias&quot;: &quot;sale_wx&quot;,
          &quot;nickName&quot;: &quot;示例人员&quot;,
          &quot;headImg&quot;: &quot;https://example.invalid/resource...&quot;,
          &quot;userId&quot;: &quot;demo-record-1047&quot;,
          &quot;userName&quot;: &quot;张三&quot;,
          &quot;userPhone&quot;: &quot;13800000000&quot;,
          &quot;addFriendTime&quot;: &quot;2025-09-09 12:12:12&quot;
        }
      ]
    }
  ]
}</pre></div></div><div><div><span></span>失败响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>500</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;&lt;error message&gt;&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>null</span>
<span>}</span></pre></div></div></div></section><section><h2 id="section-10">示例代码<a class="header-anchor" href="#section-10" aria-label="本节链接"></a></h2><div><div><div><div><span>cURL</span><span>Node.js</span><span>Python</span><span>Java</span><span>PHP</span><span>Go</span></div></div><div><span><span></span>复制</span></div></div><pre># V3 接口(签名 + 整包 AES 加密)：sign = md5(signKey + companyCode + userId + timestamp)，请求头用 userId；body 需 AES-128-ECB-PKCS5 加密(密钥 = md5(companyCode+signKey+userId+timestamp) 的 hex 解码 16 字节，密文 URL-safe Base64 无填充)，POST 封装为 {<span>&quot;reqCipherBody&quot;</span>:<span>&quot;&lt;密文&gt;&quot;</span>}，GET 密文放 query 参数 reqCipherBody，并加头 X-Request-Encrypted: true。multipart/form-data 例外：明文表单发送，不加密、不加该头。请替换占位符。
# 响应处理：当响应头 X-Request-Encrypted: true 时，响应 JSON 的 body 字段为密文(AES-128-ECB-PKCS5，同一密钥)，解密后替换原字段；其余字段为明文。
# 加密示例中的 sign 与密文均为占位，需替换实际值后运行；可先用文档页「在线调试」验证签名与加密口径。
# 依赖: openssl、md5sum(coreutils)。macOS 无 md5sum 可改用 \`md5 <span>-q</span>\`；base64 已统一 \`tr <span>-d</span> <span>&#39;\\n&#39;</span>\` 兜底换行差异。
COMPANY_CODE=<span>&quot;&lt;your_company_code&gt;&quot;</span>
USER_ID=<span>&quot;&lt;your_user_id&gt;&quot;</span>
SIGN_KEY=<span>&quot;&lt;your_sign_key&gt;&quot;</span>
# 毫秒时间戳:POSIX 算术,macOS/GNU date 通用(如需精确毫秒且确认 GNU 环境,可改 date +%s%3N)
TIMESTAMP=$(($(date +%s) * 1000))
SIGN=$(printf <span>&#39;%s&#39;</span> <span>&quot;\${SIGN_KEY}\${COMPANY_CODE}\${USER_ID}\${TIMESTAMP}&quot;</span> | md5sum | awk <span>&#39;{print $1}&#39;</span>)
AES_KEY=$(printf <span>&#39;%s&#39;</span> <span>&quot;\${COMPANY_CODE}\${SIGN_KEY}\${USER_ID}\${TIMESTAMP}&quot;</span> | md5sum | awk <span>&#39;{print $1}&#39;</span>)
PLAIN=<span>&#39;{&quot;wxAliasList&quot;:[&quot;zhangsan_wx&quot;,&quot;lisi_wx&quot;]}&#39;</span>
CIPHER=$(printf <span>&#39;%s&#39;</span> <span>&quot;$PLAIN&quot;</span> | openssl enc -aes-128-ecb <span>-K</span> <span>&quot;$AES_KEY&quot;</span> -nosalt | base64 | tr <span>-d</span> <span>&#39;\\n&#39;</span> | tr <span>&#39;+/&#39;</span> <span>&#39;-_&#39;</span> | tr <span>-d</span> <span>&#39;=&#39;</span>)
BODY=<span>&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;</span>

curl <span>-X</span> POST <span>&#39;https://open2.yunkecn.com/open/v3/wechat/getCustomerByWechatAlias&#39;</span> <span>\\</span>
  <span>-H</span> <span>&quot;X-Request-Encrypted: true&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;company: \${COMPANY_CODE}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;userId: \${USER_ID}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;timestamp: \${TIMESTAMP}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;sign: \${SIGN}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;Content-Type: application/json&quot;</span> <span>\\</span>
  <span>-d</span> <span>&quot;$BODY&quot;</span></pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const _=a(u,[["render",c]]);export{S as __pageData,_ as default};
