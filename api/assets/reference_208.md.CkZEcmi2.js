import{_ as n,C as o,o as a,c as s,j as d,a as r,E as p,a5 as i}from"./chunks/framework.BCVhNqiI.js";const g=JSON.parse('{"title":"查询企业微信客户列表","description":"企业微信管理","frontmatter":{"title":"查询企业微信客户列表","description":"企业微信管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/corpWechat/customerListV2","contentType":"application/json","request":"{\\n  \\"corpId\\": \\"1112\\",\\n  \\"pageSize\\": 100,\\n  \\"nextId\\": 0\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"success\\",\\n  \\"body\\": {\\n    \\"overviews\\": [\\n      {\\n        \\"id\\": 1004,\\n        \\"customerId\\": \\"demo-record-1117\\",\\n        \\"customername\\": \\"示例人员\\",\\n        \\"customerType\\": \\"1\\",\\n        \\"customerAvatar\\": \\"https://example.invalid/resource...\\",\\n        \\"userId\\": \\"demo-record-1118\\",\\n        \\"username\\": \\"张三\\",\\n        \\"headUrl\\": \\"https://example.invalid/resource...\\",\\n        \\"departmentId\\": \\"1\\",\\n        \\"departmentName\\": \\"销售部\\",\\n        \\"remark\\": \\"重要客户\\",\\n        \\"remarkMobiles\\": \\"13800000000,13800000000\\",\\n        \\"description\\": \\"\\",\\n        \\"corpId\\": \\"1112\\",\\n        \\"corpName\\": \\"测试企业\\",\\n        \\"gender\\": \\"1\\",\\n        \\"addWay\\": 1,\\n        \\"addTime\\": 1704067200,\\n        \\"isDel\\": \\"1\\",\\n        \\"customerDel\\": 0,\\n        \\"delTime\\": \\"\\",\\n        \\"archived\\": \\"2\\",\\n        \\"agreeStatus\\": \\"Agree\\",\\n        \\"lastUpdate\\": \\"2024-10-08 12:00:00\\",\\n        \\"ykUserName\\": \\"张三\\",\\n        \\"ykPhone\\": \\"13800000000\\",\\n        \\"effectiveContactTimes\\": 5,\\n        \\"sourceTypeNew\\": 3,\\n        \\"nextId\\": 1234567890\\n      }\\n    ],\\n    \\"page\\": 1,\\n    \\"totalCount\\": 0,\\n    \\"pageCount\\": 10\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/208.md","filePath":"reference/208.md"}'),u={name:"reference/208.md"};function c(q,t,v,h,l,m){const e=o("ApiSandbox");return a(),s("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[r("查询企业微信客户列表"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 企业微信管理"),d("span",null,"采集日期 2026-11-26")],-1)),p(e),t[2]||(t[2]=i(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><div>该文档已标记过期（2026-12-17）</div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/corpWechat/customerListV2</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>1次/分钟</td></tr><tr><th>过期信息</th><td>将于 2026-12-17 过期</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>接口描述：企业微信客户列表分页查询接口，采用游标分页方式，使用nextId作为游标实现高效数据拉取</p><p>⚠️重要通知：该接口现已停止对外提供服务，将于2026年12月17日正式下线，请尽快切换新版接口【批量拉取企微客户列表数据(基于游标)】，接口地址：/open/v3/corpWechat/fetchCustomerList 完成对接。</p><p>使用流程：</p><p>1. 首次调用时，nextId赋值为null；</p><p>2. 接口返回数据列表，记录最后一条数据的nextId；</p><p>3. 下一次查询将保存的nextId传入参数；</p><p>4. 循环执行2、3步骤，直到返回空数据，代表全部数据拉取完毕。</p><p>注意事项：</p><p>1、游标分页不支持跳页查询，数据只能按顺序连续拉取；</p><p>2、pageSize推荐设置10~100，最大不可超过2000。</p><p>⚠️注意控制调用频率，以免触发平台安全机制，导致接口封禁，影响业务正常使用。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>corpId</td><td>String</td><td>64</td><td>否</td><td>1112</td><td>企微公司编码</td></tr><tr><td>pageSize</td><td>Number</td><td>10</td><td>否</td><td>100</td><td>每页条数，默认10，最大2000</td></tr><tr><td>nextId</td><td>Number</td><td>20</td><td>否</td><td>-</td><td>增量查询游标ID（首次为空，后续传上次返回的最后一条nextId）</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;corpId&quot;: &quot;1112&quot;,
  &quot;pageSize&quot;: 100,
  &quot;nextId&quot;: 0
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>page</td><td>Number</td><td>10</td><td><span>是</span></td><td>1</td><td>当前页码</td></tr><tr><td><span></span>pageCount</td><td>Number</td><td>10</td><td><span>是</span></td><td>10</td><td>总页数</td></tr><tr><td><span></span>totalCount</td><td>Number</td><td>20</td><td><span>是</span></td><td>0</td><td>总记录数</td></tr><tr><td><span></span>overviews</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>[...]</td><td>外部联系人列表</td></tr><tr><td><span></span>id</td><td>Number</td><td>20</td><td><span>是</span></td><td>1004</td><td>主键</td></tr><tr><td><span></span>customerId</td><td>String</td><td>64</td><td><span>是</span></td><td>demo-record-1117</td><td>外部联系人ID</td></tr><tr><td><span></span>customername</td><td>String</td><td>100</td><td><span>是</span></td><td>示例人员</td><td>客户企微账号昵称</td></tr><tr><td><span></span>customerType</td><td>String</td><td>3</td><td>否</td><td>1</td><td>类型：1微信用户、2企业微信用户</td></tr><tr><td><span></span>customerAvatar</td><td>String</td><td>500</td><td>否</td><td>https://example.invalid/resource...</td><td>客户头像</td></tr><tr><td><span></span>userId</td><td>String</td><td>64</td><td><span>是</span></td><td>demo-record-1118</td><td>企业成员UserID</td></tr><tr><td><span></span>username</td><td>String</td><td>50</td><td><span>是</span></td><td>张三</td><td>员工企微账号昵称</td></tr><tr><td><span></span>headUrl</td><td>String</td><td>500</td><td>否</td><td>https://example.invalid/resource...</td><td>企业成员头像</td></tr><tr><td><span></span>departmentId</td><td>String</td><td>64</td><td>否</td><td>1</td><td>部门ID</td></tr><tr><td><span></span>departmentName</td><td>String</td><td>500</td><td>否</td><td>销售部</td><td>部门名称</td></tr><tr><td><span></span>remark</td><td>String</td><td>200</td><td>否</td><td>重要客户</td><td>备注名</td></tr><tr><td><span></span>remarkMobiles</td><td>String</td><td>500</td><td>否</td><td>13800000000,13800000000</td><td>备注手机号（逗号分隔）</td></tr><tr><td><span></span>description</td><td>String</td><td>500</td><td>否</td><td>-</td><td>描述</td></tr><tr><td><span></span>corpId</td><td>String</td><td>64</td><td>否</td><td>1112</td><td>企微公司编码</td></tr><tr><td><span></span>corpName</td><td>String</td><td>200</td><td>否</td><td>测试企业</td><td>企业微信名称</td></tr><tr><td><span></span>gender</td><td>String</td><td>3</td><td>否</td><td>1</td><td>性别：0未知、1男、2女</td></tr><tr><td><span></span>addWay</td><td>Number</td><td>10</td><td>否</td><td>1</td><td>添加来源编码</td></tr><tr><td><span></span>addTime</td><td>Number</td><td>20</td><td>否</td><td>1704067200</td><td>添加时间（秒级时间戳）</td></tr><tr><td><span></span>isDel</td><td>String</td><td>3</td><td>否</td><td>1</td><td>删除状态：1未删除、2已删除</td></tr><tr><td><span></span>customerDel</td><td>Number</td><td>3</td><td>否</td><td>0</td><td>是否被客户删除：0未删除、1客户删除员工</td></tr><tr><td><span></span>delTime</td><td>String</td><td>20</td><td>否</td><td>-</td><td>流失时间</td></tr><tr><td><span></span>archived</td><td>String</td><td>3</td><td>否</td><td>2</td><td>会话存档状态：0全部、1没有、2有</td></tr><tr><td><span></span>agreeStatus</td><td>String</td><td>20</td><td>否</td><td>Agree</td><td>会话存档同意状态</td></tr><tr><td><span></span>lastUpdate</td><td>String</td><td>20</td><td>否</td><td>2024-10-08 12:00:00</td><td>最新消息时间</td></tr><tr><td><span></span>ykUserName</td><td>String</td><td>50</td><td>否</td><td>张三</td><td>员工姓名</td></tr><tr><td><span></span>ykPhone</td><td>String</td><td>20</td><td>否</td><td>13800000000</td><td>员工手机号</td></tr><tr><td><span></span>effectiveContactTimes</td><td>Number</td><td>10</td><td>否</td><td>5</td><td>有效沟通次数</td></tr><tr><td><span></span>sourceTypeNew</td><td>Number</td><td>3</td><td>否</td><td>3</td><td>来源：1企微官方、2微小助、3企业微信自研</td></tr><tr><td><span></span>nextId</td><td>Number</td><td>20</td><td>否</td><td>1234567890</td><td>游标ID（增量查询的起始点）</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;success&quot;,
  &quot;body&quot;: {
    &quot;overviews&quot;: [
      {
        &quot;id&quot;: 1004,
        &quot;customerId&quot;: &quot;demo-record-1117&quot;,
        &quot;customername&quot;: &quot;示例人员&quot;,
        &quot;customerType&quot;: &quot;1&quot;,
        &quot;customerAvatar&quot;: &quot;https://example.invalid/resource...&quot;,
        &quot;userId&quot;: &quot;demo-record-1118&quot;,
        &quot;username&quot;: &quot;张三&quot;,
        &quot;headUrl&quot;: &quot;https://example.invalid/resource...&quot;,
        &quot;departmentId&quot;: &quot;1&quot;,
        &quot;departmentName&quot;: &quot;销售部&quot;,
        &quot;remark&quot;: &quot;重要客户&quot;,
        &quot;remarkMobiles&quot;: &quot;13800000000,13800000000&quot;,
        &quot;description&quot;: &quot;&quot;,
        &quot;corpId&quot;: &quot;1112&quot;,
        &quot;corpName&quot;: &quot;测试企业&quot;,
        &quot;gender&quot;: &quot;1&quot;,
        &quot;addWay&quot;: 1,
        &quot;addTime&quot;: 1704067200,
        &quot;isDel&quot;: &quot;1&quot;,
        &quot;customerDel&quot;: 0,
        &quot;delTime&quot;: &quot;&quot;,
        &quot;archived&quot;: &quot;2&quot;,
        &quot;agreeStatus&quot;: &quot;Agree&quot;,
        &quot;lastUpdate&quot;: &quot;2024-10-08 12:00:00&quot;,
        &quot;ykUserName&quot;: &quot;张三&quot;,
        &quot;ykPhone&quot;: &quot;13800000000&quot;,
        &quot;effectiveContactTimes&quot;: 5,
        &quot;sourceTypeNew&quot;: 3,
        &quot;nextId&quot;: 1234567890
      }
    ],
    &quot;page&quot;: 1,
    &quot;totalCount&quot;: 0,
    &quot;pageCount&quot;: 10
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
PLAIN=&#39;{&quot;corpId&quot;:&quot;1112&quot;,&quot;pageSize&quot;:100,&quot;nextId&quot;:0}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/corpWechat/customerListV2&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const b=n(u,[["render",c]]);export{g as __pageData,b as default};
