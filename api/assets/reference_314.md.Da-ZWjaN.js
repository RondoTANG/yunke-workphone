import{_ as o,C as n,o as a,c as s,j as d,a as r,E as i,a5 as p}from"./chunks/framework.BCVhNqiI.js";const b=JSON.parse('{"title":"群管理-群操作","description":"微联络管理","frontmatter":{"title":"群管理-群操作","description":"微联络管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/wll/chatRoom/operationChatRoom","contentType":"application/json","request":"{\\n  \\"companyCode\\": \\"yunke\\",\\n  \\"userId\\": \\"1080\\",\\n  \\"wechatType\\": 1,\\n  \\"eventType\\": 1,\\n  \\"loginWechatId\\": \\"wxid_abc123\\",\\n  \\"eventContentList\\": [\\n    {\\n      \\"chatRoomId\\": \\"demo-record-1168\\",\\n      \\"newRoomName\\": \\"客户服务群\\",\\n      \\"newRoomNotice\\": \\"欢迎加入本群\\",\\n      \\"chatRoomMemberList\\": [\\n        {\\n          \\"wechatId\\": \\"demo-record-1035\\",\\n          \\"wechatNumber\\": \\"demo-record-1026\\",\\n          \\"wechatNickName\\": \\"张三\\"\\n        }\\n      ],\\n      \\"delRoomMemberList\\": [\\n        {\\n          \\"delWechatId\\": \\"wxid_yyy\\",\\n          \\"delWechatNumber\\": \\"user002\\",\\n          \\"delWechatNickName\\": \\"李四\\"\\n        }\\n      ]\\n    }\\n  ]\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"群管理操作\\",\\n  \\"body\\": {}\\n}","failure":"{\\n  \\"code\\": 400,\\n  \\"message\\": \\"<error message>\\"\\n}"}},"headers":[],"relativePath":"reference/314.md","filePath":"reference/314.md"}'),u={name:"reference/314.md"};function c(q,t,h,m,v,l){const e=n("ApiSandbox");return a(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[r("群管理-群操作"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 微联络管理"),d("span",null,"采集日期 2026-11-26")],-1)),i(e),t[2]||(t[2]=p(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/wll/chatRoom/operationChatRoom</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>20次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>群管理-群操作。群操作（建群、修改群名、踢人、修改群公告）</p><p><br></p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>companyCode</td><td>String</td><td>50</td><td><span>是</span></td><td>yunke</td><td>公司编码</td></tr><tr><td><span></span>userId</td><td>String</td><td>64</td><td><span>是</span></td><td>1080</td><td>系统用户ID（V3中为partnerId，内部自动转换）</td></tr><tr><td><span></span>wechatType</td><td>Number</td><td>2</td><td><span>是</span></td><td>1</td><td>微信类型：1-个微</td></tr><tr><td><span></span>eventType</td><td>Number</td><td>2</td><td><span>是</span></td><td>1</td><td>操作类型：1-建群，2-修改群名，3-踢人，4-群公告</td></tr><tr><td><span></span>loginWechatId</td><td>String</td><td>50</td><td><span>是</span></td><td>wxid_abc123</td><td>登录的微信ID（机器人微信ID）</td></tr><tr><td><span></span>eventContentList</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>[...]</td><td>操作内容列表</td></tr><tr><td><span></span>chatRoomId</td><td>String</td><td>50</td><td>否</td><td>demo-record-1168</td><td>群ID，eventType为2/3/4时必填</td></tr><tr><td><span></span>newRoomName</td><td>String</td><td>100</td><td>否</td><td>客户服务群</td><td>新群名称，eventType为1/2时必填</td></tr><tr><td><span></span>newRoomNotice</td><td>String</td><td>500</td><td>否</td><td>欢迎加入本群</td><td>新群公告</td></tr><tr><td><span></span>chatRoomMemberList</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>群成员信息列表，eventType为1时必填</td></tr><tr><td><span></span>wechatId</td><td>String</td><td>50</td><td><span>是</span></td><td>demo-record-1035</td><td>微信ID</td></tr><tr><td><span></span>wechatNumber</td><td>String</td><td>50</td><td><span>是</span></td><td>demo-record-1026</td><td>微信号</td></tr><tr><td><span></span>wechatNickName</td><td>String</td><td>100</td><td>否</td><td>张三</td><td>微信昵称</td></tr><tr><td><span></span>delRoomMemberList</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>被踢成员信息列表，eventType为3时必填</td></tr><tr><td><span></span>delWechatId</td><td>String</td><td>50</td><td><span>是</span></td><td>wxid_yyy</td><td>被踢成员微信ID</td></tr><tr><td><span></span>delWechatNumber</td><td>String</td><td>50</td><td><span>是</span></td><td>user002</td><td>被踢成员微信号</td></tr><tr><td><span></span>delWechatNickName</td><td>String</td><td>100</td><td>否</td><td>李四</td><td>被踢成员微信昵称</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;companyCode&quot;: &quot;yunke&quot;,
  &quot;userId&quot;: &quot;1080&quot;,
  &quot;wechatType&quot;: 1,
  &quot;eventType&quot;: 1,
  &quot;loginWechatId&quot;: &quot;wxid_abc123&quot;,
  &quot;eventContentList&quot;: [
    {
      &quot;chatRoomId&quot;: &quot;demo-record-1168&quot;,
      &quot;newRoomName&quot;: &quot;客户服务群&quot;,
      &quot;newRoomNotice&quot;: &quot;欢迎加入本群&quot;,
      &quot;chatRoomMemberList&quot;: [
        {
          &quot;wechatId&quot;: &quot;demo-record-1035&quot;,
          &quot;wechatNumber&quot;: &quot;demo-record-1026&quot;,
          &quot;wechatNickName&quot;: &quot;张三&quot;
        }
      ],
      &quot;delRoomMemberList&quot;: [
        {
          &quot;delWechatId&quot;: &quot;wxid_yyy&quot;,
          &quot;delWechatNumber&quot;: &quot;user002&quot;,
          &quot;delWechatNickName&quot;: &quot;李四&quot;
        }
      ]
    }
  ]
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div>该接口无body 字段</div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>200</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;群管理操作&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>{</span><span>}</span>
<span>}</span></pre></div></div><div><div><span></span>失败响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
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
PLAIN=&#39;{&quot;companyCode&quot;:&quot;yunke&quot;,&quot;userId&quot;:&quot;1080&quot;,&quot;wechatType&quot;:1,&quot;eventType&quot;:1,&quot;loginWechatId&quot;:&quot;wxid_abc123&quot;,&quot;eventContentList&quot;:[{&quot;chatRoomId&quot;:&quot;demo-record-1168&quot;,&quot;newRoomName&quot;:&quot;客户服务群&quot;,&quot;newRoomNotice&quot;:&quot;欢迎加入本群&quot;,&quot;chatRoomMemberList&quot;:[{&quot;wechatId&quot;:&quot;demo-record-1035&quot;,&quot;wechatNumber&quot;:&quot;demo-record-1026&quot;,&quot;wechatNickName&quot;:&quot;张三&quot;}],&quot;delRoomMemberList&quot;:[{&quot;delWechatId&quot;:&quot;wxid_yyy&quot;,&quot;delWechatNumber&quot;:&quot;user002&quot;,&quot;delWechatNickName&quot;:&quot;李四&quot;}]}]}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/wll/chatRoom/operationChatRoom&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const N=o(u,[["render",c]]);export{b as __pageData,N as default};
