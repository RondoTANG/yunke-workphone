import{_ as o,C as a,o as e,c as s,j as d,a as r,E as i,a5 as u}from"./chunks/framework.BCVhNqiI.js";const b=JSON.parse('{"title":"查询微信群聊添加好友任务详情","description":"微联络管理","frontmatter":{"title":"查询微信群聊添加好友任务详情","description":"微联络管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/wll/task/queryAddChatroomFriendTaskResult","contentType":"application/json","request":"{\\n  \\"taskKey\\": \\"demo-record-1169\\"\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"成功\\",\\n  \\"body\\": {\\n    \\"taskId\\": \\"demo-record-1170\\",\\n    \\"companyCode\\": \\"company001\\",\\n    \\"userId\\": \\"1080\\",\\n    \\"taskName\\": \\"批量加好友任务\\",\\n    \\"taskStatus\\": 1,\\n    \\"taskStatusDesc\\": \\"执行中\\",\\n    \\"totalCount\\": 100,\\n    \\"successCount\\": 80,\\n    \\"failCount\\": 10,\\n    \\"pendingCount\\": 10,\\n    \\"createTime\\": \\"2024-01-01 10:00:00\\",\\n    \\"friendDetails\\": [\\n      {\\n        \\"chatRoomId\\": \\"demo-record-1168\\",\\n        \\"chatRoomName\\": \\"客户服务群\\",\\n        \\"wechatId\\": \\"demo-record-1035\\",\\n        \\"wechatNumber\\": \\"demo-record-1026\\",\\n        \\"wechatNickName\\": \\"张三\\",\\n        \\"message\\": \\"你好，我是XX客服\\",\\n        \\"remark\\": \\"重要客户\\",\\n        \\"label\\": \\"VIP客户\\",\\n        \\"permission\\": \\"1\\",\\n        \\"friendStatus\\": \\"4\\",\\n        \\"friendStatusDesc\\": \\"添加成功\\",\\n        \\"doStatus\\": 3,\\n        \\"doStatusDesc\\": \\"已执行\\",\\n        \\"failReason\\": \\"对方已把我删除\\",\\n        \\"updateTime\\": \\"2024-01-01 12:00:00\\"\\n      }\\n    ]\\n  }\\n}","failure":"{\\n  \\"code\\": -2,\\n  \\"message\\": \\"<error message>\\"\\n}"}},"headers":[],"relativePath":"reference/316.md","filePath":"reference/316.md"}'),p={name:"reference/316.md"};function c(q,t,h,l,m,v){const n=a("ApiSandbox");return e(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[r("查询微信群聊添加好友任务详情"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 微联络管理"),d("span",null,"采集日期 2026-11-26")],-1)),i(n),t[2]||(t[2]=u(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/wll/task/queryAddChatroomFriendTaskResult</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>20次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>根据taskId查询微信群聊添加好友任务详情接口</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>taskKey</td><td>String</td><td>32</td><td><span>是</span></td><td>demo-record-1169</td><td>任务标识</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;taskKey&quot;: &quot;demo-record-1169&quot;
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>taskId</td><td>String</td><td>32</td><td>否</td><td>demo-record-1170</td><td>任务ID</td></tr><tr><td><span></span>companyCode</td><td>String</td><td>50</td><td>否</td><td>yunke</td><td>企业编码</td></tr><tr><td><span></span>userId</td><td>String</td><td>32</td><td>否</td><td>1080</td><td>执行人用户ID</td></tr><tr><td><span></span>taskName</td><td>String</td><td>100</td><td>否</td><td>批量加好友任务</td><td>任务名称</td></tr><tr><td><span></span>taskStatus</td><td>Number</td><td>2</td><td>否</td><td>1</td><td>任务状态：0-待执行，1-执行中，2-已完成，3-已失败</td></tr><tr><td><span></span>taskStatusDesc</td><td>String</td><td>20</td><td>否</td><td>执行中</td><td>任务状态描述</td></tr><tr><td><span></span>totalCount</td><td>Number</td><td>10</td><td>否</td><td>100</td><td>总好友数</td></tr><tr><td><span></span>successCount</td><td>Number</td><td>10</td><td>否</td><td>80</td><td>成功数</td></tr><tr><td><span></span>failCount</td><td>Number</td><td>10</td><td>否</td><td>10</td><td>失败数</td></tr><tr><td><span></span>pendingCount</td><td>Number</td><td>10</td><td>否</td><td>10</td><td>待验证数</td></tr><tr><td><span></span>createTime</td><td>String</td><td>20</td><td>否</td><td>2024-01-01 10:00:00</td><td>创建时间</td></tr><tr><td><span></span>friendDetails</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>好友添加状态列表</td></tr><tr><td><span></span>chatRoomId</td><td>String</td><td>50</td><td>否</td><td>demo-record-1168</td><td>群聊ID</td></tr><tr><td><span></span>chatRoomName</td><td>String</td><td>100</td><td>否</td><td>客户服务群</td><td>群聊名称</td></tr><tr><td><span></span>wechatId</td><td>String</td><td>50</td><td>否</td><td>demo-record-1035</td><td>微信ID</td></tr><tr><td><span></span>wechatNumber</td><td>String</td><td>50</td><td>否</td><td>demo-record-1026</td><td>微信号</td></tr><tr><td><span></span>wechatNickName</td><td>String</td><td>100</td><td>否</td><td>张三</td><td>微信昵称</td></tr><tr><td><span></span>message</td><td>String</td><td>200</td><td>否</td><td>你好，我是XX客服</td><td>验证消息</td></tr><tr><td><span></span>remark</td><td>String</td><td>100</td><td>否</td><td>重要客户</td><td>备注名</td></tr><tr><td><span></span>label</td><td>String</td><td>50</td><td>否</td><td>VIP客户</td><td>标签</td></tr><tr><td><span></span>permission</td><td>String</td><td>2</td><td>否</td><td>1</td><td>好友权限：1-全部权限，2-仅聊天</td></tr><tr><td><span></span>friendStatus</td><td>String</td><td>2</td><td>否</td><td>4</td><td>好友状态：0-未处理，1-不存在，2-已是好友，3-待验证，4-添加成功，5-添加异常，6-重复</td></tr><tr><td><span></span>friendStatusDesc</td><td>String</td><td>20</td><td>否</td><td>添加成功</td><td>好友状态描述</td></tr><tr><td><span></span>doStatus</td><td>Number</td><td>2</td><td>否</td><td>3</td><td>执行状态：1-未执行，2-执行中，3-已执行，-1-任务中断</td></tr><tr><td><span></span>doStatusDesc</td><td>String</td><td>20</td><td>否</td><td>已执行</td><td>执行状态描述</td></tr><tr><td><span></span>failReason</td><td>String</td><td>200</td><td>否</td><td>对方已把我删除</td><td>失败原因</td></tr><tr><td><span></span>updateTime</td><td>String</td><td>20</td><td>否</td><td>2024-01-01 12:00:00</td><td>更新时间</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;成功&quot;,
  &quot;body&quot;: {
    &quot;taskId&quot;: &quot;demo-record-1170&quot;,
    &quot;companyCode&quot;: &quot;company001&quot;,
    &quot;userId&quot;: &quot;1080&quot;,
    &quot;taskName&quot;: &quot;批量加好友任务&quot;,
    &quot;taskStatus&quot;: 1,
    &quot;taskStatusDesc&quot;: &quot;执行中&quot;,
    &quot;totalCount&quot;: 100,
    &quot;successCount&quot;: 80,
    &quot;failCount&quot;: 10,
    &quot;pendingCount&quot;: 10,
    &quot;createTime&quot;: &quot;2024-01-01 10:00:00&quot;,
    &quot;friendDetails&quot;: [
      {
        &quot;chatRoomId&quot;: &quot;demo-record-1168&quot;,
        &quot;chatRoomName&quot;: &quot;客户服务群&quot;,
        &quot;wechatId&quot;: &quot;demo-record-1035&quot;,
        &quot;wechatNumber&quot;: &quot;demo-record-1026&quot;,
        &quot;wechatNickName&quot;: &quot;张三&quot;,
        &quot;message&quot;: &quot;你好，我是XX客服&quot;,
        &quot;remark&quot;: &quot;重要客户&quot;,
        &quot;label&quot;: &quot;VIP客户&quot;,
        &quot;permission&quot;: &quot;1&quot;,
        &quot;friendStatus&quot;: &quot;4&quot;,
        &quot;friendStatusDesc&quot;: &quot;添加成功&quot;,
        &quot;doStatus&quot;: 3,
        &quot;doStatusDesc&quot;: &quot;已执行&quot;,
        &quot;failReason&quot;: &quot;对方已把我删除&quot;,
        &quot;updateTime&quot;: &quot;2024-01-01 12:00:00&quot;
      }
    ]
  }
}</pre></div></div><div><div><span></span>失败响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: -<span>2</span><span>,</span>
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
PLAIN=&#39;{&quot;taskKey&quot;:&quot;demo-record-1169&quot;}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/wll/task/queryAddChatroomFriendTaskResult&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const y=o(p,[["render",c]]);export{b as __pageData,y as default};
