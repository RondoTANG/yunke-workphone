import{_ as n,C as a,o as s,c as r,j as d,a as e,E as p,a5 as i}from"./chunks/framework.BCVhNqiI.js";const S=JSON.parse('{"title":"客户数据同步","description":"客户管理","frontmatter":{"title":"客户数据同步","description":"客户管理","sandbox":{"kind":"callback"}},"headers":[],"relativePath":"reference/060.md","filePath":"reference/060.md"}'),u={name:"reference/060.md"};function q(c,t,l,v,h,m){const o=a("ApiSandbox");return s(),r("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[e("客户数据同步"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 客户管理"),d("span",null,"采集日期 2026-11-26")],-1)),p(o),t[2]||(t[2]=i(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>回调接口</span><span>平台回调通知企业接口，请求方向：平台 → 企业</span></td></tr><tr><th>接口地址</th><td><span>回调接口地址由企业在管理后台配置，本平台不固定</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>无限制</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>客户信息变更回调接口：当平台内客户发生新增、修改等变动时，平台主动推送数据至对接地址。对接方需要预先提供接收接口地址。</p><p>推送规则：推送间隔1分钟，单次推送最多100条数据，数据量大时会在同一周期内连续推送多批。</p><p>请求头鉴权：平台推送请求header携带三个参数 sign、timestamp、company；签名规则：sign=md5(签名key+company+timestamp).toUpper，该规则同样适用于全部同步类回调接口。</p><p>数据格式说明：</p><p>1、开启加密推送开关：请求体结构 {&quot;encryptedData&quot;:&quot;加密后的请求参数数据&quot;}</p><p>2、未开启加密推送开关：直接传递明文JSON数据</p><p>特殊情况：回调数据里customerId为空，分为两种场景：</p><p>① 在工作手机端手动新增客户，不会自动生成客户ID；</p><p>② 通过接口新增客户，但调用时没有传入customerId。</p><p>出现以上情况，需要调用【根据手机号更新客户id】接口补充设置客户ID。</p><p>响应约定：接收成功需返回 <code>{&quot;code&quot;: 200,&quot;message&quot;: &quot;成功&quot;,&quot;success&quot;: true}</code>。只有code=200才算接收成功；其余返回全部判定为推送失败。推送失败的数据，可以调用【客户同步失败数据获取】接口拉取。</p><p>异常记录留存说明:</p><p>推送失败、保存失败的异常记录仅保留 30 天。记录满 30 天后系统自动删除，删除后无法恢复，请在有效期内排查异常并重推数据。</p><p><br></p></div></section><section><h2 id="section-3">请求参数（数组元素）<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><span></span><div><div>请求体为对象数组（List），以下为每个数组元素的字段定义</div></div></div><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>id</td><td>String</td><td>32</td><td>否</td><td>demo-record-1034</td><td>客户ID</td></tr><tr><td><span></span>customerId</td><td>String</td><td>64</td><td>否</td><td>demo-record-1025</td><td>三方客户ID</td></tr><tr><td><span></span>userId</td><td>String</td><td>64</td><td>否</td><td>demo-record-1026</td><td>跟进人ID</td></tr><tr><td><span></span>name</td><td>String</td><td>500</td><td>否</td><td>张三</td><td>客户姓名</td></tr><tr><td><span></span>phone</td><td>String</td><td>20</td><td>否</td><td>13800000000</td><td>手机号</td></tr><tr><td><span></span>company</td><td>String</td><td>500</td><td>否</td><td>XX科技有限公司</td><td>公司名称</td></tr><tr><td><span></span>position</td><td>String</td><td>255</td><td>否</td><td>总经理</td><td>职位</td></tr><tr><td><span></span>gender</td><td>String</td><td>10</td><td>否</td><td>男</td><td>性别</td></tr><tr><td><span></span>birthday</td><td>String</td><td>100</td><td>否</td><td>1990-01-01</td><td>生日</td></tr><tr><td><span></span>telephone</td><td>String</td><td>20</td><td>否</td><td>010-12345678</td><td>固话</td></tr><tr><td><span></span>qq</td><td>String</td><td>32</td><td>否</td><td>1014</td><td>QQ号</td></tr><tr><td><span></span>wechat</td><td>String</td><td>128</td><td>否</td><td>demo-record-1035</td><td>微信号</td></tr><tr><td><span></span>address</td><td>String</td><td>100</td><td>否</td><td>示例地址</td><td>地址</td></tr><tr><td><span></span>email</td><td>String</td><td>150</td><td>否</td><td>user@example.invalid</td><td>邮箱</td></tr><tr><td><span></span>remark</td><td>String</td><td>1000</td><td>否</td><td>意向客户</td><td>备注</td></tr><tr><td><span></span>econKind</td><td>String</td><td>64</td><td>否</td><td>有限责任公司</td><td>企业性质</td></tr><tr><td><span></span>comType</td><td>String</td><td>100</td><td>否</td><td>科技型</td><td>公司类型</td></tr><tr><td><span></span>scope</td><td>String</td><td>1024</td><td>否</td><td>软件开发</td><td>经营范围</td></tr><tr><td><span></span>registCapi</td><td>String</td><td>100</td><td>否</td><td>1000万</td><td>注册资本</td></tr><tr><td><span></span>operName</td><td>String</td><td>200</td><td>否</td><td>张三</td><td>企业法人</td></tr><tr><td><span></span>employeesNum</td><td>String</td><td>10</td><td>否</td><td>100-500</td><td>员工数量</td></tr><tr><td><span></span>industry</td><td>String</td><td>1000</td><td>否</td><td>互联网</td><td>行业</td></tr><tr><td><span></span>mainProduce</td><td>String</td><td>1000</td><td>否</td><td>SaaS平台</td><td>主营产品</td></tr><tr><td><span></span>comAdress</td><td>String</td><td>100</td><td>否</td><td>北京市朝阳区XX路</td><td>公司地址</td></tr><tr><td><span></span>comInfo</td><td>String</td><td>2000</td><td>否</td><td>专注于企业服务</td><td>公司简介</td></tr><tr><td><span></span>progress</td><td>Number</td><td>20</td><td>否</td><td>1</td><td>沟通进度ID</td></tr><tr><td><span></span>progressDesc</td><td>String</td><td>50</td><td>否</td><td>初步接触</td><td>沟通进度描述</td></tr><tr><td><span></span>lastContactTime</td><td>String</td><td>20</td><td>否</td><td>2026-07-01 10:00:00</td><td>上次沟通时间</td></tr><tr><td><span></span>lastContactRemark</td><td>String</td><td>500</td><td>否</td><td>意向较强</td><td>上次沟通备注</td></tr><tr><td><span></span>lastContactTag</td><td>String</td><td>100</td><td>否</td><td>有意向</td><td>上次沟通标签</td></tr><tr><td><span></span>actionType</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>上次沟通意向（同 lastContactIntent）</td></tr><tr><td><span></span>lastAction</td><td>String</td><td>100</td><td>否</td><td>有意向</td><td>上次沟通小标签（同 lastContactTag）</td></tr><tr><td><span></span>lastContactIntent</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>上次沟通意向(0未标记/1有意向/2无意向/3资料错误/4二次外呼/5无关电话/6未接通/7未明确)</td></tr><tr><td><span></span>lastConnectTimeNa</td><td>String</td><td>20</td><td>否</td><td>2026-07-01 10:00:00</td><td>最后一次跟进时间(含电话/短信/微信/写跟进)</td></tr><tr><td><span></span>nextContactTime</td><td>String</td><td>20</td><td>否</td><td>2026-07-15 10:00:00</td><td>下次沟通时间</td></tr><tr><td><span></span>followTime</td><td>String</td><td>20</td><td>否</td><td>2026-07-01 10:00:00</td><td>跟进时间</td></tr><tr><td><span></span>createTime</td><td>String</td><td>20</td><td>否</td><td>2026-06-01 10:00:00</td><td>添加时间</td></tr><tr><td><span></span>updateTime</td><td>String</td><td>20</td><td>否</td><td>2026-07-01 10:00:00</td><td>客户信息更新时间</td></tr><tr><td><span></span>collaborators</td><td>Array&lt;String&gt;</td><td>-</td><td>否</td><td>[&quot;user002&quot;]</td><td>协助人ID列表</td></tr><tr><td><span></span>dataSource</td><td>String</td><td>200</td><td>否</td><td>open_api</td><td>数据来源</td></tr><tr><td><span></span>region</td><td>String</td><td>50</td><td>否</td><td>110000-110100-110105</td><td>省市区编码</td></tr><tr><td><span></span>labels</td><td>String</td><td>500</td><td>否</td><td>重点客户,VIP</td><td>客户标签，格式：标签 ID&amp;&amp; 标签名称；示例：&quot;labels&quot;:[&quot;cd6faed842334fc4ac7a5d12cd8ba9ab&amp;&amp;592&quot;]</td></tr><tr><td><span></span>customFieldValueForms</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>-</td><td>用户自定义字段列表</td></tr><tr><td><span></span>id</td><td>Number</td><td>20</td><td>否</td><td>1</td><td>自定义字段ID</td></tr><tr><td><span></span>text</td><td>String</td><td>50</td><td>否</td><td>意向产品</td><td>字段显示名</td></tr><tr><td><span></span>values</td><td>Array&lt;String&gt;</td><td>-</td><td>否</td><td>[&quot;CRM系统&quot;]</td><td>字段值列表</td></tr><tr><td><span></span>fieldType</td><td>Number</td><td>20</td><td>否</td><td>1</td><td>字段类型(1文本/2单选/3多选/4联系人/5日期/6时间/7数字/8多行文本/9图片/10附件)</td></tr><tr><td><span></span>multiContacts</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>-</td><td>多联系人（fieldType=联系人时）</td></tr><tr><td><span></span>optionId</td><td>String</td><td>20</td><td>否</td><td>opt_001</td><td>自定义字段选项ID</td></tr><tr><td><span></span>optionName</td><td>String</td><td>20</td><td>否</td><td>紧急联系人</td><td>自定义字段选项名称</td></tr><tr><td><span></span>optionText</td><td>String</td><td>50</td><td>否</td><td>13800000000</td><td>自定义字段选项录入文本</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON（数组）<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>[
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
    &quot;actionType&quot;: 1,
    &quot;lastAction&quot;: &quot;有意向&quot;,
    &quot;lastContactIntent&quot;: 1,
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
]</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div>该接口无body 字段</div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>200</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;success&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>{</span><span>}</span>
<span>}</span></pre></div></div><div><div><span></span>失败响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>500</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;&lt;error message&gt;&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>null</span>
<span>}</span></pre></div></div></div></section><section><h2 id="section-10">示例代码<a class="header-anchor" href="#section-10" aria-label="本节链接"></a></h2><div><div></div><div>回调接口的地址由企业在管理后台配置，平台不提供固定示例代码；签名/加密规则与非回调接口一致。</div></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const b=n(u,[["render",q]]);export{S as __pageData,b as default};
