import{_ as s,C as e,o as a,c as o,j as d,a as p,E as r,a5 as i}from"./chunks/framework.BCVhNqiI.js";const S=JSON.parse('{"title":"批量添加订单","description":"内部订单管理","frontmatter":{"title":"批量添加订单","description":"内部订单管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/innerOrder/addOrder","contentType":"application/json","request":"[\\n  {\\n    \\"orderInfo\\": {\\n      \\"customerId\\": \\"00000000000000000000000000000493\\",\\n      \\"priceTotal\\": 100,\\n      \\"useExpress\\": 1\\n    },\\n    \\"products\\": [\\n      {\\n        \\"productId\\": 1001,\\n        \\"num\\": 2,\\n        \\"price\\": 50,\\n        \\"expressAddress\\": \\"北京市朝阳区xxx\\",\\n        \\"expressPhone\\": \\"13800000000\\",\\n        \\"expressUserName\\": \\"王五\\"\\n      }\\n    ],\\n    \\"fieldValues\\": [\\n      {\\n        \\"fieldId\\": 1,\\n        \\"type\\": 1,\\n        \\"fieldValue\\": \\"自定义值\\"\\n      }\\n    ]\\n  }\\n]","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"Success!\\",\\n  \\"body\\": [\\n    {\\n      \\"success\\": true,\\n      \\"message\\": \\"Success!\\"\\n    }\\n  ]\\n}","failure":"{\\n  \\"code\\": 400,\\n  \\"message\\": \\"批量新增订单数不能大于100\\"\\n}"}},"headers":[],"relativePath":"reference/321.md","filePath":"reference/321.md"}'),u={name:"reference/321.md"};function c(q,t,v,h,l,m){const n=e("ApiSandbox");return a(),o("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[p("批量添加订单"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 内部订单管理"),d("span",null,"采集日期 2026-11-26")],-1)),r(n),t[2]||(t[2]=i(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/innerOrder/addOrder</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>20次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>批量添加订单</p><p>新增内部订单接口</p><p>⚠️注意控制调用频率，以免触发平台安全机制，导致接口封禁，影响业务正常使用。</p></div></section><section><h2 id="section-3">请求参数（数组元素）<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><span></span><div><div>请求体为对象数组（List），以下为每个数组元素的字段定义</div></div></div><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>orderInfo</td><td>Object</td><td>-</td><td><span>是</span></td><td>{...}</td><td>订单基本信息</td></tr><tr><td><span></span>customerId</td><td>String</td><td>50</td><td><span>是</span></td><td>00000000000000000000000000000493</td><td>客户ID</td></tr><tr><td><span></span>priceTotal</td><td>Number</td><td>11</td><td><span>是</span></td><td>100.00</td><td>订单总价格，单位：元</td></tr><tr><td><span></span>useExpress</td><td>Number</td><td>2</td><td><span>是</span></td><td>1</td><td>是否需要发货：0-不需要，1-需要</td></tr><tr><td><span></span>products</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>[...]</td><td>选购的商品列表</td></tr><tr><td><span></span>productId</td><td>Number</td><td>10</td><td><span>是</span></td><td>1001</td><td>商品ID</td></tr><tr><td><span></span>num</td><td>Number</td><td>10</td><td><span>是</span></td><td>2</td><td>商品数量</td></tr><tr><td><span></span>price</td><td>Number</td><td>11</td><td><span>是</span></td><td>50.00</td><td>商品价格，单位：元</td></tr><tr><td><span></span>expressAddress</td><td>String</td><td>200</td><td>否</td><td>北京市朝阳区xxx</td><td>收货地址</td></tr><tr><td><span></span>expressPhone</td><td>String</td><td>20</td><td>否</td><td>13800000000</td><td>收货手机号</td></tr><tr><td><span></span>expressUserName</td><td>String</td><td>20</td><td>否</td><td>王五</td><td>收货人姓名</td></tr><tr><td><span></span>fieldValues</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>订单自定义字段值列表</td></tr><tr><td><span></span>fieldId</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>自定义字段ID</td></tr><tr><td><span></span>type</td><td>Number</td><td>2</td><td>否</td><td>1</td><td>字段类型：1-文本，2-附件，3-单选，4-多选</td></tr><tr><td><span></span>fieldValue</td><td>String</td><td>199</td><td>否</td><td>自定义值</td><td>自定义字段值</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON（数组）<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>[
  {
    &quot;orderInfo&quot;: {
      &quot;customerId&quot;: &quot;00000000000000000000000000000493&quot;,
      &quot;priceTotal&quot;: 100,
      &quot;useExpress&quot;: 1
    },
    &quot;products&quot;: [
      {
        &quot;productId&quot;: 1001,
        &quot;num&quot;: 2,
        &quot;price&quot;: 50,
        &quot;expressAddress&quot;: &quot;北京市朝阳区xxx&quot;,
        &quot;expressPhone&quot;: &quot;13800000000&quot;,
        &quot;expressUserName&quot;: &quot;王五&quot;
      }
    ],
    &quot;fieldValues&quot;: [
      {
        &quot;fieldId&quot;: 1,
        &quot;type&quot;: 1,
        &quot;fieldValue&quot;: &quot;自定义值&quot;
      }
    ]
  }
]</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>success</td><td>Boolean</td><td>-</td><td>否</td><td>true</td><td>本条订单是否创建成功</td></tr><tr><td>message</td><td>String</td><td>50</td><td>否</td><td>创建成功</td><td>本条订单结果说明</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>200</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;Success!&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>[</span>
    <span>{</span>
      <span>&quot;success&quot;</span>: <span>true</span><span>,</span>
      <span>&quot;message&quot;</span>: <span>&quot;Success!&quot;</span>
    <span>}</span>
  <span>]</span>
<span>}</span></pre></div></div><div><div><span></span>失败响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>400</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;批量新增订单数不能大于100&quot;</span>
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
PLAIN=&#39;[{&quot;orderInfo&quot;:{&quot;customerId&quot;:&quot;00000000000000000000000000000493&quot;,&quot;priceTotal&quot;:100,&quot;useExpress&quot;:1},&quot;products&quot;:[{&quot;productId&quot;:1001,&quot;num&quot;:2,&quot;price&quot;:50,&quot;expressAddress&quot;:&quot;北京市朝阳区xxx&quot;,&quot;expressPhone&quot;:&quot;13800000000&quot;,&quot;expressUserName&quot;:&quot;王五&quot;}],&quot;fieldValues&quot;:[{&quot;fieldId&quot;:1,&quot;type&quot;:1,&quot;fieldValue&quot;:&quot;自定义值&quot;}]}]&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/innerOrder/addOrder&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const f=s(u,[["render",c]]);export{S as __pageData,f as default};
