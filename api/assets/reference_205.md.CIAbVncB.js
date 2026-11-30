import{_ as a,C as s,o as e,c as o,j as d,a as r,E as p,a5 as i}from"./chunks/framework.BCVhNqiI.js";const y=JSON.parse('{"title":"获取微信语音通话文件URL地址","description":"微信管理","frontmatter":{"title":"获取微信语音通话文件URL地址","description":"微信管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/wechat/queryWechatVoiceByIds","contentType":"application/json","request":"{\\n  \\"recordIds\\": [\\n    \\"12345\\"\\n  ]\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"查询成功\\",\\n  \\"body\\": [\\n    {\\n      \\"id\\": \\"1004\\",\\n      \\"nextId\\": 1234,\\n      \\"userId\\": \\"1080\\",\\n      \\"userName\\": \\"张三\\",\\n      \\"userPhone\\": \\"13800000000\\",\\n      \\"userWeChatNickName\\": \\"销售-张三\\",\\n      \\"userWeChatAlias\\": \\"zhangsan_wx\\",\\n      \\"userWeChatPhone\\": \\"13800000000\\",\\n      \\"userWeChatHeadImg\\": \\"https://example.invalid/resource...\\",\\n      \\"weChatId\\": \\"demo-record-1111\\",\\n      \\"talker\\": \\"wxid_cust_a\\",\\n      \\"talkerNickName\\": \\"客户A\\",\\n      \\"talkerAlias\\": \\"cust_a_wx\\",\\n      \\"talkerHeadImg\\": \\"https://example.invalid/resource...\\",\\n      \\"callType\\": 1,\\n      \\"isSend\\": 1,\\n      \\"isRoom\\": 0,\\n      \\"callStatus\\": 1,\\n      \\"startTime\\": \\"2026-09-01 10:00:00\\",\\n      \\"endTime\\": \\"2026-09-01 10:00:30\\",\\n      \\"duration\\": \\"30\\",\\n      \\"durationFile\\": 30,\\n      \\"ossFileName\\": \\"https://example.invalid/resource\\",\\n      \\"from\\": 1,\\n      \\"remark\\": \\"外呼备注\\"\\n    }\\n  ]\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/205.md","filePath":"reference/205.md"}'),u={name:"reference/205.md"};function c(q,t,h,l,v,m){const n=s("ApiSandbox");return e(),o("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[r("获取微信语音通话文件URL地址"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 微信管理"),d("span",null,"采集日期 2026-11-26")],-1)),p(n),t[2]||(t[2]=i(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/wechat/queryWechatVoiceByIds</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>1次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>由于记录信息与文件分开上传，文件存在上传延迟。如果[增量获取微信语音通话接口]查询结果缺少资源链接，可以通过此接口再次获取指定微信语音通话记录对应的文件信息</p><p><span><strong><span>说明：接口限制60秒调用一次</span></strong></span></p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>recordIds</td><td>Array&lt;Number&gt;</td><td>19</td><td><span>是</span></td><td>12345</td><td>语音记录id列表，必填，最多100条；取值来源为queryWeChatVoiceListByCursor接口返回的nextId</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;recordIds&quot;</span>: <span>[</span>
    <span>&quot;12345&quot;</span>
  <span>]</span>
<span>}</span></pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>id</td><td>String</td><td>50</td><td><span>是</span></td><td>1004</td><td>消息ID</td></tr><tr><td>nextId</td><td>Number</td><td>19</td><td><span>是</span></td><td>1234</td><td>主键游标ID</td></tr><tr><td>userId</td><td>String</td><td>64</td><td>否</td><td>1080</td><td>用户ID</td></tr><tr><td>userName</td><td>String</td><td>50</td><td>否</td><td>张三</td><td>用户名</td></tr><tr><td>userPhone</td><td>String</td><td>150</td><td>否</td><td>13800000000</td><td>用户手机号</td></tr><tr><td>userWeChatNickName</td><td>String</td><td>32</td><td>否</td><td>销售-张三</td><td>用户微信昵称</td></tr><tr><td>userWeChatAlias</td><td>String</td><td>32</td><td>否</td><td>zhangsan_wx</td><td>用户微信号</td></tr><tr><td>userWeChatPhone</td><td>String</td><td>32</td><td>否</td><td>13800000000</td><td>用户微信手机号</td></tr><tr><td>userWeChatHeadImg</td><td>String</td><td>300</td><td>否</td><td>https://example.invalid/resource...</td><td>用户微信头像</td></tr><tr><td>weChatId</td><td>String</td><td>50</td><td>否</td><td>demo-record-1111</td><td>用户微信ID</td></tr><tr><td>talker</td><td>String</td><td>50</td><td>否</td><td>wxid_cust_a</td><td>好友微信ID</td></tr><tr><td>talkerNickName</td><td>String</td><td>100</td><td>否</td><td>客户A</td><td>好友微信昵称</td></tr><tr><td>talkerAlias</td><td>String</td><td>32</td><td>否</td><td>cust_a_wx</td><td>好友微信号</td></tr><tr><td>talkerHeadImg</td><td>String</td><td>300</td><td>否</td><td>https://example.invalid/resource...</td><td>好友微信头像</td></tr><tr><td>callType</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>通话类型：1语音 2视频</td></tr><tr><td>isSend</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>呼入呼出：1呼出 0呼入</td></tr><tr><td>isRoom</td><td>Number</td><td>3</td><td>否</td><td>0</td><td>是否群聊：1-群，0-个人</td></tr><tr><td>callStatus</td><td>Number</td><td>11</td><td>否</td><td>1</td><td>通话状态：1接通 2未接通 3拒接</td></tr><tr><td>startTime</td><td>String</td><td>19</td><td>否</td><td>2026-09-01 10:00:00</td><td>通话开始时间（yyyy-MM-dd HH:mm:ss）</td></tr><tr><td>endTime</td><td>String</td><td>19</td><td>否</td><td>2026-09-01 10:00:30</td><td>通话结束时间（yyyy-MM-dd HH:mm:ss）</td></tr><tr><td>duration</td><td>String</td><td>10</td><td>否</td><td>30</td><td>语音通话时长</td></tr><tr><td>durationFile</td><td>Number</td><td>11</td><td>否</td><td>30</td><td>录音时长（秒，未接通为0）</td></tr><tr><td>ossFileName</td><td>String</td><td>200</td><td>否</td><td>https://example.invalid/resource</td><td>录音文件地址</td></tr><tr><td>from</td><td>Number</td><td>11</td><td>否</td><td>1</td><td>录音来源：1手机端 2PC端</td></tr><tr><td>remark</td><td>String</td><td>50</td><td>否</td><td>外呼备注</td><td>微信通话备注</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;查询成功&quot;,
  &quot;body&quot;: [
    {
      &quot;id&quot;: &quot;1004&quot;,
      &quot;nextId&quot;: 1234,
      &quot;userId&quot;: &quot;1080&quot;,
      &quot;userName&quot;: &quot;张三&quot;,
      &quot;userPhone&quot;: &quot;13800000000&quot;,
      &quot;userWeChatNickName&quot;: &quot;销售-张三&quot;,
      &quot;userWeChatAlias&quot;: &quot;zhangsan_wx&quot;,
      &quot;userWeChatPhone&quot;: &quot;13800000000&quot;,
      &quot;userWeChatHeadImg&quot;: &quot;https://example.invalid/resource...&quot;,
      &quot;weChatId&quot;: &quot;demo-record-1111&quot;,
      &quot;talker&quot;: &quot;wxid_cust_a&quot;,
      &quot;talkerNickName&quot;: &quot;客户A&quot;,
      &quot;talkerAlias&quot;: &quot;cust_a_wx&quot;,
      &quot;talkerHeadImg&quot;: &quot;https://example.invalid/resource...&quot;,
      &quot;callType&quot;: 1,
      &quot;isSend&quot;: 1,
      &quot;isRoom&quot;: 0,
      &quot;callStatus&quot;: 1,
      &quot;startTime&quot;: &quot;2026-09-01 10:00:00&quot;,
      &quot;endTime&quot;: &quot;2026-09-01 10:00:30&quot;,
      &quot;duration&quot;: &quot;30&quot;,
      &quot;durationFile&quot;: 30,
      &quot;ossFileName&quot;: &quot;https://example.invalid/resource&quot;,
      &quot;from&quot;: 1,
      &quot;remark&quot;: &quot;外呼备注&quot;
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
PLAIN=<span>&#39;{&quot;recordIds&quot;:[&quot;12345&quot;]}&#39;</span>
CIPHER=$(printf <span>&#39;%s&#39;</span> <span>&quot;$PLAIN&quot;</span> | openssl enc -aes-128-ecb <span>-K</span> <span>&quot;$AES_KEY&quot;</span> -nosalt | base64 | tr <span>-d</span> <span>&#39;\\n&#39;</span> | tr <span>&#39;+/&#39;</span> <span>&#39;-_&#39;</span> | tr <span>-d</span> <span>&#39;=&#39;</span>)
BODY=<span>&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;</span>

curl <span>-X</span> POST <span>&#39;https://open2.yunkecn.com/open/v3/wechat/queryWechatVoiceByIds&#39;</span> <span>\\</span>
  <span>-H</span> <span>&quot;X-Request-Encrypted: true&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;company: \${COMPANY_CODE}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;userId: \${USER_ID}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;timestamp: \${TIMESTAMP}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;sign: \${SIGN}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;Content-Type: application/json&quot;</span> <span>\\</span>
  <span>-d</span> <span>&quot;$BODY&quot;</span></pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const _=a(u,[["render",c]]);export{y as __pageData,_ as default};
