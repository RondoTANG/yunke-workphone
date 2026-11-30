import{_ as o,C as e,o as s,c as a,j as d,a as r,E as i,a5 as u}from"./chunks/framework.BCVhNqiI.js";const y=JSON.parse('{"title":"AI分析-推送生成结果","description":"微小助营销管理","frontmatter":{"title":"AI分析-推送生成结果","description":"微小助营销管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/wxz/ai/unified/push","contentType":"application/json","request":"{\\n  \\"userId\\": \\"demo-record-1070\\",\\n  \\"type\\": 13,\\n  \\"subType\\": \\"subType001\\",\\n  \\"robotId\\": \\"robot001\\",\\n  \\"batchId\\": \\"batch001\\",\\n  \\"msgId\\": \\"msg123\\",\\n  \\"thirdUserId\\": \\"thirdUser001\\",\\n  \\"thirdUserNickName\\": \\"李四\\",\\n  \\"thirdFriendId\\": \\"friend001\\",\\n  \\"thirdFriendNickName\\": \\"张三\\",\\n  \\"msgs\\": [\\n    {\\n      \\"type\\": 1,\\n      \\"delaySeconds\\": 0,\\n      \\"content\\": \\"您好，请问有什么可以帮助您的？\\",\\n      \\"remark\\": \\"合作协议.pdf\\"\\n    }\\n  ],\\n  \\"comments\\": [\\n    {\\n      \\"type\\": 1,\\n      \\"delaySeconds\\": 0,\\n      \\"content\\": \\"评论内容\\"\\n    }\\n  ]\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"成功\\",\\n  \\"body\\": {}\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/271.md","filePath":"reference/271.md"}'),p={name:"reference/271.md"};function q(c,t,h,v,l,m){const n=e("ApiSandbox");return s(),a("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[r("AI分析-推送生成结果"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 微小助营销管理"),d("span",null,"采集日期 2026-11-26")],-1)),i(n),t[2]||(t[2]=u(`<div class="source-content"><div><div><div></div><div><span>高级版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/wxz/ai/unified/push</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>20次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>AI统一推送接口，支持智能应答、私信回复、辅助回复、视频号互动等场景的消息推送</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>userId</td><td>String</td><td>50</td><td><span>是</span></td><td>demo-record-1070</td><td>执行人ID（合作方ID，内部自动转换）</td></tr><tr><td><span></span>type</td><td>Number</td><td>3</td><td><span>是</span></td><td>13</td><td>分析类型</td></tr><tr><td><span></span>subType</td><td>String</td><td>50</td><td>否</td><td>subType001</td><td>分析子类型，type=13时必填</td></tr><tr><td><span></span>robotId</td><td>String</td><td>50</td><td>否</td><td>robot001</td><td>数智员工ID</td></tr><tr><td><span></span>batchId</td><td>String</td><td>50</td><td>否</td><td>batch001</td><td>批次ID</td></tr><tr><td><span></span>msgId</td><td>String</td><td>50</td><td>否</td><td>msg123</td><td>消息ID</td></tr><tr><td><span></span>thirdUserId</td><td>String</td><td>50</td><td>否</td><td>thirdUser001</td><td>第三方用户ID</td></tr><tr><td><span></span>thirdUserNickName</td><td>String</td><td>50</td><td>否</td><td>李四</td><td>第三方用户昵称</td></tr><tr><td><span></span>thirdFriendId</td><td>String</td><td>50</td><td>否</td><td>friend001</td><td>第三方好友ID</td></tr><tr><td><span></span>thirdFriendNickName</td><td>String</td><td>50</td><td>否</td><td>张三</td><td>第三方好友昵称</td></tr><tr><td><span></span>msgs</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>消息列表</td></tr><tr><td><span></span>type</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>内容类型：1-文本消息 3-图片 43-视频 49-文件</td></tr><tr><td><span></span>delaySeconds</td><td>Number</td><td>10</td><td>否</td><td>0</td><td>间隔时长（秒）</td></tr><tr><td><span></span>content</td><td>String</td><td>5000</td><td>否</td><td>您好，请问有什么可以帮助您的？</td><td>消息内容</td></tr><tr><td><span></span>remark</td><td>String</td><td>100</td><td>否</td><td>合作协议.pdf</td><td>文件类型，必须给“完整文件名含扩展名”（如 合作协议.pdf)</td></tr><tr><td><span></span>comments</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>评论列表</td></tr><tr><td><span></span>type</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>评论类型：1-文本</td></tr><tr><td><span></span>delaySeconds</td><td>Number</td><td>10</td><td>否</td><td>0</td><td>间隔时长（秒）</td></tr><tr><td><span></span>content</td><td>String</td><td>5000</td><td>否</td><td>评论内容</td><td>评论内容</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;userId&quot;: &quot;demo-record-1070&quot;,
  &quot;type&quot;: 13,
  &quot;subType&quot;: &quot;subType001&quot;,
  &quot;robotId&quot;: &quot;robot001&quot;,
  &quot;batchId&quot;: &quot;batch001&quot;,
  &quot;msgId&quot;: &quot;msg123&quot;,
  &quot;thirdUserId&quot;: &quot;thirdUser001&quot;,
  &quot;thirdUserNickName&quot;: &quot;李四&quot;,
  &quot;thirdFriendId&quot;: &quot;friend001&quot;,
  &quot;thirdFriendNickName&quot;: &quot;张三&quot;,
  &quot;msgs&quot;: [
    {
      &quot;type&quot;: 1,
      &quot;delaySeconds&quot;: 0,
      &quot;content&quot;: &quot;您好，请问有什么可以帮助您的？&quot;,
      &quot;remark&quot;: &quot;合作协议.pdf&quot;
    }
  ],
  &quot;comments&quot;: [
    {
      &quot;type&quot;: 1,
      &quot;delaySeconds&quot;: 0,
      &quot;content&quot;: &quot;评论内容&quot;
    }
  ]
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div>该接口无body 字段</div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>200</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;成功&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>{</span><span>}</span>
<span>}</span></pre></div></div><div><div><span></span>失败响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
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
PLAIN=&#39;{&quot;userId&quot;:&quot;demo-record-1070&quot;,&quot;type&quot;:13,&quot;subType&quot;:&quot;subType001&quot;,&quot;robotId&quot;:&quot;robot001&quot;,&quot;batchId&quot;:&quot;batch001&quot;,&quot;msgId&quot;:&quot;msg123&quot;,&quot;thirdUserId&quot;:&quot;thirdUser001&quot;,&quot;thirdUserNickName&quot;:&quot;李四&quot;,&quot;thirdFriendId&quot;:&quot;friend001&quot;,&quot;thirdFriendNickName&quot;:&quot;张三&quot;,&quot;msgs&quot;:[{&quot;type&quot;:1,&quot;delaySeconds&quot;:0,&quot;content&quot;:&quot;您好，请问有什么可以帮助您的？&quot;,&quot;remark&quot;:&quot;合作协议.pdf&quot;}],&quot;comments&quot;:[{&quot;type&quot;:1,&quot;delaySeconds&quot;:0,&quot;content&quot;:&quot;评论内容&quot;}]}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/wxz/ai/unified/push&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const I=o(p,[["render",q]]);export{y as __pageData,I as default};
