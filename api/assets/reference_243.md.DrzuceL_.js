import{_ as n,C as e,o as a,c as s,j as d,a as i,E as p,a5 as r}from"./chunks/framework.BCVhNqiI.js";const S=JSON.parse('{"title":"抖音-新建发短视频任务","description":"微小助营销管理","frontmatter":{"title":"抖音-新建发短视频任务","description":"微小助营销管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/wxz/task/dy/createVideoTask","contentType":"application/json","request":"{\\n  \\"taskName\\": \\"抖音短视频发布任务\\",\\n  \\"doMansElement\\": [\\n    {\\n      \\"id\\": \\"demo-record-1130\\",\\n      \\"isDept\\": \\"false\\",\\n      \\"name\\": \\"张三\\"\\n    }\\n  ],\\n  \\"materialSource\\": \\"1\\",\\n  \\"content\\": \\"https://example.invalid/sample.mp4\\",\\n  \\"copyType\\": 1,\\n  \\"taskKey\\": \\"demo-record-1131\\",\\n  \\"infos\\": [\\n    {\\n      \\"remark\\": \\"今天天气真好\\",\\n      \\"topic\\": \\"#日常 #生活\\",\\n      \\"url\\": \\"https://example.invalid/resource\\",\\n      \\"title\\": \\"视频标题\\"\\n    }\\n  ],\\n  \\"tiktokVideoPromotionConfig\\": {\\n    \\"promotionType\\": 0,\\n    \\"promotionKeyword\\": \\"\\",\\n    \\"promotionTitle\\": \\"\\",\\n    \\"noPermissionAction\\": 2\\n  }\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"操作成功\\",\\n  \\"body\\": \\"a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6\\"\\n}","failure":"{\\n  \\"code\\": 400,\\n  \\"message\\": \\"<error message>\\"\\n}"}},"headers":[],"relativePath":"reference/243.md","filePath":"reference/243.md"}'),u={name:"reference/243.md"};function q(c,t,l,m,v,h){const o=e("ApiSandbox");return a(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[i("抖音-新建发短视频任务"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 微小助营销管理"),d("span",null,"采集日期 2026-11-26")],-1)),p(o),t[2]||(t[2]=r(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/wxz/task/dy/createVideoTask</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>20次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>抖音-新建发短视频任务接口</p><p>用于创建抖音短视频发布任务。</p><p>⚠️注意控制调用频率，以免触发平台安全机制，导致接口封禁，影响业务正常使用。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>taskName</td><td>String</td><td>50</td><td><span>是</span></td><td>抖音短视频发布任务</td><td>任务名称</td></tr><tr><td><span></span>doMansElement</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>[...]</td><td>执行人列表</td></tr><tr><td><span></span>id</td><td>String</td><td>64</td><td><span>是</span></td><td>demo-record-1130</td><td>部门ID或用户ID</td></tr><tr><td><span></span>isDept</td><td>String</td><td>10</td><td><span>是</span></td><td>false</td><td>是否为部门（true/false）</td></tr><tr><td><span></span>name</td><td>String</td><td>50</td><td><span>是</span></td><td>张三</td><td>执行人名称</td></tr><tr><td><span></span>materialSource</td><td>String</td><td>3</td><td>否</td><td>1</td><td>素材来源（1-新建，2-素材库），默认1</td></tr><tr><td><span></span>content</td><td>String</td><td>500</td><td><span>是</span></td><td>https://example.invalid/sample.mp4</td><td>视频URL</td></tr><tr><td><span></span>copyType</td><td>Number</td><td>3</td><td><span>是</span></td><td>1</td><td>文案类型（1-AI生成，2-手动输入，3-导入）</td></tr><tr><td><span></span>taskKey</td><td>String</td><td>32</td><td>否</td><td>demo-record-1131</td><td>任务key（copyType=3导入时必填，关联已有任务）</td></tr><tr><td><span></span>infos</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>任务用户信息（copyType=2手动输入文案时使用）</td></tr><tr><td><span></span>remark</td><td>String</td><td>500</td><td>否</td><td>今天天气真好</td><td>文案内容</td></tr><tr><td><span></span>topic</td><td>String</td><td>100</td><td>否</td><td>#日常 #生活</td><td>话题</td></tr><tr><td><span></span>url</td><td>String</td><td>500</td><td>否</td><td>https://example.invalid/resource</td><td>链接</td></tr><tr><td><span></span>title</td><td>String</td><td>200</td><td>否</td><td>视频标题</td><td>标题</td></tr><tr><td><span></span>tiktokVideoPromotionConfig</td><td>Object</td><td>-</td><td>否</td><td>-</td><td>抖音短视频推广服务</td></tr><tr><td><span></span>promotionType</td><td>Number</td><td>10</td><td>否</td><td>-</td><td>推广类型：0不添加推广 1门店推广 2商品推广 3团购</td></tr><tr><td><span></span>promotionKeyword</td><td>String</td><td>100</td><td>否</td><td>-</td><td>推广搜索词（门店/ 商品/ 团购名称，type≠0时必填）</td></tr><tr><td><span></span>promotionTitle</td><td>String</td><td>100</td><td>否</td><td>-</td><td>推广标题（选填，为空取第一个可用标题；填写须匹配抖音侧推广标题）</td></tr><tr><td><span></span>noPermissionAction</td><td>Number</td><td>10</td><td>否</td><td>-</td><td>无推广权限账号处理：1仍发布视频 2不发布视频</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;taskName&quot;: &quot;抖音短视频发布任务&quot;,
  &quot;doMansElement&quot;: [
    {
      &quot;id&quot;: &quot;demo-record-1130&quot;,
      &quot;isDept&quot;: &quot;false&quot;,
      &quot;name&quot;: &quot;张三&quot;
    }
  ],
  &quot;materialSource&quot;: &quot;1&quot;,
  &quot;content&quot;: &quot;https://example.invalid/sample.mp4&quot;,
  &quot;copyType&quot;: 1,
  &quot;taskKey&quot;: &quot;demo-record-1131&quot;,
  &quot;infos&quot;: [
    {
      &quot;remark&quot;: &quot;今天天气真好&quot;,
      &quot;topic&quot;: &quot;#日常 #生活&quot;,
      &quot;url&quot;: &quot;https://example.invalid/resource&quot;,
      &quot;title&quot;: &quot;视频标题&quot;
    }
  ],
  &quot;tiktokVideoPromotionConfig&quot;: {
    &quot;promotionType&quot;: 0,
    &quot;promotionKeyword&quot;: &quot;&quot;,
    &quot;promotionTitle&quot;: &quot;&quot;,
    &quot;noPermissionAction&quot;: 2
  }
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 基础类型<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><span></span><div><div>body 为 String 基础类型</div><div>示例值：a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6</div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>200</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;操作成功&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>&quot;a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6&quot;</span>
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
PLAIN=&#39;{&quot;taskName&quot;:&quot;抖音短视频发布任务&quot;,&quot;doMansElement&quot;:[{&quot;id&quot;:&quot;demo-record-1130&quot;,&quot;isDept&quot;:&quot;false&quot;,&quot;name&quot;:&quot;张三&quot;}],&quot;materialSource&quot;:&quot;1&quot;,&quot;content&quot;:&quot;https://example.invalid/sample.mp4&quot;,&quot;copyType&quot;:1,&quot;taskKey&quot;:&quot;demo-record-1131&quot;,&quot;infos&quot;:[{&quot;remark&quot;:&quot;今天天气真好&quot;,&quot;topic&quot;:&quot;#日常 #生活&quot;,&quot;url&quot;:&quot;https://example.invalid/resource&quot;,&quot;title&quot;:&quot;视频标题&quot;}],&quot;tiktokVideoPromotionConfig&quot;:{&quot;promotionType&quot;:0,&quot;promotionKeyword&quot;:&quot;&quot;,&quot;promotionTitle&quot;:&quot;&quot;,&quot;noPermissionAction&quot;:2}}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/wxz/task/dy/createVideoTask&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const b=n(u,[["render",q]]);export{S as __pageData,b as default};
