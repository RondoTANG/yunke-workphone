import{_ as n,C as a,o as e,c as s,j as d,a as u,E as i,a5 as r}from"./chunks/framework.BCVhNqiI.js";const g=JSON.parse('{"title":"添加AI外呼任务","description":"AI外呼管理","frontmatter":{"title":"添加AI外呼任务","description":"AI外呼管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/aiCallOut/saveWebAiTask","contentType":"application/json","request":"{\\n  \\"taskName\\": \\"AI外呼任务001\\",\\n  \\"userId\\": \\"\\",\\n  \\"execlDataList\\": [\\n    {\\n      \\"customerName\\": \\"张三\\",\\n      \\"cellphone\\": \\"13800000000\\",\\n      \\"customerCompany\\": \\"测试公司\\",\\n      \\"position\\": \\"经理\\",\\n      \\"otherInfo\\": \\"重要客户\\",\\n      \\"additionalNotes\\": \\"下午联系\\"\\n    }\\n  ],\\n  \\"startTime\\": \\"2024-01-01 09:00:00\\",\\n  \\"endTime\\": \\"2024-01-01 18:00:00\\",\\n  \\"maxCallNum\\": 1,\\n  \\"isScheduled\\": 0,\\n  \\"scheduledDays\\": \\"1,2,3,4,5\\",\\n  \\"scheduledTimePeriods\\": \\"[{\\\\\\"startTime\\\\\\":\\\\\\"08:00\\\\\\",\\\\\\"endTime\\\\\\":\\\\\\"12:00\\\\\\"}]\\",\\n  \\"aiCallTaskClueAllocates\\": [\\n    {\\n      \\"userId\\": \\"demo-record-1052\\",\\n      \\"seasType\\": 1,\\n      \\"clueType\\": 1\\n    }\\n  ],\\n  \\"intentionTemplateId\\": 1,\\n  \\"intentionTags\\": [\\n    {\\n      \\"tagType\\": 1,\\n      \\"tagName\\": \\"高意向\\",\\n      \\"tagDescription\\": \\"高意向说明\\"\\n    }\\n  ],\\n  \\"customTags\\": [\\n    {\\n      \\"tagName\\": \\"客户意向\\",\\n      \\"tagDescription\\": \\"字段提取规则\\"\\n    }\\n  ]\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"保存成功\\",\\n  \\"body\\": \\"F3188D67C9DC4FB4B4D1FD9D21E539B7202611\\"\\n}","failure":"{\\n  \\"code\\": 400,\\n  \\"message\\": \\"任务名称不能为空\\"\\n}"}},"headers":[],"relativePath":"reference/098.md","filePath":"reference/098.md"}'),p={name:"reference/098.md"};function q(c,t,l,m,h,v){const o=a("ApiSandbox");return e(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[u("添加AI外呼任务"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / AI外呼管理"),d("span",null,"采集日期 2026-11-26")],-1)),i(o),t[2]||(t[2]=r(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/aiCallOut/saveWebAiTask</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>无限制</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>保存AI外呼任务，包含客户信息、任务时间、线索流转规则等配置</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>taskName</td><td>String</td><td>100</td><td><span>是</span></td><td>AI外呼任务001</td><td>任务名称</td></tr><tr><td><span></span>userId</td><td>String</td><td>64</td><td><span>是</span></td><td>-</td><td>执行外呼任务的员工ID</td></tr><tr><td><span></span>execlDataList</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>[...]</td><td>客户数据列表</td></tr><tr><td><span></span>customerName</td><td>String</td><td>50</td><td>否</td><td>张三</td><td>客户姓名</td></tr><tr><td><span></span>cellphone</td><td>String</td><td>20</td><td><span>是</span></td><td>13800000000</td><td>手机号（必填）</td></tr><tr><td><span></span>customerCompany</td><td>String</td><td>100</td><td>否</td><td>测试公司</td><td>企业名称</td></tr><tr><td><span></span>position</td><td>String</td><td>50</td><td>否</td><td>经理</td><td>职位</td></tr><tr><td><span></span>otherInfo</td><td>String</td><td>200</td><td>否</td><td>重要客户</td><td>备注</td></tr><tr><td><span></span>additionalNotes</td><td>String</td><td>200</td><td>否</td><td>下午联系</td><td>补充说明</td></tr><tr><td><span></span>startTime</td><td>String</td><td>20</td><td>否</td><td>2024-01-01 09:00:00</td><td>开始时间，如果开启了定时任务，必填，如果是定时任务，实际执行的时候，其实只看开始时间日期部分</td></tr><tr><td><span></span>endTime</td><td>String</td><td>20</td><td>否</td><td>2024-01-01 18:00:00</td><td>结束时间，如果开启了定时任务，必填，如果是定时任务，会从scheduledTimePeriods中取最大的endTime，拼接到结束日期上（日期不变，只修改时分秒部分）</td></tr><tr><td><span></span>maxCallNum</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>最大拨打次数</td></tr><tr><td><span></span>isScheduled</td><td>Number</td><td>2</td><td>否</td><td>0</td><td>是否开启定时任务：0-否，1-是</td></tr><tr><td><span></span>scheduledDays</td><td>String</td><td>50</td><td>否</td><td>1,2,3,4,5</td><td>定时任务执行星期，逗号分隔：1-周一至7-周日，如果开启了定时任务，必填</td></tr><tr><td><span></span>scheduledTimePeriods</td><td>String</td><td>500</td><td>否</td><td>[{&quot;startTime&quot;:&quot;08:00&quot;,&quot;endTime&quot;:&quot;12:00&quot;}]</td><td>定时任务时间段，JSON数组格式，如果开启了定时任务，必填</td></tr><tr><td><span></span>aiCallTaskClueAllocates</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>[...]</td><td>线索分配信息列表</td></tr><tr><td><span></span>userId</td><td>String</td><td>50</td><td>否</td><td>demo-record-1052</td><td>分配用户ID（seasType为1,2时必填）</td></tr><tr><td><span></span>seasType</td><td>Number</td><td>2</td><td>否</td><td>1</td><td>分配类型：1-公海，2-员工，3-不分配</td></tr><tr><td><span></span>clueType</td><td>Number</td><td>2</td><td>否</td><td>1</td><td>线索类型：1-高意向，2-无意向，3-其他，7-未明确，9-中意向，10-低意向</td></tr><tr><td><span></span>intentionTemplateId</td><td>Number</td><td>20</td><td>否</td><td>1</td><td>意向度模板ID，与intentionTags二选一，模板ID优先</td></tr><tr><td><span></span>intentionTags</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>-</td><td>与 \`intentionTemplateId\`（意向度模板ID）**二选一，模板ID优先**：传了模板ID时此列表被忽略，未传模板ID时按此列表落库。不传则任务不配置意向标签（走系统默认）。</td></tr><tr><td><span></span>tagType</td><td>Number</td><td>1</td><td>否</td><td>1</td><td>标签类型：**不传默认 1**；仅支持 \`1\`=意向标签、\`3\`=意向补充规则（至多一条），传其他值报错</td></tr><tr><td><span></span>tagName</td><td>String</td><td>50</td><td><span>是</span></td><td>高意向</td><td>意向等级名称，tagType为1时，**固定取值**：\`高意向\`、\`中意向\`、\`低意向\`、\`未明确\`、\`无意向\`；tagType为3时，可不填写</td></tr><tr><td><span></span>tagDescription</td><td>String</td><td>2000</td><td><span>是</span></td><td>高意向说明</td><td>判定规则正文（补充规则=跨等级判定规则全文），AI按此判定意向等级</td></tr><tr><td><span></span>customTags</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>-</td><td>自定义字段=从通话内容中按规则提取结构化信息</td></tr><tr><td><span></span>tagName</td><td>String</td><td>50</td><td><span>是</span></td><td>客户意向</td><td>提取字段名称，如&quot;客户预算&quot;、&quot;意向产品&quot;</td></tr><tr><td><span></span>tagDescription</td><td>String</td><td>2000</td><td><span>是</span></td><td>字段提取规则</td><td>提取规则，描述如何从对话中提取该字段值，AI按此执行提取</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;taskName&quot;: &quot;AI外呼任务001&quot;,
  &quot;userId&quot;: &quot;&quot;,
  &quot;execlDataList&quot;: [
    {
      &quot;customerName&quot;: &quot;张三&quot;,
      &quot;cellphone&quot;: &quot;13800000000&quot;,
      &quot;customerCompany&quot;: &quot;测试公司&quot;,
      &quot;position&quot;: &quot;经理&quot;,
      &quot;otherInfo&quot;: &quot;重要客户&quot;,
      &quot;additionalNotes&quot;: &quot;下午联系&quot;
    }
  ],
  &quot;startTime&quot;: &quot;2024-01-01 09:00:00&quot;,
  &quot;endTime&quot;: &quot;2024-01-01 18:00:00&quot;,
  &quot;maxCallNum&quot;: 1,
  &quot;isScheduled&quot;: 0,
  &quot;scheduledDays&quot;: &quot;1,2,3,4,5&quot;,
  &quot;scheduledTimePeriods&quot;: &quot;[{\\&quot;startTime\\&quot;:\\&quot;08:00\\&quot;,\\&quot;endTime\\&quot;:\\&quot;12:00\\&quot;}]&quot;,
  &quot;aiCallTaskClueAllocates&quot;: [
    {
      &quot;userId&quot;: &quot;demo-record-1052&quot;,
      &quot;seasType&quot;: 1,
      &quot;clueType&quot;: 1
    }
  ],
  &quot;intentionTemplateId&quot;: 1,
  &quot;intentionTags&quot;: [
    {
      &quot;tagType&quot;: 1,
      &quot;tagName&quot;: &quot;高意向&quot;,
      &quot;tagDescription&quot;: &quot;高意向说明&quot;
    }
  ],
  &quot;customTags&quot;: [
    {
      &quot;tagName&quot;: &quot;客户意向&quot;,
      &quot;tagDescription&quot;: &quot;字段提取规则&quot;
    }
  ]
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 基础类型<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div>该接口无body 字段</div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>200</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;保存成功&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>&quot;F3188D67C9DC4FB4B4D1FD9D21E539B7202611&quot;</span>
<span>}</span></pre></div></div><div><div><span></span>失败响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>400</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;任务名称不能为空&quot;</span>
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
PLAIN=&#39;{&quot;taskName&quot;:&quot;AI外呼任务001&quot;,&quot;userId&quot;:&quot;&quot;,&quot;execlDataList&quot;:[{&quot;customerName&quot;:&quot;张三&quot;,&quot;cellphone&quot;:&quot;13800000000&quot;,&quot;customerCompany&quot;:&quot;测试公司&quot;,&quot;position&quot;:&quot;经理&quot;,&quot;otherInfo&quot;:&quot;重要客户&quot;,&quot;additionalNotes&quot;:&quot;下午联系&quot;}],&quot;startTime&quot;:&quot;2024-01-01 09:00:00&quot;,&quot;endTime&quot;:&quot;2024-01-01 18:00:00&quot;,&quot;maxCallNum&quot;:1,&quot;isScheduled&quot;:0,&quot;scheduledDays&quot;:&quot;1,2,3,4,5&quot;,&quot;scheduledTimePeriods&quot;:&quot;[{\\&quot;startTime\\&quot;:\\&quot;08:00\\&quot;,\\&quot;endTime\\&quot;:\\&quot;12:00\\&quot;}]&quot;,&quot;aiCallTaskClueAllocates&quot;:[{&quot;userId&quot;:&quot;demo-record-1052&quot;,&quot;seasType&quot;:1,&quot;clueType&quot;:1}],&quot;intentionTemplateId&quot;:1,&quot;intentionTags&quot;:[{&quot;tagType&quot;:1,&quot;tagName&quot;:&quot;高意向&quot;,&quot;tagDescription&quot;:&quot;高意向说明&quot;}],&quot;customTags&quot;:[{&quot;tagName&quot;:&quot;客户意向&quot;,&quot;tagDescription&quot;:&quot;字段提取规则&quot;}]}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/aiCallOut/saveWebAiTask&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const I=n(p,[["render",q]]);export{g as __pageData,I as default};
