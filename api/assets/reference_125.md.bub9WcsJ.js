import{_ as o,C as n,o as a,c as s,j as d,a as i,E as r,a5 as p}from"./chunks/framework.BCVhNqiI.js";const y=JSON.parse('{"title":"AI外呼模型管理-可选音色列表","description":"AI话术2.0","frontmatter":{"title":"AI外呼模型管理-可选音色列表","description":"AI话术2.0","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/aiCallOut/phoneModel/voiceList","contentType":"application/json","request":"{\\n  \\"ownerType\\": 2,\\n  \\"ownerId\\": \\"demo-record-1026\\",\\n  \\"workModel\\": \\"doudou\\"\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"查询成功\\",\\n  \\"body\\": [\\n    {\\n      \\"voiceId\\": \\"speaker_001\\",\\n      \\"voiceName\\": \\"亲切女声\\",\\n      \\"targetModel\\": \\"qwen-tts\\",\\n      \\"isSys\\": true,\\n      \\"createTime\\": \\"2026-08-01 10:00:00\\",\\n      \\"audioUrl\\": \\"https://example.invalid/sample.mp3\\",\\n      \\"audioText\\": \\"训练音频对应文本\\",\\n      \\"remark\\": \\"客服专用音色\\",\\n      \\"creatorName\\": \\"张三\\",\\n      \\"expireTime\\": \\"2027-01-01 00:00:00\\",\\n      \\"availableTrainingTimes\\": 5\\n    }\\n  ]\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/125.md","filePath":"reference/125.md"}'),u={name:"reference/125.md"};function c(l,t,q,v,h,m){const e=n("ApiSandbox");return a(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[i("AI外呼模型管理-可选音色列表"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / AI外呼管理 / AI话术2.0"),d("span",null,"采集日期 2026-11-26")],-1)),r(e),t[2]||(t[2]=p(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/aiCallOut/phoneModel/voiceList</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>无限制</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><ul><li><p>按工作模型查询某归属层可选音色列表（系统音色+个人克隆音色，模型编码路由）。</p></li><li><p><code>workModel</code> 决定返回内容：按模型编码路由到对应音色库；无音色的模型（如 <code>local_script</code>）返回空列表。</p></li><li><p><code>ownerType=2</code> 时 <code>ownerId</code> 传外部员工ID，<code>ownerType=1</code> 时传外部部门ID。</p></li></ul><p><br></p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>ownerType</td><td>Number</td><td>1</td><td><span>是</span></td><td>2</td><td>归属类型：0=企业，1=部门，2=个人</td></tr><tr><td>ownerId</td><td>String</td><td>64</td><td><span>是</span></td><td>demo-record-1026</td><td>归属ID：企业记0/部门ID/用户ID；ownerType=2传外部员工ID，ownerType=1传外部部门ID</td></tr><tr><td>workModel</td><td>String</td><td>32</td><td><span>是</span></td><td>doudou</td><td>工作模型编码（workModelList接口返回的code）</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;ownerType&quot;: 2,
  &quot;ownerId&quot;: &quot;demo-record-1026&quot;,
  &quot;workModel&quot;: &quot;doudou&quot;
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>voiceId</td><td>String</td><td>128</td><td><span>是</span></td><td>speaker_001</td><td>音色主标识</td></tr><tr><td>voiceName</td><td>String</td><td>128</td><td><span>是</span></td><td>亲切女声</td><td>音色名称</td></tr><tr><td>targetModel</td><td>String</td><td>128</td><td>否</td><td>qwen-tts</td><td>驱动模型名称（千问特有）</td></tr><tr><td>isSys</td><td>Boolean</td><td>1</td><td><span>是</span></td><td>true</td><td>是否系统音色：true=系统预置音色，false=用户克隆音色</td></tr><tr><td>createTime</td><td>String</td><td>19</td><td>否</td><td>2026-08-01 10:00:00</td><td>创建时间（克隆音色），格式yyyy-MM-dd HH:mm:ss</td></tr><tr><td>audioUrl</td><td>String</td><td>1024</td><td>否</td><td>https://example.invalid/sample.mp3</td><td>训练音频URL（克隆音色，OSS签名URL）</td></tr><tr><td>audioText</td><td>String</td><td>512</td><td>否</td><td>训练音频对应文本</td><td>训练音频对应文本（克隆音色）</td></tr><tr><td>remark</td><td>String</td><td>128</td><td>否</td><td>客服专用音色</td><td>备注（企业克隆音）</td></tr><tr><td>creatorName</td><td>String</td><td>64</td><td>否</td><td>张三</td><td>创建人姓名（企业克隆音）</td></tr><tr><td>expireTime</td><td>String</td><td>19</td><td>否</td><td>2027-01-01 00:00:00</td><td>过期时间</td></tr><tr><td>availableTrainingTimes</td><td>Number</td><td>2</td><td>否</td><td>5</td><td>剩余克隆次数</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;查询成功&quot;,
  &quot;body&quot;: [
    {
      &quot;voiceId&quot;: &quot;speaker_001&quot;,
      &quot;voiceName&quot;: &quot;亲切女声&quot;,
      &quot;targetModel&quot;: &quot;qwen-tts&quot;,
      &quot;isSys&quot;: true,
      &quot;createTime&quot;: &quot;2026-08-01 10:00:00&quot;,
      &quot;audioUrl&quot;: &quot;https://example.invalid/sample.mp3&quot;,
      &quot;audioText&quot;: &quot;训练音频对应文本&quot;,
      &quot;remark&quot;: &quot;客服专用音色&quot;,
      &quot;creatorName&quot;: &quot;张三&quot;,
      &quot;expireTime&quot;: &quot;2027-01-01 00:00:00&quot;,
      &quot;availableTrainingTimes&quot;: 5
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
PLAIN=&#39;{&quot;ownerType&quot;:2,&quot;ownerId&quot;:&quot;demo-record-1026&quot;,&quot;workModel&quot;:&quot;doudou&quot;}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/aiCallOut/phoneModel/voiceList&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const b=o(u,[["render",c]]);export{y as __pageData,b as default};
