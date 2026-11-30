import{_ as e,C as o,o as a,c as s,j as d,a as i,E as r,a5 as p}from"./chunks/framework.BCVhNqiI.js";const b=JSON.parse('{"title":"获取群发助手消息数据","description":"微信管理","frontmatter":{"title":"获取群发助手消息数据","description":"微信管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/wechat/getMassMessages","contentType":"application/json","request":"{\\n  \\"month\\": \\"202211\\",\\n  \\"id\\": 1028,\\n  \\"size\\": 20\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"查询成功\\",\\n  \\"body\\": [\\n    {\\n      \\"id\\": 1080,\\n      \\"msgId\\": 20001,\\n      \\"month\\": 202211,\\n      \\"companyCode\\": \\"COMPANY001\\",\\n      \\"wxId\\": \\"demo-record-1091\\",\\n      \\"createTime\\": 1667308800000,\\n      \\"content\\": \\"这是一条模拟消息。\\",\\n      \\"thumbFileName\\": \\"product.jpg\\",\\n      \\"talkerList\\": \\"wxid_xxx,wxid_yyy\\",\\n      \\"talkerCount\\": 2,\\n      \\"msgType\\": 1,\\n      \\"dataLen\\": 1024,\\n      \\"version\\": 1667308800000,\\n      \\"updateTime\\": 1667395200000\\n    }\\n  ]\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/197.md","filePath":"reference/197.md"}'),u={name:"reference/197.md"};function c(q,t,h,v,l,m){const n=o("ApiSandbox");return a(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[i("获取群发助手消息数据"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 微信管理"),d("span",null,"采集日期 2026-11-26")],-1)),r(n),t[2]||(t[2]=p(`<div class="source-content"><div><div><div></div><div><span>高级版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/wechat/getMassMessages</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>12次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>获取群发助手消息数据接口。根据条件获取群发助手消息数据。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>month</td><td>String</td><td>6</td><td><span>是</span></td><td>&quot;202211&quot;</td><td>查询月份，格式 yyyyMM（不含分隔符），Javadoc 标选填实为必填</td></tr><tr><td>id</td><td>Number</td><td>20</td><td>否</td><td>1028</td><td>游标分页偏移，首次查询不传</td></tr><tr><td>size</td><td>Number</td><td>10</td><td><span>是</span></td><td>20</td><td>每页大小，最大值 1000，Javadoc 标选填实为必填</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;month&quot;: &quot;202211&quot;,
  &quot;id&quot;: 1028,
  &quot;size&quot;: 20
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>id</td><td>Number</td><td>20</td><td>否</td><td>1080</td><td>主键 ID（仅 MySQL 路径返回，MongoDB 路径不返回）</td></tr><tr><td>msgId</td><td>Number</td><td>20</td><td><span>是</span></td><td>20001</td><td>消息 ID</td></tr><tr><td>month</td><td>Number</td><td>6</td><td>否</td><td>202211</td><td>月份 yyyyMM（仅 MySQL 路径返回，MongoDB 路径不返回）</td></tr><tr><td>companyCode</td><td>String</td><td>50</td><td><span>是</span></td><td>&quot;COMPANY001&quot;</td><td>公司码</td></tr><tr><td>wxId</td><td>String</td><td>50</td><td><span>是</span></td><td>&quot;wxid_abc123&quot;</td><td>微信 ID</td></tr><tr><td>createTime</td><td>Number</td><td>13</td><td><span>是</span></td><td>1667308800000</td><td>消息发送时间戳（毫秒）</td></tr><tr><td>content</td><td>String</td><td>500</td><td><span>是</span></td><td>这是一条模拟消息。</td><td>消息内容</td></tr><tr><td>thumbFileName</td><td>String</td><td>255</td><td>否</td><td>&quot;product.jpg&quot;</td><td>缩略文件名</td></tr><tr><td>talkerList</td><td>String</td><td>500</td><td><span>是</span></td><td>&quot;wxid_xxx,wxid_yyy&quot;</td><td>群发好友 ID，逗号分隔</td></tr><tr><td>talkerCount</td><td>Number</td><td>10</td><td><span>是</span></td><td>2</td><td>发送对象数量</td></tr><tr><td>msgType</td><td>Number</td><td>2</td><td><span>是</span></td><td>1</td><td>消息类型：1-文本 3-图片 34-语音 43-视频</td></tr><tr><td>dataLen</td><td>Number</td><td>20</td><td><span>是</span></td><td>1024</td><td>消息数据大小（字节）</td></tr><tr><td>version</td><td>Number</td><td>13</td><td><span>是</span></td><td>1667308800000</td><td>入库时间戳（毫秒）</td></tr><tr><td>updateTime</td><td>Number</td><td>13</td><td><span>是</span></td><td>1667395200000</td><td>更新时间戳（毫秒）</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;查询成功&quot;,
  &quot;body&quot;: [
    {
      &quot;id&quot;: 1080,
      &quot;msgId&quot;: 20001,
      &quot;month&quot;: 202211,
      &quot;companyCode&quot;: &quot;COMPANY001&quot;,
      &quot;wxId&quot;: &quot;demo-record-1091&quot;,
      &quot;createTime&quot;: 1667308800000,
      &quot;content&quot;: &quot;这是一条模拟消息。&quot;,
      &quot;thumbFileName&quot;: &quot;product.jpg&quot;,
      &quot;talkerList&quot;: &quot;wxid_xxx,wxid_yyy&quot;,
      &quot;talkerCount&quot;: 2,
      &quot;msgType&quot;: 1,
      &quot;dataLen&quot;: 1024,
      &quot;version&quot;: 1667308800000,
      &quot;updateTime&quot;: 1667395200000
    }
  ]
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
PLAIN=&#39;{&quot;month&quot;:&quot;202211&quot;,&quot;id&quot;:1028,&quot;size&quot;:20}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/wechat/getMassMessages&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const _=e(u,[["render",c]]);export{b as __pageData,_ as default};
