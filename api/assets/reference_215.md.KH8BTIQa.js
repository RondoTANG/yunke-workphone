import{_ as d,C as s,o as e,c as o,j as n,a as p,E as r,a5 as i}from"./chunks/framework.BCVhNqiI.js";const b=JSON.parse('{"title":"查询企微群成员数据","description":"企业微信管理","frontmatter":{"title":"查询企微群成员数据","description":"企业微信管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/corpWechat/getQwRoomMembers","contentType":"application/json","request":"{\\n  \\"roomIds\\": \\"wrOg6hDgAALm3hDt5kMTyPqhcAAA,wrOg6hDgAALm3hDt5kMTyPqhBBBB\\"\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"操作成功\\",\\n  \\"body\\": {\\n    \\"totalMembers\\": 584,\\n    \\"chatroomMembers\\": {\\n      \\"wrOg6hDgAALm3hDt5kMTyPqhcAAA\\": [\\n        {\\n          \\"owner\\": true,\\n          \\"nickName\\": \\"示例人员\\",\\n          \\"displayName\\": \\"示例人员\\",\\n          \\"headUrl\\": \\"https://example.invalid/resource...\\",\\n          \\"roomId\\": \\"1122\\",\\n          \\"friendWechatId\\": \\"1124\\",\\n          \\"isFriend\\": \\"1\\",\\n          \\"userType\\": 1\\n        }\\n      ]\\n    },\\n    \\"totalRooms\\": 2\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/215.md","filePath":"reference/215.md"}'),c={name:"reference/215.md"};function h(u,t,q,v,l,m){const a=s("ApiSandbox");return e(),o("div",null,[t[0]||(t[0]=n("h1",{id:"top"},[p("查询企微群成员数据"),n("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=n("div",{class:"source-note"},[n("span",null,"API文档 / 企业微信管理"),n("span",null,"采集日期 2026-11-26")],-1)),r(a),t[2]||(t[2]=i(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/corpWechat/getQwRoomMembers</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>1次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>查询企微群成员数据；接口限制60秒调用一次。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>roomIds</td><td>String</td><td>5000</td><td><span>是</span></td><td>wrOg6hDgAALm3hDt5kMTyPqhcAAA,wrOg6hDgAALm3hDt5kMTyPqhBBBB</td><td>群ID列表，多个用逗号分隔，最多100个</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;roomIds&quot;</span>: <span>&quot;wrOg6hDgAALm3hDt5kMTyPqhcAAA,wrOg6hDgAALm3hDt5kMTyPqhBBBB&quot;</span>
<span>}</span></pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>totalMembers</td><td>Number</td><td>10</td><td><span>是</span></td><td>584</td><td>群成员总数（所有群的成员合计）</td></tr><tr><td><span></span>chatroomMembers</td><td>Object</td><td>-</td><td><span>是</span></td><td>-</td><td>群成员Map（key=群ID, value=该群的成员数组；成员字段见下方）</td></tr><tr><td><span></span>owner</td><td>Boolean</td><td>-</td><td>否</td><td>true</td><td>是否群主</td></tr><tr><td><span></span>nickName</td><td>String</td><td>100</td><td>否</td><td>示例人员</td><td>成员昵称</td></tr><tr><td><span></span>displayName</td><td>String</td><td>100</td><td>否</td><td>示例人员</td><td>群内展示名</td></tr><tr><td><span></span>headUrl</td><td>String</td><td>500</td><td>否</td><td>https://example.invalid/resource...</td><td>成员头像</td></tr><tr><td><span></span>roomId</td><td>String</td><td>100</td><td>否</td><td>1122</td><td>群ID</td></tr><tr><td><span></span>friendWechatId</td><td>String</td><td>64</td><td>否</td><td>1124</td><td>成员企微id</td></tr><tr><td><span></span>isFriend</td><td>String</td><td>3</td><td>否</td><td>1</td><td>是否好友：1-是、0-否</td></tr><tr><td><span></span>userType</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>成员类型：1-企业成员、2-外部联系人</td></tr><tr><td><span></span>totalRooms</td><td>Number</td><td>10</td><td><span>是</span></td><td>2</td><td>群总数</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;操作成功&quot;,
  &quot;body&quot;: {
    &quot;totalMembers&quot;: 584,
    &quot;chatroomMembers&quot;: {
      &quot;wrOg6hDgAALm3hDt5kMTyPqhcAAA&quot;: [
        {
          &quot;owner&quot;: true,
          &quot;nickName&quot;: &quot;示例人员&quot;,
          &quot;displayName&quot;: &quot;示例人员&quot;,
          &quot;headUrl&quot;: &quot;https://example.invalid/resource...&quot;,
          &quot;roomId&quot;: &quot;1122&quot;,
          &quot;friendWechatId&quot;: &quot;1124&quot;,
          &quot;isFriend&quot;: &quot;1&quot;,
          &quot;userType&quot;: 1
        }
      ]
    },
    &quot;totalRooms&quot;: 2
  }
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
PLAIN=<span>&#39;{&quot;roomIds&quot;:&quot;wrOg6hDgAALm3hDt5kMTyPqhcAAA,wrOg6hDgAALm3hDt5kMTyPqhBBBB&quot;}&#39;</span>
CIPHER=$(printf <span>&#39;%s&#39;</span> <span>&quot;$PLAIN&quot;</span> | openssl enc -aes-128-ecb <span>-K</span> <span>&quot;$AES_KEY&quot;</span> -nosalt | base64 | tr <span>-d</span> <span>&#39;\\n&#39;</span> | tr <span>&#39;+/&#39;</span> <span>&#39;-_&#39;</span> | tr <span>-d</span> <span>&#39;=&#39;</span>)
BODY=<span>&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;</span>

curl <span>-X</span> POST <span>&#39;https://open2.yunkecn.com/open/v3/corpWechat/getQwRoomMembers&#39;</span> <span>\\</span>
  <span>-H</span> <span>&quot;X-Request-Encrypted: true&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;company: \${COMPANY_CODE}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;userId: \${USER_ID}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;timestamp: \${TIMESTAMP}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;sign: \${SIGN}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;Content-Type: application/json&quot;</span> <span>\\</span>
  <span>-d</span> <span>&quot;$BODY&quot;</span></pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const y=d(c,[["render",h]]);export{b as __pageData,y as default};
