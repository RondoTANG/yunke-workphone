import{_ as d,C as s,o as p,c as e,j as n,a as o,E as i,a5 as r}from"./chunks/framework.BCVhNqiI.js";const b=JSON.parse('{"title":"SIP话术-查看详情","description":"SIP外呼任务","frontmatter":{"title":"SIP话术-查看详情","description":"SIP外呼任务","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/aiCallOut/sip/script/detail","contentType":"application/json","request":"{\\n  \\"id\\": \\"00000000000000000000000000000429\\"\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"成功\\",\\n  \\"body\\": {\\n    \\"seatId\\": \\"950E…D381\\",\\n    \\"aiCallSeats\\": {\\n      \\"id\\": \\"950E…D381\\",\\n      \\"seatName\\": \\"售前咨询话术\\",\\n      \\"seatType\\": 1,\\n      \\"ownerId\\": \\"B473…F0D4\\",\\n      \\"callType\\": 1,\\n      \\"formType\\": 2,\\n      \\"bigModelType\\": 1,\\n      \\"enableStatus\\": 1,\\n      \\"useStatus\\": 0,\\n      \\"companyCode\\": \\"434q64\\"\\n    },\\n    \\"scriptInfoList\\": [\\n      {\\n        \\"modelType\\": 11,\\n        \\"enableStatus\\": 1,\\n        \\"timeValue\\": 12,\\n        \\"seatsOpeningSetting\\": {\\n          \\"contentList\\": [\\n            \\"[\\\\\\"您好，我是智能助手\\\\\\"]\\"\\n          ]\\n        },\\n        \\"seatsInterruptSetting\\": {\\n          \\"openingInterruptDelay\\": 5000\\n        },\\n        \\"seatId\\": \\"950E…D381\\",\\n        \\"createTime\\": 1788917598000,\\n        \\"updateTime\\": 1788917598000\\n      }\\n    ]\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/129.md","filePath":"reference/129.md"}'),u={name:"reference/129.md"};function c(l,t,q,v,h,m){const a=s("ApiSandbox");return p(),e("div",null,[t[0]||(t[0]=n("h1",{id:"top"},[o("SIP话术-查看详情"),n("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=n("div",{class:"source-note"},[n("span",null,"API文档 / AI外呼管理 / SIP外呼任务"),n("span",null,"采集日期 2026-11-26")],-1)),i(a),t[2]||(t[2]=r(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/aiCallOut/sip/script/detail</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>无限制</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><div><ul><li><p>查看 SIP话术完整配置（含基础信息与全部配置项解析结果），编辑话术前获取当前配置用。</p><p><br></p></li></ul></div><p><br></p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>id</td><td>String</td><td>32</td><td><span>是</span></td><td>00000000000000000000000000000429</td><td>话术ID</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;id&quot;: &quot;00000000000000000000000000000429&quot;
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>seatId</td><td>String</td><td>32</td><td><span>是</span></td><td>950E…D381</td><td>话术ID</td></tr><tr><td><span></span>aiCallSeats</td><td>Object</td><td>-</td><td><span>是</span></td><td>-</td><td>话术基础信息（坐席全量字段）</td></tr><tr><td><span></span>id</td><td>String</td><td>32</td><td><span>是</span></td><td>950E…D381</td><td>话术ID</td></tr><tr><td><span></span>seatName</td><td>String</td><td>64</td><td><span>是</span></td><td>售前咨询话术</td><td>话术名称</td></tr><tr><td><span></span>seatType</td><td>Number</td><td>1</td><td><span>是</span></td><td>1</td><td>话术归属类型：1=企业，2=部门，3=个人</td></tr><tr><td><span></span>ownerId</td><td>String</td><td>32</td><td><span>是</span></td><td>B473…F0D4</td><td>归属ID（平台内部ID：企业话术为企业顶级部门ID，非创建时传入的外部ID）</td></tr><tr><td><span></span>callType</td><td>Number</td><td>1</td><td><span>是</span></td><td>1</td><td>外呼类型：1=呼出，2=呼入</td></tr><tr><td><span></span>formType</td><td>Number</td><td>1</td><td><span>是</span></td><td>2</td><td>表单类型：1=表单模式，2=自由模式</td></tr><tr><td><span></span>bigModelType</td><td>Number</td><td>1</td><td><span>是</span></td><td>1</td><td>大模型类型：1=豆包</td></tr><tr><td><span></span>enableStatus</td><td>Number</td><td>1</td><td><span>是</span></td><td>1</td><td>是否启用：0=停用，1=启用</td></tr><tr><td><span></span>useStatus</td><td>Number</td><td>1</td><td><span>是</span></td><td>0</td><td>使用状态：0=未使用，1=使用中</td></tr><tr><td><span></span>companyCode</td><td>String</td><td>32</td><td><span>是</span></td><td>434q64</td><td>企业码（系统写入）</td></tr><tr><td><span></span>scriptInfoList</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>-</td><td>配置项列表（下游返回配置项全量字段，未配置的modelType项不返回；每项均返回所有嵌套对象，仅本modelType对应的对象携带有效值）</td></tr><tr><td><span></span>modelType</td><td>Number</td><td>1</td><td><span>是</span></td><td>11</td><td>配置类型：11=开场白，12=打断设置，15=无应答自动挂断，17=联网能力（按话术实际配置返回）</td></tr><tr><td><span></span>enableStatus</td><td>Number</td><td>1</td><td><span>是</span></td><td>1</td><td>启用开关：0=停用，1=启用</td></tr><tr><td><span></span>timeValue</td><td>Number</td><td>11</td><td>否</td><td>12</td><td>无应答自动挂断秒数（modelType=15返回）</td></tr><tr><td><span></span>seatsOpeningSetting</td><td>Object</td><td>-</td><td><span>是</span></td><td>-</td><td>开场白配置（modelType=11有效）</td></tr><tr><td><span></span>contentList</td><td>Array&lt;String&gt;</td><td>-</td><td><span>是</span></td><td>[&quot;您好，我是智能助手&quot;]</td><td>开场白文本列表（通话恒取第一条）</td></tr><tr><td><span></span>seatsInterruptSetting</td><td>Object</td><td>-</td><td><span>是</span></td><td>-</td><td>打断设置（modelType=12有效）</td></tr><tr><td><span></span>openingInterruptDelay</td><td>Number</td><td>11</td><td><span>是</span></td><td>5000</td><td>开场白阶段可打断延迟（毫秒，实际生效值）</td></tr><tr><td><span></span>seatId</td><td>String</td><td>32</td><td><span>是</span></td><td>950E…D381</td><td>所属话术ID</td></tr><tr><td><span></span>createTime</td><td>Number</td><td>11</td><td><span>是</span></td><td>1788917598000</td><td>创建时间（毫秒时间戳）</td></tr><tr><td><span></span>updateTime</td><td>Number</td><td>11</td><td><span>是</span></td><td>1788917598000</td><td>更新时间（毫秒时间戳）</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>200</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;成功&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>{</span>
    <span>&quot;seatId&quot;</span>: <span>&quot;950E…D381&quot;</span><span>,</span>
    <span>&quot;aiCallSeats&quot;</span>: <span>{</span>
      <span>&quot;id&quot;</span>: <span>&quot;950E…D381&quot;</span><span>,</span>
      <span>&quot;seatName&quot;</span>: <span>&quot;售前咨询话术&quot;</span><span>,</span>
      <span>&quot;seatType&quot;</span>: <span>1</span><span>,</span>
      <span>&quot;ownerId&quot;</span>: <span>&quot;B473…F0D4&quot;</span><span>,</span>
      <span>&quot;callType&quot;</span>: <span>1</span><span>,</span>
      <span>&quot;formType&quot;</span>: <span>2</span><span>,</span>
      <span>&quot;bigModelType&quot;</span>: <span>1</span><span>,</span>
      <span>&quot;enableStatus&quot;</span>: <span>1</span><span>,</span>
      <span>&quot;useStatus&quot;</span>: <span>0</span><span>,</span>
      <span>&quot;companyCode&quot;</span>: <span>&quot;434q64&quot;</span>
    <span>}</span><span>,</span>
    <span>&quot;scriptInfoList&quot;</span>: <span>[</span>
      <span>{</span>
        <span>&quot;modelType&quot;</span>: <span>11</span><span>,</span>
        <span>&quot;enableStatus&quot;</span>: <span>1</span><span>,</span>
        <span>&quot;timeValue&quot;</span>: <span>12</span><span>,</span>
        <span>&quot;seatsOpeningSetting&quot;</span>: <span>{</span>
          <span>&quot;contentList&quot;</span>: <span>[</span>
            <span>&quot;[\\&quot;您好，我是智能助手\\&quot;]&quot;</span>
          <span>]</span>
        <span>}</span><span>,</span>
        <span>&quot;seatsInterruptSetting&quot;</span>: <span>{</span>
          <span>&quot;openingInterruptDelay&quot;</span>: <span>5000</span>
        <span>}</span><span>,</span>
        <span>&quot;seatId&quot;</span>: <span>&quot;950E…D381&quot;</span><span>,</span>
        <span>&quot;createTime&quot;</span>: <span>1788917598000</span><span>,</span>
        <span>&quot;updateTime&quot;</span>: <span>1788917598000</span>
      <span>}</span>
    <span>]</span>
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
PLAIN=&#39;{&quot;id&quot;:&quot;00000000000000000000000000000429&quot;}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/aiCallOut/sip/script/detail&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const y=d(u,[["render",c]]);export{b as __pageData,y as default};
