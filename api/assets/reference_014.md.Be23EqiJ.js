import{_ as a,C as e,o as s,c as o,j as d,a as p,E as i,a5 as r}from"./chunks/framework.BCVhNqiI.js";const g=JSON.parse('{"title":"创建部门","description":"部门管理","frontmatter":{"title":"创建部门","description":"部门管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/department/save","contentType":"application/json","request":"[\\n  {\\n    \\"id\\": \\"dept_001\\",\\n    \\"name\\": \\"示例人员\\",\\n    \\"pid\\": \\"dept_parent\\"\\n  }\\n]","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"finish\\",\\n  \\"body\\": {\\n    \\"success\\": [\\n      {\\n        \\"dept\\": {\\n          \\"id\\": \\"dept_001\\",\\n          \\"pid\\": \\"dept_parent\\",\\n          \\"name\\": \\"示例人员\\"\\n        },\\n        \\"msg\\": \\"新增成功\\"\\n      }\\n    ],\\n    \\"failed\\": [\\n      {\\n        \\"dept\\": {\\n          \\"id\\": \\"dept_002\\",\\n          \\"pid\\": \\"dept_parent\\",\\n          \\"name\\": \\"示例人员\\"\\n        },\\n        \\"msg\\": \\"父级部门不存在\\"\\n      }\\n    ]\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/014.md","filePath":"reference/014.md"}'),u={name:"reference/014.md"};function c(h,t,q,v,l,m){const n=e("ApiSandbox");return s(),o("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[p("创建部门"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 部门管理"),d("span",null,"采集日期 2026-11-26")],-1)),i(n),t[2]||(t[2]=r(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/department/save</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>1次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><h2 id="section-3">一、基础固定规则（全局通用）<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><p>1. <strong>顶级部门规则</strong></p><p>公司的顶级部门是创建企业时自动生成，不会变更，接口不对顶级部门执行新增、修改、删除操作。约定：<strong>空字符串 &quot;&quot; 代表顶级部门ID</strong>。</p><p>2. <strong>层级限制规则</strong></p><p>组织架构最大支持12级层级。</p><p>示例：测试企业科技有限公司（顶级1级）- 销售部（2级）- 北京销售部（3级）- 北京销售部朝阳分部（4级）- 北京销售部朝阳分部A小组（5级）</p><p>3. <strong>支持操作</strong></p><p>仅支持：新增部门、修改部门名称。</p><p>4. <strong>不支持操作</strong></p><p>不支持直接移动部门。如需调整部门归属，先删除原有部门，再重新新增。</p><p>5. <strong>同级重名限制</strong></p><p>同一个父部门下，不允许存在名称相同的下级部门。例：销售部下不能同时存在两个北京销售部。</p><p>6. <strong>操作注意事项</strong></p><p>禁止在PC端手动新建部门，PC端新建部门会缺失ID，查询时会出现异常，部门新增统一通过接口执行。</p><h2 id="section-4">二、数据上传异常处理规则<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><p>批量上传部门数据分为两类异常：全局异常、单条数据异常。</p><h3 id="section-5">（一）全局异常：命中任意一条，全部数据不保存，直接返回错误<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><p>1. 上传数据集合为空；</p><p>2. 任意一条数据id为空或name为空；</p><p>3. 上传集合内存在重复的部门id；</p><p>4. 单条数据id与pid相同（自引用）。</p><h3 id="section-6">（二）单条异常：仅本条数据保存失败，其余正常数据正常入库<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h3><p>1. 本条pid对应的上级部门不存在；</p><p>2. 父部门下已存在同名下级部门。</p></div></section><section><h2 id="section-7">请求参数（数组元素）<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h2><div><span></span><div><div>请求体为对象数组（List），以下为每个数组元素的字段定义</div></div></div><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>id</td><td>String</td><td>32</td><td><span>是</span></td><td>dept_001</td><td>部门ID（三方部门标识 provider_id），唯一标识，不可重复</td></tr><tr><td>name</td><td>String</td><td>128</td><td><span>是</span></td><td>示例人员</td><td>部门名称，同一父级下不可重复</td></tr><tr><td>pid</td><td>String</td><td>32</td><td>否</td><td>dept_parent</td><td>父部门ID（三方标识）；为空则作为企业根部门的下级</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-8">请求示例<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h2><h3 id="section-9">请求体 JSON（数组）<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>[
  {
    &quot;id&quot;: &quot;dept_001&quot;,
    &quot;name&quot;: &quot;示例人员&quot;,
    &quot;pid&quot;: &quot;dept_parent&quot;
  }
]</pre></div></section><section><h2 id="section-10">返回结果<a class="header-anchor" href="#section-10" aria-label="本节链接"></a></h2><h3 id="section-11">通用响应结构<a class="header-anchor" href="#section-11" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-12">body 对象字段<a class="header-anchor" href="#section-12" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>success</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>[...]</td><td>成功保存的部门列表</td></tr><tr><td><span></span>dept</td><td>Object</td><td>-</td><td><span>是</span></td><td>{...}</td><td>部门信息（回显入参）</td></tr><tr><td><span></span>id</td><td>String</td><td>32</td><td><span>是</span></td><td>dept_001</td><td>部门ID</td></tr><tr><td><span></span>pid</td><td>String</td><td>32</td><td>否</td><td>dept_parent</td><td>父部门ID</td></tr><tr><td><span></span>name</td><td>String</td><td>128</td><td><span>是</span></td><td>示例人员</td><td>部门名称</td></tr><tr><td><span></span>msg</td><td>String</td><td>50</td><td><span>是</span></td><td>新增成功</td><td>该条处理结果说明</td></tr><tr><td><span></span>failed</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>[...]</td><td>保存失败的部门列表</td></tr><tr><td><span></span>dept</td><td>Object</td><td>-</td><td><span>是</span></td><td>{...}</td><td>部门信息（回显入参）</td></tr><tr><td><span></span>id</td><td>String</td><td>32</td><td><span>是</span></td><td>dept_002</td><td>部门ID</td></tr><tr><td><span></span>pid</td><td>String</td><td>32</td><td>否</td><td>dept_parent</td><td>父部门ID</td></tr><tr><td><span></span>name</td><td>String</td><td>128</td><td><span>是</span></td><td>示例人员</td><td>部门名称</td></tr><tr><td><span></span>msg</td><td>String</td><td>50</td><td><span>是</span></td><td>父级部门不存在</td><td>失败原因</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-13">响应示例<a class="header-anchor" href="#section-13" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;finish&quot;,
  &quot;body&quot;: {
    &quot;success&quot;: [
      {
        &quot;dept&quot;: {
          &quot;id&quot;: &quot;dept_001&quot;,
          &quot;pid&quot;: &quot;dept_parent&quot;,
          &quot;name&quot;: &quot;示例人员&quot;
        },
        &quot;msg&quot;: &quot;新增成功&quot;
      }
    ],
    &quot;failed&quot;: [
      {
        &quot;dept&quot;: {
          &quot;id&quot;: &quot;dept_002&quot;,
          &quot;pid&quot;: &quot;dept_parent&quot;,
          &quot;name&quot;: &quot;示例人员&quot;
        },
        &quot;msg&quot;: &quot;父级部门不存在&quot;
      }
    ]
  }
}</pre></div></div><div><div><span></span>失败响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>500</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;&lt;error message&gt;&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>null</span>
<span>}</span></pre></div></div></div></section><section><h2 id="section-14">示例代码<a class="header-anchor" href="#section-14" aria-label="本节链接"></a></h2><div><div><div><div><span>cURL</span><span>Node.js</span><span>Python</span><span>Java</span><span>PHP</span><span>Go</span></div></div><div><span><span></span>复制</span></div></div><pre># V3 接口(签名 + 整包 AES 加密)：sign = md5(signKey + companyCode + userId + timestamp)，请求头用 userId；body 需 AES-128-ECB-PKCS5 加密(密钥 = md5(companyCode+signKey+userId+timestamp) 的 hex 解码 16 字节，密文 URL-safe Base64 无填充)，POST 封装为 {&quot;reqCipherBody&quot;:&quot;&lt;密文&gt;&quot;}，GET 密文放 query 参数 reqCipherBody，并加头 X-Request-Encrypted: true。multipart/form-data 例外：明文表单发送，不加密、不加该头。请替换占位符。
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
PLAIN=&#39;[{&quot;id&quot;:&quot;dept_001&quot;,&quot;name&quot;:&quot;示例人员&quot;,&quot;pid&quot;:&quot;dept_parent&quot;}]&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/department/save&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const b=a(u,[["render",c]]);export{g as __pageData,b as default};
