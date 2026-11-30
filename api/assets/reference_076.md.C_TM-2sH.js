import{_ as n,C as e,o as a,c as s,j as d,a as r,E as u,a5 as i}from"./chunks/framework.BCVhNqiI.js";const y=JSON.parse('{"title":"更新客户关联联系人","description":"客户管理","frontmatter":{"title":"更新客户关联联系人","description":"客户管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/customer/updateRelationContacts","contentType":"application/json","request":"[\\n  {\\n    \\"customerId\\": \\"demo-record-1025\\",\\n    \\"relationId\\": \\"rel_001\\",\\n    \\"name\\": \\"张三\\",\\n    \\"phone\\": \\"13800000000\\",\\n    \\"company\\": \\"腾讯科技\\",\\n    \\"position\\": \\"产品经理\\",\\n    \\"gender\\": \\"男\\",\\n    \\"birthday\\": \\"1990-01-01\\",\\n    \\"telephone\\": \\"010-12345678\\",\\n    \\"qq\\": \\"1042\\",\\n    \\"wechat\\": \\"demo-record-1043\\",\\n    \\"address\\": \\"示例地址\\",\\n    \\"email\\": \\"user@example.invalid\\",\\n    \\"customFieldValues\\": [\\n      {\\n        \\"id\\": 1004,\\n        \\"values\\": [\\n          \\"[\\\\\\"选项A\\\\\\"]\\"\\n        ],\\n        \\"text\\": \\"备注文本\\",\\n        \\"fieldType\\": 1,\\n        \\"multiContacts\\": [\\n          {}\\n        ]\\n      }\\n    ]\\n  }\\n]","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"success\\",\\n  \\"body\\": {\\n    \\"successList\\": [\\n      {\\n        \\"customerId\\": \\"demo-record-1025\\",\\n        \\"relationId\\": \\"rel_101\\",\\n        \\"phone\\": \\"13800000000\\"\\n      }\\n    ],\\n    \\"failedList\\": [\\n      {\\n        \\"customerId\\": \\"demo-record-1044\\",\\n        \\"phone\\": \\"13800000000\\",\\n        \\"failMessage\\": \\"客户id不存在\\"\\n      }\\n    ]\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/076.md","filePath":"reference/076.md"}'),p={name:"reference/076.md"};function q(c,t,l,h,v,m){const o=e("ApiSandbox");return a(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[r("更新客户关联联系人"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 客户管理"),d("span",null,"采集日期 2026-11-26")],-1)),u(o),t[2]||(t[2]=i(`<div class="source-content"><div><div><div></div><div><span>高级版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/customer/updateRelationContacts</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>20次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>更新指定客户的关联联系人信息，支持批量传入。</p></div></section><section><h2 id="section-3">请求参数（数组元素）<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><span></span><div><div>请求体为对象数组（List），以下为每个数组元素的字段定义</div></div></div><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>customerId</td><td>String</td><td>64</td><td><span>是</span></td><td>demo-record-1025</td><td>对方客户ID（partnerId），用于定位目标客户</td></tr><tr><td><span></span>relationId</td><td>String</td><td>34</td><td><span>是</span></td><td>rel_001</td><td>关联联系人ID，必填，指定要更新的联系人</td></tr><tr><td><span></span>name</td><td>String</td><td>500</td><td><span>是</span></td><td>张三</td><td>联系人姓名</td></tr><tr><td><span></span>phone</td><td>String</td><td>20</td><td><span>是</span></td><td>13800000000</td><td>关联的联系人手机号（同一客户下联系人的手机号唯一）</td></tr><tr><td><span></span>company</td><td>String</td><td>500</td><td>否</td><td>腾讯科技</td><td>公司名称</td></tr><tr><td><span></span>position</td><td>String</td><td>255</td><td>否</td><td>产品经理</td><td>职位</td></tr><tr><td><span></span>gender</td><td>String</td><td>10</td><td>否</td><td>男</td><td>性别</td></tr><tr><td><span></span>birthday</td><td>String</td><td>100</td><td>否</td><td>1990-01-01</td><td>生日</td></tr><tr><td><span></span>telephone</td><td>String</td><td>20</td><td>否</td><td>010-12345678</td><td>座机号码</td></tr><tr><td><span></span>qq</td><td>String</td><td>32</td><td>否</td><td>1042</td><td>QQ号</td></tr><tr><td><span></span>wechat</td><td>String</td><td>128</td><td>否</td><td>demo-record-1043</td><td>微信号</td></tr><tr><td><span></span>address</td><td>String</td><td>100</td><td>否</td><td>示例地址</td><td>地址</td></tr><tr><td><span></span>email</td><td>String</td><td>150</td><td>否</td><td>user@example.invalid</td><td>邮箱</td></tr><tr><td><span></span>customFieldValues</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>自定义字段值列表</td></tr><tr><td><span></span>id</td><td>Number</td><td>20</td><td>否</td><td>1004</td><td>自定义字段ID</td></tr><tr><td><span></span>values</td><td>Array&lt;String&gt;</td><td>-</td><td>否</td><td>[&quot;选项A&quot;]</td><td>字段值（单选/多选类型使用）</td></tr><tr><td><span></span>text</td><td>String</td><td>500</td><td>否</td><td>备注文本</td><td>文本值（文本类型字段使用）</td></tr><tr><td><span></span>fieldType</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>字段类型：1-文本，2-单选，3-多选，4-日期等</td></tr><tr><td><span></span>multiContacts</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>其他联系人类型数据，当fieldType=6 既其他联系方式类型时，传此参数</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON（数组）<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>[
  {
    &quot;customerId&quot;: &quot;demo-record-1025&quot;,
    &quot;relationId&quot;: &quot;rel_001&quot;,
    &quot;name&quot;: &quot;张三&quot;,
    &quot;phone&quot;: &quot;13800000000&quot;,
    &quot;company&quot;: &quot;腾讯科技&quot;,
    &quot;position&quot;: &quot;产品经理&quot;,
    &quot;gender&quot;: &quot;男&quot;,
    &quot;birthday&quot;: &quot;1990-01-01&quot;,
    &quot;telephone&quot;: &quot;010-12345678&quot;,
    &quot;qq&quot;: &quot;1042&quot;,
    &quot;wechat&quot;: &quot;demo-record-1043&quot;,
    &quot;address&quot;: &quot;示例地址&quot;,
    &quot;email&quot;: &quot;user@example.invalid&quot;,
    &quot;customFieldValues&quot;: [
      {
        &quot;id&quot;: 1004,
        &quot;values&quot;: [
          &quot;[\\&quot;选项A\\&quot;]&quot;
        ],
        &quot;text&quot;: &quot;备注文本&quot;,
        &quot;fieldType&quot;: 1,
        &quot;multiContacts&quot;: [
          {}
        ]
      }
    ]
  }
]</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>successList</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>成功更新的关联联系人列表</td></tr><tr><td><span></span>customerId</td><td>String</td><td>64</td><td>否</td><td>demo-record-1025</td><td>客户ID</td></tr><tr><td><span></span>relationId</td><td>String</td><td>34</td><td>否</td><td>rel_101</td><td>关联联系人ID</td></tr><tr><td><span></span>phone</td><td>String</td><td>20</td><td>否</td><td>13800000000</td><td>手机号</td></tr><tr><td><span></span>failedList</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>更新失败的关联联系人列表</td></tr><tr><td><span></span>customerId</td><td>String</td><td>64</td><td>否</td><td>demo-record-1044</td><td>客户ID（失败时为请求中传入的原始值）</td></tr><tr><td><span></span>phone</td><td>String</td><td>20</td><td>否</td><td>13800000000</td><td>手机号</td></tr><tr><td><span></span>failMessage</td><td>String</td><td>200</td><td>否</td><td>客户id不存在</td><td>失败原因</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;success&quot;,
  &quot;body&quot;: {
    &quot;successList&quot;: [
      {
        &quot;customerId&quot;: &quot;demo-record-1025&quot;,
        &quot;relationId&quot;: &quot;rel_101&quot;,
        &quot;phone&quot;: &quot;13800000000&quot;
      }
    ],
    &quot;failedList&quot;: [
      {
        &quot;customerId&quot;: &quot;demo-record-1044&quot;,
        &quot;phone&quot;: &quot;13800000000&quot;,
        &quot;failMessage&quot;: &quot;客户id不存在&quot;
      }
    ]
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
PLAIN=&#39;[{&quot;customerId&quot;:&quot;demo-record-1025&quot;,&quot;relationId&quot;:&quot;rel_001&quot;,&quot;name&quot;:&quot;张三&quot;,&quot;phone&quot;:&quot;[手机号已脱敏]&quot;,&quot;company&quot;:&quot;腾讯科技&quot;,&quot;position&quot;:&quot;产品经理&quot;,&quot;gender&quot;:&quot;男&quot;,&quot;birthday&quot;:&quot;1990-01-01&quot;,&quot;telephone&quot;:&quot;010-12345678&quot;,&quot;qq&quot;:&quot;1042&quot;,&quot;wechat&quot;:&quot;demo-record-1043&quot;,&quot;address&quot;:&quot;示例地址&quot;,&quot;email&quot;:&quot;user@example.invalid&quot;,&quot;customFieldValues&quot;:[{&quot;id&quot;:1004,&quot;values&quot;:[&quot;[\\&quot;选项A\\&quot;]&quot;],&quot;text&quot;:&quot;备注文本&quot;,&quot;fieldType&quot;:1,&quot;multiContacts&quot;:[{}]}]}]&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/customer/updateRelationContacts&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const b=n(p,[["render",q]]);export{y as __pageData,b as default};
