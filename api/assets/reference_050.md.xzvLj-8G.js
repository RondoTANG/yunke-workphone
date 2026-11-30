import{_ as n,C as e,o as a,c as s,j as d,a as u,E as r,a5 as i}from"./chunks/framework.BCVhNqiI.js";const g=JSON.parse('{"title":"更新客户","description":"客户管理","frontmatter":{"title":"更新客户","description":"客户管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/customer/update","contentType":"application/json","request":"[\\n  {\\n    \\"customerId\\": \\"demo-record-1025\\",\\n    \\"name\\": \\"李四\\",\\n    \\"phone\\": \\"13800000000\\",\\n    \\"userId\\": \\"demo-record-1026\\",\\n    \\"company\\": \\"新公司名\\",\\n    \\"position\\": \\"总监\\",\\n    \\"gender\\": \\"女\\",\\n    \\"birthday\\": \\"1990-01-01\\",\\n    \\"telephone\\": \\"010-12345678\\",\\n    \\"qq\\": \\"1014\\",\\n    \\"wechat\\": \\"demo-record-1029\\",\\n    \\"address\\": \\"示例地址\\",\\n    \\"email\\": \\"user@example.invalid\\",\\n    \\"remark\\": \\"已升职\\",\\n    \\"progress\\": 2,\\n    \\"nextContactTime\\": \\"2026-08-01 10:00:00\\",\\n    \\"region\\": \\"110000-110100-110105\\",\\n    \\"collaborators\\": [\\n      \\"[\\\\\\"user003\\\\\\"]\\"\\n    ],\\n    \\"customFieldValues\\": [\\n      {\\n        \\"id\\": 1028,\\n        \\"values\\": [\\n          \\"[\\\\\\"新值\\\\\\"]\\"\\n        ],\\n        \\"text\\": \\"更新后的文本\\",\\n        \\"fieldType\\": 6,\\n        \\"multiContacts\\": [\\n          {\\n            \\"optionId\\": \\"1\\",\\n            \\"optionName\\": \\"家庭\\",\\n            \\"optionText\\": \\"13800000000\\"\\n          }\\n        ]\\n      }\\n    ],\\n    \\"dataSource\\": \\"\\"\\n  }\\n]","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"finished\\",\\n  \\"body\\": {\\n    \\"90002\\": \\"手机号已存在\\",\\n    \\"90003\\": \\"跟进人id不存在\\"\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/050.md","filePath":"reference/050.md"}'),p={name:"reference/050.md"};function q(c,t,l,h,v,m){const o=e("ApiSandbox");return a(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[u("更新客户"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 客户管理"),d("span",null,"采集日期 2026-11-26")],-1)),r(o),t[2]||(t[2]=i(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/customer/update</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>1次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>根据客户ID更新客户信息。接口支持批量操作</p><p>执行规则：</p><p>1、customerId为空，不执行更新；</p><p>2、仅传入customerId，无其他修改字段，不执行更新；</p><p>3、customerId不存在，接口返回错误；</p><p>4、传入userId，但该用户不存在，接口返回错误。</p></div></section><section><h2 id="section-3">请求参数（数组元素）<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><span></span><div><div>请求体为对象数组（List），以下为每个数组元素的字段定义</div></div></div><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>customerId</td><td>String</td><td>64</td><td><span>是</span></td><td>demo-record-1025</td><td>对方客户ID，必填</td></tr><tr><td><span></span>name</td><td>String</td><td>500</td><td>否</td><td>李四</td><td>客户姓名</td></tr><tr><td><span></span>phone</td><td>String</td><td>20</td><td>否</td><td>13800000000</td><td>手机号</td></tr><tr><td><span></span>userId</td><td>String</td><td>64</td><td>否</td><td>demo-record-1026</td><td>跟进人ID（partnerId）</td></tr><tr><td><span></span>company</td><td>String</td><td>500</td><td>否</td><td>新公司名</td><td>公司名称</td></tr><tr><td><span></span>position</td><td>String</td><td>255</td><td>否</td><td>总监</td><td>职位</td></tr><tr><td><span></span>gender</td><td>String</td><td>10</td><td>否</td><td>女</td><td>性别</td></tr><tr><td><span></span>birthday</td><td>String</td><td>100</td><td>否</td><td>1990-01-01</td><td>生日</td></tr><tr><td><span></span>telephone</td><td>String</td><td>20</td><td>否</td><td>010-12345678</td><td>座机</td></tr><tr><td><span></span>qq</td><td>String</td><td>32</td><td>否</td><td>1014</td><td>QQ号</td></tr><tr><td><span></span>wechat</td><td>String</td><td>128</td><td>否</td><td>demo-record-1029</td><td>微信号</td></tr><tr><td><span></span>address</td><td>String</td><td>100</td><td>否</td><td>示例地址</td><td>地址</td></tr><tr><td><span></span>email</td><td>String</td><td>150</td><td>否</td><td>user@example.invalid</td><td>邮箱</td></tr><tr><td><span></span>remark</td><td>String</td><td>1000</td><td>否</td><td>已升职</td><td>备注</td></tr><tr><td><span></span>progress</td><td>Number</td><td>10</td><td>否</td><td>2</td><td>沟通进度id（类型通过获取沟通进度类型接口获取）</td></tr><tr><td><span></span>nextContactTime</td><td>String</td><td>20</td><td>否</td><td>2026-08-01 10:00:00</td><td>下次沟通时间，格式yyyy-MM-dd HH:mm:ss</td></tr><tr><td><span></span>region</td><td>String</td><td>50</td><td>否</td><td>110000-110100-110105</td><td>省市区，格式：省code-市code-区code</td></tr><tr><td><span></span>collaborators</td><td>Array&lt;String&gt;</td><td>-</td><td>否</td><td>[&quot;user003&quot;]</td><td>协助人ID列表（partnerId），传空数组清空协助人</td></tr><tr><td><span></span>customFieldValues</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>自定义字段值列表</td></tr><tr><td><span></span>id</td><td>Number</td><td>20</td><td><span>是</span></td><td>1028</td><td>自定义字段ID</td></tr><tr><td><span></span>values</td><td>Array&lt;String&gt;</td><td>-</td><td>否</td><td>[&quot;新值&quot;]</td><td>字段值列表，多选时传多个</td></tr><tr><td><span></span>text</td><td>String</td><td>500</td><td>否</td><td>更新后的文本</td><td>文本值</td></tr><tr><td><span></span>fieldType</td><td>Number</td><td>3</td><td>否</td><td>6</td><td>自定义字段类型：6其他联系方式</td></tr><tr><td><span></span>multiContacts</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>其他联系人数据，fieldType=6时有值</td></tr><tr><td><span></span>optionId</td><td>String</td><td>20</td><td>否</td><td>1</td><td>联系人类型选项ID</td></tr><tr><td><span></span>optionName</td><td>String</td><td>50</td><td>否</td><td>家庭</td><td>联系人类型选项名称</td></tr><tr><td><span></span>optionText</td><td>String</td><td>20</td><td>否</td><td>13800000000</td><td>联系人号码</td></tr><tr><td><span></span>dataSource</td><td>String</td><td>200</td><td>否</td><td>-</td><td>客户来源（可自定义）</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON（数组）<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>[
  {
    &quot;customerId&quot;: &quot;demo-record-1025&quot;,
    &quot;name&quot;: &quot;李四&quot;,
    &quot;phone&quot;: &quot;13800000000&quot;,
    &quot;userId&quot;: &quot;demo-record-1026&quot;,
    &quot;company&quot;: &quot;新公司名&quot;,
    &quot;position&quot;: &quot;总监&quot;,
    &quot;gender&quot;: &quot;女&quot;,
    &quot;birthday&quot;: &quot;1990-01-01&quot;,
    &quot;telephone&quot;: &quot;010-12345678&quot;,
    &quot;qq&quot;: &quot;1014&quot;,
    &quot;wechat&quot;: &quot;demo-record-1029&quot;,
    &quot;address&quot;: &quot;示例地址&quot;,
    &quot;email&quot;: &quot;user@example.invalid&quot;,
    &quot;remark&quot;: &quot;已升职&quot;,
    &quot;progress&quot;: 2,
    &quot;nextContactTime&quot;: &quot;2026-08-01 10:00:00&quot;,
    &quot;region&quot;: &quot;110000-110100-110105&quot;,
    &quot;collaborators&quot;: [
      &quot;[\\&quot;user003\\&quot;]&quot;
    ],
    &quot;customFieldValues&quot;: [
      {
        &quot;id&quot;: 1028,
        &quot;values&quot;: [
          &quot;[\\&quot;新值\\&quot;]&quot;
        ],
        &quot;text&quot;: &quot;更新后的文本&quot;,
        &quot;fieldType&quot;: 6,
        &quot;multiContacts&quot;: [
          {
            &quot;optionId&quot;: &quot;1&quot;,
            &quot;optionName&quot;: &quot;家庭&quot;,
            &quot;optionText&quot;: &quot;13800000000&quot;
          }
        ]
      }
    ],
    &quot;dataSource&quot;: &quot;&quot;
  }
]</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>90002</td><td>String</td><td>500</td><td>否</td><td>手机号已存在</td><td>异常信息提示</td></tr><tr><td>90003</td><td>String</td><td>500</td><td>否</td><td>跟进人id不存在</td><td>异常信息提示</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>200</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;finished&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>{</span>
    <span>&quot;90002&quot;</span>: <span>&quot;手机号已存在&quot;</span><span>,</span>
    <span>&quot;90003&quot;</span>: <span>&quot;跟进人id不存在&quot;</span>
  <span>}</span>
<span>}</span></pre></div></div><div><div><span></span>失败响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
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
PLAIN=&#39;[{&quot;customerId&quot;:&quot;demo-record-1025&quot;,&quot;name&quot;:&quot;李四&quot;,&quot;phone&quot;:&quot;[手机号已脱敏]&quot;,&quot;userId&quot;:&quot;demo-record-1026&quot;,&quot;company&quot;:&quot;新公司名&quot;,&quot;position&quot;:&quot;总监&quot;,&quot;gender&quot;:&quot;女&quot;,&quot;birthday&quot;:&quot;1990-01-01&quot;,&quot;telephone&quot;:&quot;010-12345678&quot;,&quot;qq&quot;:&quot;1014&quot;,&quot;wechat&quot;:&quot;demo-record-1029&quot;,&quot;address&quot;:&quot;示例地址&quot;,&quot;email&quot;:&quot;user@example.invalid&quot;,&quot;remark&quot;:&quot;已升职&quot;,&quot;progress&quot;:2,&quot;nextContactTime&quot;:&quot;2026-08-01 10:00:00&quot;,&quot;region&quot;:&quot;110000-110100-110105&quot;,&quot;collaborators&quot;:[&quot;[\\&quot;user003\\&quot;]&quot;],&quot;customFieldValues&quot;:[{&quot;id&quot;:1028,&quot;values&quot;:[&quot;[\\&quot;新值\\&quot;]&quot;],&quot;text&quot;:&quot;更新后的文本&quot;,&quot;fieldType&quot;:6,&quot;multiContacts&quot;:[{&quot;optionId&quot;:&quot;1&quot;,&quot;optionName&quot;:&quot;家庭&quot;,&quot;optionText&quot;:&quot;13800000000&quot;}]}],&quot;dataSource&quot;:&quot;&quot;}]&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/customer/update&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const y=n(p,[["render",q]]);export{g as __pageData,y as default};
