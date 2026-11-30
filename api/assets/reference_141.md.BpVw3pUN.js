import{_ as a,C as s,o as p,c as e,j as d,a as o,E as i,a5 as r}from"./chunks/framework.BCVhNqiI.js";const y=JSON.parse('{"title":"坐席列表查询","description":"双向外呼管理","frontmatter":{"title":"坐席列表查询","description":"双向外呼管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/callproxy/seatList","contentType":"application/json","request":"{\\n  \\"companyCode\\": \\"company001\\",\\n  \\"isAxb\\": 1,\\n  \\"page\\": 1,\\n  \\"pageSize\\": 10\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"操作成功\\",\\n  \\"body\\": {\\n    \\"result\\": {\\n      \\"total\\": 1,\\n      \\"pageNum\\": 1,\\n      \\"pageSize\\": 1,\\n      \\"isFirstPage\\": true,\\n      \\"isLastPage\\": true,\\n      \\"list\\": [\\n        {\\n          \\"id\\": 1,\\n          \\"sumBillMin\\": 30,\\n          \\"priceType\\": 1,\\n          \\"comboPrice\\": 10,\\n          \\"comboDuration\\": 500,\\n          \\"createTime\\": \\"1721958756070\\",\\n          \\"bindPhone\\": \\"13800000000\\",\\n          \\"bindStatus\\": 1,\\n          \\"userId\\": 1071,\\n          \\"departmentName\\": \\"测试部\\",\\n          \\"userName\\": \\"示例人员\\",\\n          \\"telx\\": \\"1111\\",\\n          \\"companyCode\\": \\"yunkecn\\",\\n          \\"channelType\\": 1\\n        }\\n      ]\\n    }\\n  }\\n}","failure":"{\\n  \\"code\\": 400,\\n  \\"message\\": \\"<error message>\\"\\n}"}},"headers":[],"relativePath":"reference/141.md","filePath":"reference/141.md"}'),u={name:"reference/141.md"};function c(q,t,h,l,v,m){const n=s("ApiSandbox");return p(),e("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[o("坐席列表查询"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 双向外呼管理"),d("span",null,"采集日期 2026-11-26")],-1)),i(n),t[2]||(t[2]=r(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/callproxy/seatList</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>无限制</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>坐席列表查询接口</p><p>用于查询支持中转外呼、双向外呼的坐席列表。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>companyCode</td><td>String</td><td>50</td><td><span>是</span></td><td>company001</td><td>企业编码（V3 自动追加&quot;@private&quot;）</td></tr><tr><td>isAxb</td><td>Number</td><td>3</td><td><span>是</span></td><td>1</td><td>外呼方式（1=双向外呼，2=中转外呼）</td></tr><tr><td>page</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>页码</td></tr><tr><td>pageSize</td><td>Number</td><td>10</td><td>否</td><td>10</td><td>每页数量</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;companyCode&quot;</span>: <span>&quot;company001&quot;</span><span>,</span>
  <span>&quot;isAxb&quot;</span>: <span>1</span><span>,</span>
  <span>&quot;page&quot;</span>: <span>1</span><span>,</span>
  <span>&quot;pageSize&quot;</span>: <span>10</span>
<span>}</span></pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>result</td><td>Object</td><td>-</td><td><span>是</span></td><td>{...}</td><td>分页及坐席核心信息</td></tr><tr><td><span></span>total</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>坐席数据总条数</td></tr><tr><td><span></span>pageNum</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>当前页码</td></tr><tr><td><span></span>pageSize</td><td>Number</td><td>10</td><td><span>是</span></td><td>1</td><td>每页条数</td></tr><tr><td><span></span>isFirstPage</td><td>Boolean</td><td>-</td><td>否</td><td>true</td><td>是否为第一页</td></tr><tr><td><span></span>isLastPage</td><td>Boolean</td><td>-</td><td>否</td><td>true</td><td>是否为最后一页</td></tr><tr><td><span></span>list</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>坐席列表数据集合</td></tr><tr><td><span></span>id</td><td>Number</td><td>20</td><td><span>是</span></td><td>1</td><td>坐席绑定表主键</td></tr><tr><td><span></span>sumBillMin</td><td>Number</td><td>10</td><td><span>是</span></td><td>30</td><td>通话总时长（单位分钟）</td></tr><tr><td><span></span>priceType</td><td>Number</td><td>3</td><td><span>是</span></td><td>1</td><td>套餐类型</td></tr><tr><td><span></span>comboPrice</td><td>Number</td><td>10</td><td><span>是</span></td><td>10</td><td>套餐单价</td></tr><tr><td><span></span>comboDuration</td><td>Number</td><td>10</td><td><span>是</span></td><td>500</td><td>套餐时长</td></tr><tr><td><span></span>createTime</td><td>String</td><td>20</td><td><span>是</span></td><td>2024-07-26 10:32:36</td><td>创建时间</td></tr><tr><td><span></span>bindPhone</td><td>String</td><td>100</td><td><span>是</span></td><td>13800000000</td><td>绑定的手机号</td></tr><tr><td><span></span>bindStatus</td><td>Number</td><td>3</td><td><span>是</span></td><td>1</td><td>绑定状态：0-绑定、1-解绑</td></tr><tr><td><span></span>userId</td><td>String</td><td>64</td><td><span>是</span></td><td>1014</td><td>用户id</td></tr><tr><td><span></span>departmentName</td><td>String</td><td>50</td><td><span>是</span></td><td>测试部</td><td>部门名称</td></tr><tr><td><span></span>userName</td><td>String</td><td>50</td><td><span>是</span></td><td>示例人员</td><td>用户名称</td></tr><tr><td><span></span>telx</td><td>String</td><td>255</td><td><span>是</span></td><td>1111</td><td>axb小号</td></tr><tr><td><span></span>companyCode</td><td>String</td><td>255</td><td><span>是</span></td><td>yunkecn</td><td>企业码</td></tr><tr><td><span></span>channelType</td><td>Number</td><td>3</td><td><span>是</span></td><td>4</td><td>线路渠道编号</td></tr><tr><td><span></span>bindCount</td><td>Number</td><td>3</td><td><span>是</span></td><td>1</td><td>绑定次数</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;操作成功&quot;,
  &quot;body&quot;: {
    &quot;result&quot;: {
      &quot;total&quot;: 1,
      &quot;pageNum&quot;: 1,
      &quot;pageSize&quot;: 1,
      &quot;isFirstPage&quot;: true,
      &quot;isLastPage&quot;: true,
      &quot;list&quot;: [
        {
          &quot;id&quot;: 1,
          &quot;sumBillMin&quot;: 30,
          &quot;priceType&quot;: 1,
          &quot;comboPrice&quot;: 10,
          &quot;comboDuration&quot;: 500,
          &quot;createTime&quot;: &quot;1721958756070&quot;,
          &quot;bindPhone&quot;: &quot;13800000000&quot;,
          &quot;bindStatus&quot;: 1,
          &quot;userId&quot;: 1071,
          &quot;departmentName&quot;: &quot;测试部&quot;,
          &quot;userName&quot;: &quot;示例人员&quot;,
          &quot;telx&quot;: &quot;1111&quot;,
          &quot;companyCode&quot;: &quot;yunkecn&quot;,
          &quot;channelType&quot;: 1
        }
      ]
    }
  }
}</pre></div></div><div><div><span></span>失败响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>400</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;&lt;error message&gt;&quot;</span>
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
PLAIN=<span>&#39;{&quot;companyCode&quot;:&quot;company001&quot;,&quot;isAxb&quot;:1,&quot;page&quot;:1,&quot;pageSize&quot;:10}&#39;</span>
CIPHER=$(printf <span>&#39;%s&#39;</span> <span>&quot;$PLAIN&quot;</span> | openssl enc -aes-128-ecb <span>-K</span> <span>&quot;$AES_KEY&quot;</span> -nosalt | base64 | tr <span>-d</span> <span>&#39;\\n&#39;</span> | tr <span>&#39;+/&#39;</span> <span>&#39;-_&#39;</span> | tr <span>-d</span> <span>&#39;=&#39;</span>)
BODY=<span>&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;</span>

curl <span>-X</span> POST <span>&#39;https://open2.yunkecn.com/open/v3/callproxy/seatList&#39;</span> <span>\\</span>
  <span>-H</span> <span>&quot;X-Request-Encrypted: true&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;company: \${COMPANY_CODE}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;userId: \${USER_ID}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;timestamp: \${TIMESTAMP}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;sign: \${SIGN}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;Content-Type: application/json&quot;</span> <span>\\</span>
  <span>-d</span> <span>&quot;$BODY&quot;</span></pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const S=a(u,[["render",c]]);export{y as __pageData,S as default};
