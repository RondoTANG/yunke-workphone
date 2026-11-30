import{_ as s,C as a,o as e,c as o,j as d,a as p,E as r,a5 as i}from"./chunks/framework.BCVhNqiI.js";const S=JSON.parse('{"title":"获取客户写跟进记录失败数据","description":"客户管理","frontmatter":{"title":"获取客户写跟进记录失败数据","description":"客户管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/sync/getFailedFollowUps","contentType":"application/json","request":"{\\n  \\"size\\": 100,\\n  \\"autoDelete\\": true,\\n  \\"sort\\": true\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"success\\",\\n  \\"body\\": {\\n    \\"size\\": 100,\\n    \\"total\\": 50,\\n    \\"records\\": [\\n      {\\n        \\"id\\": \\"demo-record-1037\\",\\n        \\"customerId\\": \\"demo-record-1025\\",\\n        \\"userId\\": \\"demo-record-1026\\",\\n        \\"createdTime\\": \\"2026-07-01 10:00:00\\",\\n        \\"phone\\": \\"13800000000\\",\\n        \\"userPhone\\": \\"13800000000\\",\\n        \\"followUpInfo\\": {\\n          \\"text\\": \\"客户意向度较高\\",\\n          \\"imgList\\": [\\n            \\"[\\\\\\"https://example.invalid/resource\\\\\\"]\\"\\n          ],\\n          \\"annexList\\": [\\n            \\"[\\\\\\"https://example.invalid/resource\\\\\\"]\\"\\n          ],\\n          \\"positioning\\": {\\n            \\"lat\\": 39.9042,\\n            \\"loc\\": 116.4074,\\n            \\"address\\": \\"示例地址\\"\\n          }\\n        }\\n      }\\n    ],\\n    \\"batchId\\": \\"batch_001\\"\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/068.md","filePath":"reference/068.md"}'),u={name:"reference/068.md"};function c(q,t,l,h,v,m){const n=a("ApiSandbox");return e(),o("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[p("获取客户写跟进记录失败数据"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 客户管理"),d("span",null,"采集日期 2026-11-26")],-1)),r(n),t[2]||(t[2]=i(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/sync/getFailedFollowUps</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>1次/秒</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>获取客户跟进记录推送失败数据接口，用于拉取跟进记录推送失败的数据。</p><p>1、推送失败的数据，系统会记录对应数据ID；</p><p>2、调用该接口可按指定条数查询失败数据，支持两种清理方式：拉取后自动删除、手动删除；</p><p>3、选择手动删除模式，接口会返回batchId，拿到batchId后调用<code>/sync/removeFailedCallRecordsByBatchId</code>，再查询下一批失败数据，可参考【客户管理-删除同步失败的客户写跟进记录】接口。</p><p>异常记录留存说明:</p><p>推送失败、保存失败的异常记录仅保留 30天。记录满 30 天后系统自动删除，删除后无法恢复，请在有效期内排查异常并重推数据。</p><p><br></p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>size</td><td>Number</td><td>20</td><td>否</td><td>100</td><td>每页大小，最大100</td></tr><tr><td>autoDelete</td><td>Boolean</td><td>-</td><td>否</td><td>true</td><td>是否自动删除已拉取的失败记录，默认true</td></tr><tr><td>sort</td><td>Boolean</td><td>-</td><td>否</td><td>true</td><td>是否排序</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;size&quot;</span>: <span>100</span><span>,</span>
  <span>&quot;autoDelete&quot;</span>: <span>true</span><span>,</span>
  <span>&quot;sort&quot;</span>: <span>true</span>
<span>}</span></pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>size</td><td>Number</td><td>20</td><td>否</td><td>100</td><td>每页大小</td></tr><tr><td><span></span>total</td><td>Number</td><td>20</td><td>否</td><td>50</td><td>失败记录总数</td></tr><tr><td><span></span>records</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>-</td><td>失败记录列表</td></tr><tr><td><span></span>id</td><td>String</td><td>32</td><td>否</td><td>demo-record-1037</td><td>时间轴记录ID</td></tr><tr><td><span></span>customerId</td><td>String</td><td>64</td><td>否</td><td>demo-record-1025</td><td>三方客户ID，V3转换自providerId</td></tr><tr><td><span></span>userId</td><td>String</td><td>64</td><td>否</td><td>demo-record-1026</td><td>跟进人ID，V3转换自partnerId</td></tr><tr><td><span></span>createdTime</td><td>String</td><td>20</td><td>否</td><td>2026-07-01 10:00:00</td><td>跟进记录创建时间</td></tr><tr><td><span></span>phone</td><td>String</td><td>20</td><td>否</td><td>13800000000</td><td>客户手机号</td></tr><tr><td><span></span>userPhone</td><td>String</td><td>20</td><td>否</td><td>13800000000</td><td>跟进人手机号</td></tr><tr><td><span></span>followUpInfo</td><td>Object</td><td>-</td><td>否</td><td>-</td><td>写跟进信息详情</td></tr><tr><td><span></span>text</td><td>String</td><td>1000</td><td>否</td><td>客户意向度较高</td><td>跟进文本内容，最多1000字</td></tr><tr><td><span></span>imgList</td><td>Array&lt;String&gt;</td><td>-</td><td>否</td><td>[&quot;https://example.invalid/resource&quot;]</td><td>图片URL列表，最多20张</td></tr><tr><td><span></span>annexList</td><td>Array&lt;String&gt;</td><td>-</td><td>否</td><td>[&quot;https://example.invalid/resource&quot;]</td><td>附件URL列表，最多10个</td></tr><tr><td><span></span>positioning</td><td>Object</td><td>-</td><td>否</td><td>-</td><td>定位信息</td></tr><tr><td><span></span>lat</td><td>Number</td><td>20</td><td>否</td><td>39.9042</td><td>纬度</td></tr><tr><td><span></span>loc</td><td>Number</td><td>20</td><td>否</td><td>116.4074</td><td>经度</td></tr><tr><td><span></span>address</td><td>String</td><td>200</td><td>否</td><td>示例地址</td><td>地址</td></tr><tr><td><span></span>batchId</td><td>String</td><td>32</td><td>否</td><td>batch_001</td><td>批次ID，仅autoDelete=false时返回</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;success&quot;,
  &quot;body&quot;: {
    &quot;size&quot;: 100,
    &quot;total&quot;: 50,
    &quot;records&quot;: [
      {
        &quot;id&quot;: &quot;demo-record-1037&quot;,
        &quot;customerId&quot;: &quot;demo-record-1025&quot;,
        &quot;userId&quot;: &quot;demo-record-1026&quot;,
        &quot;createdTime&quot;: &quot;2026-07-01 10:00:00&quot;,
        &quot;phone&quot;: &quot;13800000000&quot;,
        &quot;userPhone&quot;: &quot;13800000000&quot;,
        &quot;followUpInfo&quot;: {
          &quot;text&quot;: &quot;客户意向度较高&quot;,
          &quot;imgList&quot;: [
            &quot;[\\&quot;https://example.invalid/resource\\&quot;]&quot;
          ],
          &quot;annexList&quot;: [
            &quot;[\\&quot;https://example.invalid/resource\\&quot;]&quot;
          ],
          &quot;positioning&quot;: {
            &quot;lat&quot;: 39.9042,
            &quot;loc&quot;: 116.4074,
            &quot;address&quot;: &quot;示例地址&quot;
          }
        }
      }
    ],
    &quot;batchId&quot;: &quot;batch_001&quot;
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

curl <span>-X</span> POST <span>&#39;https://open2.yunkecn.com/open/v3/sync/getFailedFollowUps&#39;</span> <span>\\</span>
  <span>-H</span> <span>&quot;X-Request-Encrypted: true&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;company: \${COMPANY_CODE}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;userId: \${USER_ID}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;timestamp: \${TIMESTAMP}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;sign: \${SIGN}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;Content-Type: application/json&quot;</span> <span>\\</span>
  <span>-d</span> <span>&quot;$BODY&quot;</span></pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const I=s(u,[["render",c]]);export{S as __pageData,I as default};
