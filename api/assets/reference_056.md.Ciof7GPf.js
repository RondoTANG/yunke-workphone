import{_ as o,C as e,o as a,c as s,j as d,a as r,E as u,a5 as i}from"./chunks/framework.BCVhNqiI.js";const S=JSON.parse('{"title":"根据用户id查询客户","description":"客户管理","frontmatter":{"title":"根据用户id查询客户","description":"客户管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/customer/getCustomersByUserId","contentType":"application/json","request":"{\\n  \\"userId\\": \\"demo-record-1026\\",\\n  \\"page\\": 1,\\n  \\"size\\": 20\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"success\\",\\n  \\"body\\": {\\n    \\"total\\": 150,\\n    \\"pageNum\\": 1,\\n    \\"pageSize\\": 20,\\n    \\"pages\\": 8,\\n    \\"list\\": [\\n      {\\n        \\"id\\": \\"demo-record-1032\\",\\n        \\"customerId\\": \\"demo-record-1025\\",\\n        \\"userId\\": \\"demo-record-1026\\",\\n        \\"name\\": \\"张三\\",\\n        \\"phone\\": \\"138****8000\\",\\n        \\"phone2\\": \\"13800000000\\",\\n        \\"company\\": \\"测试公司\\",\\n        \\"position\\": \\"经理\\",\\n        \\"gender\\": \\"男\\",\\n        \\"birthday\\": \\"1990-01-01\\",\\n        \\"telephone\\": \\"010-12345678\\",\\n        \\"qq\\": \\"1014\\",\\n        \\"wechat\\": \\"demo-record-1033\\",\\n        \\"address\\": \\"示例地址\\",\\n        \\"email\\": \\"user@example.invalid\\",\\n        \\"remark\\": \\"重要客户\\",\\n        \\"progress\\": 1,\\n        \\"progressDesc\\": \\"初步沟通\\",\\n        \\"lastContactTime\\": \\"2026-07-01 10:00:00\\",\\n        \\"lastContactRemark\\": \\"已沟通需求\\",\\n        \\"lastContactTag\\": \\"有意向\\",\\n        \\"lastContactIntent\\": 1,\\n        \\"lastConnectTimeNa\\": \\"2026-07-15 14:30:00\\",\\n        \\"createTime\\": \\"2026-06-01 09:00:00\\",\\n        \\"updateTime\\": \\"2026-07-15 14:30:00\\",\\n        \\"nextContactTime\\": \\"2026-07-20 10:00:00\\",\\n        \\"followTime\\": \\"2026-07-10 15:00:00\\",\\n        \\"openEditTime\\": \\"2026-07-15 14:30:00\\",\\n        \\"collaborators\\": [\\n          \\"[\\\\\\"user002\\\\\\"]\\"\\n        ],\\n        \\"multiCustLevel\\": \\"1\\",\\n        \\"dataSource\\": \\"手动导入\\",\\n        \\"friendWxIds\\": \\"wxid_a,wxid_b\\",\\n        \\"region\\": \\"110000-110100-110105\\",\\n        \\"labels\\": \\"VIP,高意向\\",\\n        \\"econKind\\": \\"有限责任公司\\",\\n        \\"comType\\": \\"科技型\\",\\n        \\"scope\\": \\"软件开发\\",\\n        \\"registCapi\\": \\"1000万\\",\\n        \\"operName\\": \\"李四\\",\\n        \\"employeesNum\\": \\"100-500人\\",\\n        \\"industry\\": \\"互联网\\",\\n        \\"mainProduce\\": \\"SaaS产品\\",\\n        \\"comAdress\\": \\"北京市海淀区中关村\\",\\n        \\"comInfo\\": \\"一家专注于...\\",\\n        \\"spare4\\": \\"\\",\\n        \\"spare5\\": \\"\\",\\n        \\"customFieldValueForms\\": [\\n          {}\\n        ],\\n        \\"weChatFriendRefs\\": [\\n          {}\\n        ],\\n        \\"employeeWeChatInfos\\": [\\n          {}\\n        ]\\n      }\\n    ]\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/056.md","filePath":"reference/056.md"}'),p={name:"reference/056.md"};function q(c,t,l,m,h,v){const n=e("ApiSandbox");return a(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[r("根据用户id查询客户"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 客户管理"),d("span",null,"采集日期 2026-11-26")],-1)),u(n),t[2]||(t[2]=i(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/customer/getCustomersByUserId</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>1次/秒</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>根据用户id查询客户。此接口用于分页查询用户跟进的客户数据。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>userId</td><td>String</td><td>64</td><td><span>是</span></td><td>demo-record-1026</td><td>用户ID（partnerId），跟进人标识</td></tr><tr><td>page</td><td>Number</td><td>20</td><td>否</td><td>1</td><td>页码，默认1</td></tr><tr><td>size</td><td>Number</td><td>5</td><td>否</td><td>20</td><td>每页数量，默认20</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;userId&quot;: &quot;demo-record-1026&quot;,
  &quot;page&quot;: 1,
  &quot;size&quot;: 20
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>total</td><td>Number</td><td>10</td><td>否</td><td>150</td><td>总记录数</td></tr><tr><td><span></span>pageNum</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>当前页码</td></tr><tr><td><span></span>pageSize</td><td>Number</td><td>10</td><td>否</td><td>20</td><td>每页数量</td></tr><tr><td><span></span>pages</td><td>Number</td><td>10</td><td>否</td><td>8</td><td>总页数</td></tr><tr><td><span></span>list</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>客户列表</td></tr><tr><td><span></span>id</td><td>String</td><td>32</td><td>否</td><td>demo-record-1032</td><td>客户ID</td></tr><tr><td><span></span>customerId</td><td>String</td><td>64</td><td>否</td><td>demo-record-1025</td><td>三方客户ID，V3转换自providerId</td></tr><tr><td><span></span>userId</td><td>String</td><td>64</td><td>否</td><td>demo-record-1026</td><td>跟进人ID，V3转换自partnerId</td></tr><tr><td><span></span>name</td><td>String</td><td>500</td><td>否</td><td>张三</td><td>客户姓名</td></tr><tr><td><span></span>phone</td><td>String</td><td>20</td><td>否</td><td>138****8000</td><td>手机号（可能脱敏）</td></tr><tr><td><span></span>phone2</td><td>String</td><td>20</td><td>否</td><td>13800000000</td><td>备用手机号（可能脱敏）</td></tr><tr><td><span></span>company</td><td>String</td><td>500</td><td>否</td><td>测试公司</td><td>公司名称</td></tr><tr><td><span></span>position</td><td>String</td><td>255</td><td>否</td><td>经理</td><td>职位</td></tr><tr><td><span></span>gender</td><td>String</td><td>10</td><td>否</td><td>男</td><td>性别</td></tr><tr><td><span></span>birthday</td><td>String</td><td>100</td><td>否</td><td>1990-01-01</td><td>生日</td></tr><tr><td><span></span>telephone</td><td>String</td><td>20</td><td>否</td><td>010-12345678</td><td>座机</td></tr><tr><td><span></span>qq</td><td>String</td><td>32</td><td>否</td><td>1014</td><td>QQ号</td></tr><tr><td><span></span>wechat</td><td>String</td><td>128</td><td>否</td><td>demo-record-1033</td><td>微信号</td></tr><tr><td><span></span>address</td><td>String</td><td>100</td><td>否</td><td>示例地址</td><td>地址</td></tr><tr><td><span></span>email</td><td>String</td><td>150</td><td>否</td><td>user@example.invalid</td><td>邮箱</td></tr><tr><td><span></span>remark</td><td>String</td><td>1000</td><td>否</td><td>重要客户</td><td>备注</td></tr><tr><td><span></span>progress</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>沟通进度ID</td></tr><tr><td><span></span>progressDesc</td><td>String</td><td>50</td><td>否</td><td>初步沟通</td><td>沟通进度描述</td></tr><tr><td><span></span>lastContactTime</td><td>String</td><td>20</td><td>否</td><td>2026-07-01 10:00:00</td><td>上次电话跟进时间</td></tr><tr><td><span></span>lastContactRemark</td><td>String</td><td>200</td><td>否</td><td>已沟通需求</td><td>上次沟通备注</td></tr><tr><td><span></span>lastContactTag</td><td>String</td><td>100</td><td>否</td><td>有意向</td><td>上次沟通小标签</td></tr><tr><td><span></span>actionType</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>上次沟通意向（同 lastContactIntent）</td></tr><tr><td><span></span>lastAction</td><td>String</td><td>100</td><td>否</td><td>有意向</td><td>上次沟通小标签（同 lastContactTag）</td></tr><tr><td><span></span>lastContactIntent</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>上次沟通意向，0未标记1有意向2无意向3资料错误4二次外呼5无关电话6未接通7未明确</td></tr><tr><td><span></span>lastConnectTimeNa</td><td>String</td><td>20</td><td>否</td><td>2026-07-15 14:30:00</td><td>最后一次跟进时间（含电话/短信/微信/写跟进）</td></tr><tr><td><span></span>createTime</td><td>String</td><td>20</td><td>否</td><td>2026-06-01 09:00:00</td><td>添加时间</td></tr><tr><td><span></span>updateTime</td><td>String</td><td>20</td><td>否</td><td>2026-07-15 14:30:00</td><td>更新时间</td></tr><tr><td><span></span>nextContactTime</td><td>String</td><td>20</td><td>否</td><td>2026-07-20 10:00:00</td><td>下次沟通时间</td></tr><tr><td><span></span>followTime</td><td>String</td><td>20</td><td>否</td><td>2026-07-10 15:00:00</td><td>跟进时间</td></tr><tr><td><span></span>openEditTime</td><td>String</td><td>20</td><td>否</td><td>2026-07-15 14:30:00</td><td>Open接口编辑时间</td></tr><tr><td><span></span>collaborators</td><td>Array&lt;String&gt;</td><td>-</td><td>否</td><td>[&quot;user002&quot;]</td><td>协作人ID列表</td></tr><tr><td><span></span>multiCustLevel</td><td>String</td><td>10</td><td>否</td><td>1</td><td>收藏跟进状态，0未跟进1跟进</td></tr><tr><td><span></span>dataSource</td><td>String</td><td>200</td><td>否</td><td>手动导入</td><td>客户来源</td></tr><tr><td><span></span>friendWxIds</td><td>String</td><td>100</td><td>否</td><td>wxid_a,wxid_b</td><td>关联微信ID，多个逗号分隔</td></tr><tr><td><span></span>region</td><td>String</td><td>50</td><td>否</td><td>110000-110100-110105</td><td>省市区，格式：省code-市code-区code</td></tr><tr><td><span></span>labels</td><td>String</td><td>200</td><td>否</td><td>VIP,高意向</td><td>自定义业务标签</td></tr><tr><td><span></span>econKind</td><td>String</td><td>64</td><td>否</td><td>有限责任公司</td><td>企业性质</td></tr><tr><td><span></span>comType</td><td>String</td><td>100</td><td>否</td><td>科技型</td><td>公司类型</td></tr><tr><td><span></span>scope</td><td>String</td><td>1024</td><td>否</td><td>软件开发</td><td>经营范围</td></tr><tr><td><span></span>registCapi</td><td>String</td><td>100</td><td>否</td><td>1000万</td><td>注册资本</td></tr><tr><td><span></span>operName</td><td>String</td><td>200</td><td>否</td><td>李四</td><td>企业法人</td></tr><tr><td><span></span>employeesNum</td><td>String</td><td>10</td><td>否</td><td>100-500人</td><td>员工数量</td></tr><tr><td><span></span>industry</td><td>String</td><td>1000</td><td>否</td><td>互联网</td><td>公司行业</td></tr><tr><td><span></span>mainProduce</td><td>String</td><td>1000</td><td>否</td><td>SaaS产品</td><td>主营产品</td></tr><tr><td><span></span>comAdress</td><td>String</td><td>100</td><td>否</td><td>北京市海淀区中关村</td><td>公司地址</td></tr><tr><td><span></span>comInfo</td><td>String</td><td>2000</td><td>否</td><td>一家专注于...</td><td>公司简介</td></tr><tr><td><span></span>spare4</td><td>String</td><td>100</td><td>否</td><td>-</td><td>备用字段4</td></tr><tr><td><span></span>spare5</td><td>String</td><td>100</td><td>否</td><td>-</td><td>备用字段5</td></tr><tr><td><span></span>customFieldValueForms</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>自定义字段值列表</td></tr><tr><td><span></span>weChatFriendRefs</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>微信好友引用列表</td></tr><tr><td><span></span>employeeWeChatInfos</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>员工微信信息列表</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;success&quot;,
  &quot;body&quot;: {
    &quot;total&quot;: 150,
    &quot;pageNum&quot;: 1,
    &quot;pageSize&quot;: 20,
    &quot;pages&quot;: 8,
    &quot;list&quot;: [
      {
        &quot;id&quot;: &quot;demo-record-1032&quot;,
        &quot;customerId&quot;: &quot;demo-record-1025&quot;,
        &quot;userId&quot;: &quot;demo-record-1026&quot;,
        &quot;name&quot;: &quot;张三&quot;,
        &quot;phone&quot;: &quot;138****8000&quot;,
        &quot;phone2&quot;: &quot;13800000000&quot;,
        &quot;company&quot;: &quot;测试公司&quot;,
        &quot;position&quot;: &quot;经理&quot;,
        &quot;gender&quot;: &quot;男&quot;,
        &quot;birthday&quot;: &quot;1990-01-01&quot;,
        &quot;telephone&quot;: &quot;010-12345678&quot;,
        &quot;qq&quot;: &quot;1014&quot;,
        &quot;wechat&quot;: &quot;demo-record-1033&quot;,
        &quot;address&quot;: &quot;示例地址&quot;,
        &quot;email&quot;: &quot;user@example.invalid&quot;,
        &quot;remark&quot;: &quot;重要客户&quot;,
        &quot;progress&quot;: 1,
        &quot;progressDesc&quot;: &quot;初步沟通&quot;,
        &quot;lastContactTime&quot;: &quot;2026-07-01 10:00:00&quot;,
        &quot;lastContactRemark&quot;: &quot;已沟通需求&quot;,
        &quot;lastContactTag&quot;: &quot;有意向&quot;,
        &quot;lastContactIntent&quot;: 1,
        &quot;lastConnectTimeNa&quot;: &quot;2026-07-15 14:30:00&quot;,
        &quot;createTime&quot;: &quot;2026-06-01 09:00:00&quot;,
        &quot;updateTime&quot;: &quot;2026-07-15 14:30:00&quot;,
        &quot;nextContactTime&quot;: &quot;2026-07-20 10:00:00&quot;,
        &quot;followTime&quot;: &quot;2026-07-10 15:00:00&quot;,
        &quot;openEditTime&quot;: &quot;2026-07-15 14:30:00&quot;,
        &quot;collaborators&quot;: [
          &quot;[\\&quot;user002\\&quot;]&quot;
        ],
        &quot;multiCustLevel&quot;: &quot;1&quot;,
        &quot;dataSource&quot;: &quot;手动导入&quot;,
        &quot;friendWxIds&quot;: &quot;wxid_a,wxid_b&quot;,
        &quot;region&quot;: &quot;110000-110100-110105&quot;,
        &quot;labels&quot;: &quot;VIP,高意向&quot;,
        &quot;econKind&quot;: &quot;有限责任公司&quot;,
        &quot;comType&quot;: &quot;科技型&quot;,
        &quot;scope&quot;: &quot;软件开发&quot;,
        &quot;registCapi&quot;: &quot;1000万&quot;,
        &quot;operName&quot;: &quot;李四&quot;,
        &quot;employeesNum&quot;: &quot;100-500人&quot;,
        &quot;industry&quot;: &quot;互联网&quot;,
        &quot;mainProduce&quot;: &quot;SaaS产品&quot;,
        &quot;comAdress&quot;: &quot;北京市海淀区中关村&quot;,
        &quot;comInfo&quot;: &quot;一家专注于...&quot;,
        &quot;spare4&quot;: &quot;&quot;,
        &quot;spare5&quot;: &quot;&quot;,
        &quot;customFieldValueForms&quot;: [
          {}
        ],
        &quot;weChatFriendRefs&quot;: [
          {}
        ],
        &quot;employeeWeChatInfos&quot;: [
          {}
        ]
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
PLAIN=&#39;{&quot;userId&quot;:&quot;demo-record-1026&quot;,&quot;page&quot;:1,&quot;size&quot;:20}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/customer/getCustomersByUserId&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const b=o(p,[["render",q]]);export{S as __pageData,b as default};
