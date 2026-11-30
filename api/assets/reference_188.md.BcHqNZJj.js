import{_ as n,C as a,o,c as s,j as d,a as i,E as r,a5 as p}from"./chunks/framework.BCVhNqiI.js";const S=JSON.parse('{"title":"查询微信朋友圈数据","description":"微信管理","frontmatter":{"title":"查询微信朋友圈数据","description":"微信管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/wechat/queryMoments","contentType":"application/json","request":"{\\n  \\"wechatId\\": \\"demo-record-1098\\",\\n  \\"startTime\\": \\"2024-01-01 00:00:00\\",\\n  \\"endTime\\": \\"2024-01-07 23:59:59\\"\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"查询成功\\",\\n  \\"body\\": {\\n    \\"data\\": [\\n      {\\n        \\"createTime\\": \\"2024-01-01 12:00:00\\",\\n        \\"snsId\\": \\"sns_001\\",\\n        \\"type\\": \\"1\\",\\n        \\"content\\": \\"今天天气真好\\",\\n        \\"title\\": \\"分享链接标题\\",\\n        \\"urls\\": [\\n          \\"https://example.invalid/resource...\\"\\n        ],\\n        \\"praiseNum\\": 5,\\n        \\"commentNum\\": 3\\n      }\\n    ],\\n    \\"saleNickName\\": \\"销售小张\\",\\n    \\"wechatId\\": \\"demo-record-1098\\",\\n    \\"saleAlias\\": \\"zhangsan_wx\\",\\n    \\"headImageUrl\\": \\"https://example.invalid/resource...\\"\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/188.md","filePath":"reference/188.md"}'),u={name:"reference/188.md"};function c(q,t,h,l,v,m){const e=a("ApiSandbox");return o(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[i("查询微信朋友圈数据"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 微信管理"),d("span",null,"采集日期 2026-11-26")],-1)),r(e),t[2]||(t[2]=p(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/wechat/queryMoments</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>10次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>获取微信朋友圈数据接口</p><p>说明：</p><p>1、发送开始时间、结束时间同时为空时，默认返回最近7天朋友圈数据；</p><p>2、填写起止时间查询时，时间跨度最大不能超过1个月；</p><p>3、当前支持获取的朋友圈类型：1=图文，2=纯文本，3=链接，15=视频，28=视频号；</p><p>4、仅能查询入参wechatId账号自身发布的朋友圈，无法查询好友朋友圈。</p><p>⚠️注意控制调用频率，以免触发平台安全机制，导致接口封禁，影响业务正常使用。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>wechatId</td><td>String</td><td>200</td><td><span>是</span></td><td>demo-record-1098</td><td>微信ID</td></tr><tr><td>startTime</td><td>String</td><td>20</td><td>否</td><td>2024-01-01 00:00:00</td><td>开始时间，默认7天前，格式: yyyy-MM-dd HH:mm:ss</td></tr><tr><td>endTime</td><td>String</td><td>20</td><td>否</td><td>2024-01-07 23:59:59</td><td>结束时间，默认当前时间，格式: yyyy-MM-dd HH:mm:ss</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;wechatId&quot;: &quot;demo-record-1098&quot;,
  &quot;startTime&quot;: &quot;2024-01-01 00:00:00&quot;,
  &quot;endTime&quot;: &quot;2024-01-07 23:59:59&quot;
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>data</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>[...]</td><td>朋友圈数据列表（WeChatMoment）</td></tr><tr><td><span></span>createTime</td><td>String</td><td>20</td><td>否</td><td>2024-01-01 12:00:00</td><td>发布时间，格式: yyyy-MM-dd HH:mm:ss</td></tr><tr><td><span></span>snsId</td><td>String</td><td>100</td><td>否</td><td>sns_001</td><td>朋友圈ID</td></tr><tr><td><span></span>type</td><td>String</td><td>10</td><td>否</td><td>1</td><td>类型：1-文字+图片、2-纯文字、3-链接、15-小视频、28-其他</td></tr><tr><td><span></span>content</td><td>String</td><td>5000</td><td>否</td><td>今天天气真好</td><td>文本内容</td></tr><tr><td><span></span>title</td><td>String</td><td>500</td><td>否</td><td>分享链接标题</td><td>链接内容标题（type=3时有值）</td></tr><tr><td><span></span>urls</td><td>Array&lt;String&gt;</td><td>-</td><td>否</td><td>[&quot;https://example.invalid/resource...&quot;]</td><td>多媒体内容URL列表（图片/视频）</td></tr><tr><td><span></span>praiseNum</td><td>Number</td><td>10</td><td>否</td><td>5</td><td>点赞数</td></tr><tr><td><span></span>commentNum</td><td>Number</td><td>10</td><td>否</td><td>3</td><td>评论数</td></tr><tr><td><span></span>saleNickName</td><td>String</td><td>100</td><td>否</td><td>销售小张</td><td>微信昵称</td></tr><tr><td><span></span>wechatId</td><td>String</td><td>200</td><td>否</td><td>demo-record-1098</td><td>微信ID</td></tr><tr><td><span></span>saleAlias</td><td>String</td><td>32</td><td>否</td><td>zhangsan_wx</td><td>微信号</td></tr><tr><td><span></span>headImageUrl</td><td>String</td><td>500</td><td>否</td><td>https://example.invalid/resource...</td><td>头像地址</td></tr><tr><td><span></span>startTime</td><td>String</td><td>20</td><td>否</td><td>2024-01-01 00:00:00</td><td>请求的开始时间</td></tr><tr><td><span></span>endTime</td><td>String</td><td>20</td><td>否</td><td>2024-01-07 23:59:59</td><td>请求的结束时间</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;查询成功&quot;,
  &quot;body&quot;: {
    &quot;data&quot;: [
      {
        &quot;createTime&quot;: &quot;2024-01-01 12:00:00&quot;,
        &quot;snsId&quot;: &quot;sns_001&quot;,
        &quot;type&quot;: &quot;1&quot;,
        &quot;content&quot;: &quot;今天天气真好&quot;,
        &quot;title&quot;: &quot;分享链接标题&quot;,
        &quot;urls&quot;: [
          &quot;https://example.invalid/resource...&quot;
        ],
        &quot;praiseNum&quot;: 5,
        &quot;commentNum&quot;: 3
      }
    ],
    &quot;saleNickName&quot;: &quot;销售小张&quot;,
    &quot;wechatId&quot;: &quot;demo-record-1098&quot;,
    &quot;saleAlias&quot;: &quot;zhangsan_wx&quot;,
    &quot;headImageUrl&quot;: &quot;https://example.invalid/resource...&quot;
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
PLAIN=&#39;{&quot;wechatId&quot;:&quot;demo-record-1098&quot;,&quot;startTime&quot;:&quot;2024-01-01 00:00:00&quot;,&quot;endTime&quot;:&quot;2024-01-07 23:59:59&quot;}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/wechat/queryMoments&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const b=n(u,[["render",c]]);export{S as __pageData,b as default};
