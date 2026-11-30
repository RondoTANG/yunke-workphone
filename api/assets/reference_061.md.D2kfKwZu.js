import{_ as a,C as o,o as s,c as e,j as d,a as p,E as r,a5 as u}from"./chunks/framework.BCVhNqiI.js";const g=JSON.parse('{"title":"客户同步失败数据获取","description":"客户管理","frontmatter":{"title":"客户同步失败数据获取","description":"客户管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/sync/getFailedCustomerRecords","contentType":"application/json","request":"{\\n  \\"size\\": 100,\\n  \\"autoDelete\\": true,\\n  \\"sort\\": true\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"success\\",\\n  \\"body\\": {\\n    \\"size\\": 100,\\n    \\"total\\": 50,\\n    \\"records\\": [\\n      {\\n        \\"id\\": \\"demo-record-1034\\",\\n        \\"customerId\\": \\"demo-record-1025\\",\\n        \\"userId\\": \\"demo-record-1026\\",\\n        \\"name\\": \\"张三\\",\\n        \\"phone\\": \\"13800000000\\",\\n        \\"company\\": \\"XX科技有限公司\\",\\n        \\"position\\": \\"总经理\\",\\n        \\"gender\\": \\"男\\",\\n        \\"birthday\\": \\"1990-01-01\\",\\n        \\"telephone\\": \\"010-12345678\\",\\n        \\"qq\\": \\"1014\\",\\n        \\"wechat\\": \\"demo-record-1035\\",\\n        \\"address\\": \\"示例地址\\",\\n        \\"email\\": \\"user@example.invalid\\",\\n        \\"remark\\": \\"意向客户\\",\\n        \\"econKind\\": \\"有限责任公司\\",\\n        \\"comType\\": \\"科技型\\",\\n        \\"scope\\": \\"软件开发\\",\\n        \\"registCapi\\": \\"1000万\\",\\n        \\"operName\\": \\"张三\\",\\n        \\"employeesNum\\": \\"100-500\\",\\n        \\"industry\\": \\"互联网\\",\\n        \\"mainProduce\\": \\"SaaS平台\\",\\n        \\"comAdress\\": \\"北京市朝阳区XX路\\",\\n        \\"comInfo\\": \\"专注于企业服务\\",\\n        \\"progress\\": 1,\\n        \\"progressDesc\\": \\"初步接触\\",\\n        \\"lastContactTime\\": \\"2026-07-01 10:00:00\\",\\n        \\"lastContactRemark\\": \\"意向较强\\",\\n        \\"lastContactTag\\": \\"有意向\\",\\n        \\"lastContactIntent\\": 1,\\n        \\"actionType\\": 1,\\n        \\"lastConnectTimeNa\\": \\"2026-07-01 10:00:00\\",\\n        \\"nextContactTime\\": \\"2026-07-15 10:00:00\\",\\n        \\"followTime\\": \\"2026-07-01 10:00:00\\",\\n        \\"createTime\\": \\"2026-06-01 10:00:00\\",\\n        \\"updateTime\\": \\"2026-07-01 10:00:00\\",\\n        \\"collaborators\\": [\\n          \\"[\\\\\\"user002\\\\\\"]\\"\\n        ],\\n        \\"dataSource\\": \\"open_api\\",\\n        \\"region\\": \\"110000-110100-110105\\",\\n        \\"labels\\": \\"重点客户,VIP\\",\\n        \\"customFieldValueForms\\": [\\n          {\\n            \\"id\\": 1,\\n            \\"text\\": \\"意向产品\\",\\n            \\"values\\": [\\n              \\"[\\\\\\"CRM系统\\\\\\"]\\"\\n            ],\\n            \\"fieldType\\": 1,\\n            \\"multiContacts\\": [\\n              {\\n                \\"optionId\\": \\"opt_001\\",\\n                \\"optionName\\": \\"紧急联系人\\",\\n                \\"optionText\\": \\"13800000000\\"\\n              }\\n            ]\\n          }\\n        ]\\n      }\\n    ],\\n    \\"batchId\\": \\"abc123\\"\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/061.md","filePath":"reference/061.md"}'),i={name:"reference/061.md"};function q(c,t,l,m,h,v){const n=o("ApiSandbox");return s(),e("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[p("客户同步失败数据获取"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 客户管理"),d("span",null,"采集日期 2026-11-26")],-1)),r(n),t[2]||(t[2]=u(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/sync/getFailedCustomerRecords</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>1次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>用于拉取未同步的数据。</p><p>1、同步失败的数据，系统会记录对应数据ID；</p><p>2、调用客户未同步数据获取接口，可指定条数查询未同步数据，支持拉取后自动删除、手动删除两种模式；</p><p>3、选择手动删除模式时，接口返回batchId，拿到batchId后调用 <code>/sync/removeFailedCallRecordsByBatchId</code>，再查询下一批数据，可参考【客户管理-删除同步失败的客户数据】接口。</p><p>补充规则：自动删除参数默认true（拉取完成自动清理数据）；若传false开启手动删除，接口返回batchId。务必确认数据接收成功后，使用batchId执行删除。如果没有通过batchId删除，下次查询依然会查出上一批旧数据。</p><p>异常记录留存说明:</p><p>推送失败、保存失败的异常记录仅保留 30天。记录满 30天后系统自动删除，删除后无法恢复，请在有效期内排查异常并重推数据。</p><p><br></p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>size</td><td>Number</td><td>5</td><td>否</td><td>100</td><td>每页大小，最大100，默认100</td></tr><tr><td>autoDelete</td><td>Boolean</td><td>-</td><td>否</td><td>true</td><td>是否自动删除未同步的数据，默认true自动删除，如果传false，则会返回一个batchId，可以在确认接收到数据后根据batchId删除，如果未根据batchId删除，下次请求会包含上一批数据</td></tr><tr><td>sort</td><td>Boolean</td><td>-</td><td>否</td><td>true</td><td>是否排序，默认true</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;size&quot;</span>: <span>100</span><span>,</span>
  <span>&quot;autoDelete&quot;</span>: <span>true</span><span>,</span>
  <span>&quot;sort&quot;</span>: <span>true</span>
<span>}</span></pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>size</td><td>Number</td><td>20</td><td>否</td><td>100</td><td>本次查询的每页大小</td></tr><tr><td><span></span>total</td><td>Number</td><td>20</td><td>否</td><td>50</td><td>失败记录总数</td></tr><tr><td><span></span>records</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>-</td><td>失败客户记录列表（CustomerSyncV3VO[]，与回调推送同结构）</td></tr><tr><td><span></span>id</td><td>String</td><td>32</td><td>否</td><td>demo-record-1034</td><td>客户ID</td></tr><tr><td><span></span>customerId</td><td>String</td><td>64</td><td>否</td><td>demo-record-1025</td><td>三方客户ID</td></tr><tr><td><span></span>userId</td><td>String</td><td>64</td><td>否</td><td>demo-record-1026</td><td>跟进人ID</td></tr><tr><td><span></span>name</td><td>String</td><td>500</td><td>否</td><td>张三</td><td>客户姓名</td></tr><tr><td><span></span>phone</td><td>String</td><td>20</td><td>否</td><td>13800000000</td><td>手机号</td></tr><tr><td><span></span>company</td><td>String</td><td>500</td><td>否</td><td>XX科技有限公司</td><td>公司名称</td></tr><tr><td><span></span>position</td><td>String</td><td>255</td><td>否</td><td>总经理</td><td>职位</td></tr><tr><td><span></span>gender</td><td>String</td><td>10</td><td>否</td><td>男</td><td>性别</td></tr><tr><td><span></span>birthday</td><td>String</td><td>100</td><td>否</td><td>1990-01-01</td><td>生日</td></tr><tr><td><span></span>telephone</td><td>String</td><td>20</td><td>否</td><td>010-12345678</td><td>固话</td></tr><tr><td><span></span>qq</td><td>String</td><td>32</td><td>否</td><td>1014</td><td>QQ号</td></tr><tr><td><span></span>wechat</td><td>String</td><td>128</td><td>否</td><td>demo-record-1035</td><td>微信号</td></tr><tr><td><span></span>address</td><td>String</td><td>100</td><td>否</td><td>示例地址</td><td>地址</td></tr><tr><td><span></span>email</td><td>String</td><td>150</td><td>否</td><td>user@example.invalid</td><td>邮箱</td></tr><tr><td><span></span>remark</td><td>String</td><td>1000</td><td>否</td><td>意向客户</td><td>备注</td></tr><tr><td><span></span>econKind</td><td>String</td><td>64</td><td>否</td><td>有限责任公司</td><td>企业性质</td></tr><tr><td><span></span>comType</td><td>String</td><td>100</td><td>否</td><td>科技型</td><td>公司类型</td></tr><tr><td><span></span>scope</td><td>String</td><td>1024</td><td>否</td><td>软件开发</td><td>经营范围</td></tr><tr><td><span></span>registCapi</td><td>String</td><td>100</td><td>否</td><td>1000万</td><td>注册资本</td></tr><tr><td><span></span>operName</td><td>String</td><td>200</td><td>否</td><td>张三</td><td>企业法人</td></tr><tr><td><span></span>employeesNum</td><td>String</td><td>10</td><td>否</td><td>100-500</td><td>员工数量</td></tr><tr><td><span></span>industry</td><td>String</td><td>1000</td><td>否</td><td>互联网</td><td>行业</td></tr><tr><td><span></span>mainProduce</td><td>String</td><td>1000</td><td>否</td><td>SaaS平台</td><td>主营产品</td></tr><tr><td><span></span>comAdress</td><td>String</td><td>100</td><td>否</td><td>北京市朝阳区XX路</td><td>公司地址</td></tr><tr><td><span></span>comInfo</td><td>String</td><td>2000</td><td>否</td><td>专注于企业服务</td><td>公司简介</td></tr><tr><td><span></span>progress</td><td>Number</td><td>20</td><td>否</td><td>1</td><td>沟通进度ID</td></tr><tr><td><span></span>progressDesc</td><td>String</td><td>50</td><td>否</td><td>初步接触</td><td>沟通进度描述</td></tr><tr><td><span></span>lastContactTime</td><td>String</td><td>20</td><td>否</td><td>2026-07-01 10:00:00</td><td>上次沟通时间</td></tr><tr><td><span></span>lastContactRemark</td><td>String</td><td>500</td><td>否</td><td>意向较强</td><td>上次沟通备注</td></tr><tr><td><span></span>lastContactTag</td><td>String</td><td>100</td><td>否</td><td>有意向</td><td>上次沟通标签</td></tr><tr><td><span></span>lastContactIntent</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>上次沟通意向(0未标记/1有意向/2无意向/3资料错误/4二次外呼/5无关电话/6未接通/7未明确)</td></tr><tr><td><span></span>actionType</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>上次沟通意向(0未标记/1有意向/2无意向/3资料错误/4二次外呼/5无关电话/6未接通/7未明确)</td></tr><tr><td><span></span>lastConnectTimeNa</td><td>String</td><td>20</td><td>否</td><td>2026-07-01 10:00:00</td><td>最后一次跟进时间</td></tr><tr><td><span></span>nextContactTime</td><td>String</td><td>20</td><td>否</td><td>2026-07-15 10:00:00</td><td>下次沟通时间</td></tr><tr><td><span></span>followTime</td><td>String</td><td>20</td><td>否</td><td>2026-07-01 10:00:00</td><td>跟进时间</td></tr><tr><td><span></span>createTime</td><td>String</td><td>20</td><td>否</td><td>2026-06-01 10:00:00</td><td>添加时间</td></tr><tr><td><span></span>updateTime</td><td>String</td><td>20</td><td>否</td><td>2026-07-01 10:00:00</td><td>客户信息更新时间</td></tr><tr><td><span></span>collaborators</td><td>Array&lt;String&gt;</td><td>-</td><td>否</td><td>[&quot;user002&quot;]</td><td>协助人ID列表</td></tr><tr><td><span></span>dataSource</td><td>String</td><td>200</td><td>否</td><td>open_api</td><td>数据来源</td></tr><tr><td><span></span>region</td><td>String</td><td>50</td><td>否</td><td>110000-110100-110105</td><td>地区（按行政区划代码拼接，格式：省code-市code-区code，如：230000-230400-230403）</td></tr><tr><td><span></span>labels</td><td>String</td><td>500</td><td>否</td><td>重点客户,VIP</td><td>自定义业务标签</td></tr><tr><td><span></span>customFieldValueForms</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>-</td><td>用户自定义字段列表</td></tr><tr><td><span></span>id</td><td>Number</td><td>20</td><td>否</td><td>1</td><td>自定义字段ID</td></tr><tr><td><span></span>text</td><td>String</td><td>50</td><td>否</td><td>意向产品</td><td>字段显示名</td></tr><tr><td><span></span>values</td><td>Array&lt;String&gt;</td><td>-</td><td>否</td><td>[&quot;CRM系统&quot;]</td><td>字段值列表</td></tr><tr><td><span></span>fieldType</td><td>Number</td><td>20</td><td>否</td><td>1</td><td>字段类型(1文本/2单选/3多选/4联系人)</td></tr><tr><td><span></span>multiContacts</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>-</td><td>多联系人（fieldType=联系人时）</td></tr><tr><td><span></span>optionId</td><td>String</td><td>50</td><td>否</td><td>opt_001</td><td>自定义字段选项ID</td></tr><tr><td><span></span>optionName</td><td>String</td><td>50</td><td>否</td><td>紧急联系人</td><td>自定义字段选项名称</td></tr><tr><td><span></span>optionText</td><td>String</td><td>50</td><td>否</td><td>13800000000</td><td>自定义字段选项录入文本</td></tr><tr><td><span></span>batchId</td><td>String</td><td>32</td><td>否</td><td>abc123</td><td>批次ID，仅 autoDelete=false 时返回，用于手动删除</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;success&quot;,
  &quot;body&quot;: {
    &quot;size&quot;: 100,
    &quot;total&quot;: 50,
    &quot;records&quot;: [
      {
        &quot;id&quot;: &quot;demo-record-1034&quot;,
        &quot;customerId&quot;: &quot;demo-record-1025&quot;,
        &quot;userId&quot;: &quot;demo-record-1026&quot;,
        &quot;name&quot;: &quot;张三&quot;,
        &quot;phone&quot;: &quot;13800000000&quot;,
        &quot;company&quot;: &quot;XX科技有限公司&quot;,
        &quot;position&quot;: &quot;总经理&quot;,
        &quot;gender&quot;: &quot;男&quot;,
        &quot;birthday&quot;: &quot;1990-01-01&quot;,
        &quot;telephone&quot;: &quot;010-12345678&quot;,
        &quot;qq&quot;: &quot;1014&quot;,
        &quot;wechat&quot;: &quot;demo-record-1035&quot;,
        &quot;address&quot;: &quot;示例地址&quot;,
        &quot;email&quot;: &quot;user@example.invalid&quot;,
        &quot;remark&quot;: &quot;意向客户&quot;,
        &quot;econKind&quot;: &quot;有限责任公司&quot;,
        &quot;comType&quot;: &quot;科技型&quot;,
        &quot;scope&quot;: &quot;软件开发&quot;,
        &quot;registCapi&quot;: &quot;1000万&quot;,
        &quot;operName&quot;: &quot;张三&quot;,
        &quot;employeesNum&quot;: &quot;100-500&quot;,
        &quot;industry&quot;: &quot;互联网&quot;,
        &quot;mainProduce&quot;: &quot;SaaS平台&quot;,
        &quot;comAdress&quot;: &quot;北京市朝阳区XX路&quot;,
        &quot;comInfo&quot;: &quot;专注于企业服务&quot;,
        &quot;progress&quot;: 1,
        &quot;progressDesc&quot;: &quot;初步接触&quot;,
        &quot;lastContactTime&quot;: &quot;2026-07-01 10:00:00&quot;,
        &quot;lastContactRemark&quot;: &quot;意向较强&quot;,
        &quot;lastContactTag&quot;: &quot;有意向&quot;,
        &quot;lastContactIntent&quot;: 1,
        &quot;actionType&quot;: 1,
        &quot;lastConnectTimeNa&quot;: &quot;2026-07-01 10:00:00&quot;,
        &quot;nextContactTime&quot;: &quot;2026-07-15 10:00:00&quot;,
        &quot;followTime&quot;: &quot;2026-07-01 10:00:00&quot;,
        &quot;createTime&quot;: &quot;2026-06-01 10:00:00&quot;,
        &quot;updateTime&quot;: &quot;2026-07-01 10:00:00&quot;,
        &quot;collaborators&quot;: [
          &quot;[\\&quot;user002\\&quot;]&quot;
        ],
        &quot;dataSource&quot;: &quot;open_api&quot;,
        &quot;region&quot;: &quot;110000-110100-110105&quot;,
        &quot;labels&quot;: &quot;重点客户,VIP&quot;,
        &quot;customFieldValueForms&quot;: [
          {
            &quot;id&quot;: 1,
            &quot;text&quot;: &quot;意向产品&quot;,
            &quot;values&quot;: [
              &quot;[\\&quot;CRM系统\\&quot;]&quot;
            ],
            &quot;fieldType&quot;: 1,
            &quot;multiContacts&quot;: [
              {
                &quot;optionId&quot;: &quot;opt_001&quot;,
                &quot;optionName&quot;: &quot;紧急联系人&quot;,
                &quot;optionText&quot;: &quot;13800000000&quot;
              }
            ]
          }
        ]
      }
    ],
    &quot;batchId&quot;: &quot;abc123&quot;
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
PLAIN=<span>&#39;{&quot;size&quot;:100,&quot;autoDelete&quot;:true,&quot;sort&quot;:true}&#39;</span>
CIPHER=$(printf <span>&#39;%s&#39;</span> <span>&quot;$PLAIN&quot;</span> | openssl enc -aes-128-ecb <span>-K</span> <span>&quot;$AES_KEY&quot;</span> -nosalt | base64 | tr <span>-d</span> <span>&#39;\\n&#39;</span> | tr <span>&#39;+/&#39;</span> <span>&#39;-_&#39;</span> | tr <span>-d</span> <span>&#39;=&#39;</span>)
BODY=<span>&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;</span>

curl <span>-X</span> POST <span>&#39;https://open2.yunkecn.com/open/v3/sync/getFailedCustomerRecords&#39;</span> <span>\\</span>
  <span>-H</span> <span>&quot;X-Request-Encrypted: true&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;company: \${COMPANY_CODE}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;userId: \${USER_ID}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;timestamp: \${TIMESTAMP}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;sign: \${SIGN}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;Content-Type: application/json&quot;</span> <span>\\</span>
  <span>-d</span> <span>&quot;$BODY&quot;</span></pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const b=a(i,[["render",q]]);export{g as __pageData,b as default};
