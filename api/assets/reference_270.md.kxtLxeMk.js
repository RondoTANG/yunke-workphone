import{_ as o,C as e,o as s,c as a,j as d,a as u,E as r,a5 as i}from"./chunks/framework.BCVhNqiI.js";const S=JSON.parse('{"title":"小红书新建拓客任务","description":"微小助营销管理","frontmatter":{"title":"小红书新建拓客任务","description":"微小助营销管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/wxz/task/xhs/createExpansionTaskLast","contentType":"application/json","request":"{\\n  \\"taskName\\": \\"新版小红书运营任务\\",\\n  \\"startTime\\": \\"2024-01-01 09:00:00\\",\\n  \\"endTime\\": \\"2024-12-31 18:00:00\\",\\n  \\"doMansElement\\": [\\n    {\\n      \\"id\\": \\"demo-record-1130\\",\\n      \\"pid\\": \\"dept001\\",\\n      \\"name\\": \\"张三\\",\\n      \\"isDept\\": \\"false\\"\\n    }\\n  ],\\n  \\"expansionConfig\\": {\\n    \\"industry\\": \\"美妆\\",\\n    \\"followMax\\": 100,\\n    \\"keywords\\": [\\n      \\"口红\\",\\n      \\"护肤\\"\\n    ],\\n    \\"comments\\": [\\n      \\"好评\\"\\n    ],\\n    \\"directMsgs\\": [\\n      \\"欢迎了解\\"\\n    ],\\n    \\"locations\\": [\\n      \\"北京\\"\\n    ],\\n    \\"searchSortCriteria\\": 0,\\n    \\"searchContentType\\": 0,\\n    \\"publicationDay\\": -1,\\n    \\"commentDay\\": -1,\\n    \\"skipAuthorSwitch\\": 0,\\n    \\"filterExecutedSwitch\\": 0,\\n    \\"filterAdsSponsor\\": 0,\\n    \\"followerMinSwitch\\": 0,\\n    \\"followerMin\\": 100,\\n    \\"ageGroupSwitch\\": 0,\\n    \\"ageGroupMin\\": 18,\\n    \\"ageGroupMax\\": 45,\\n    \\"sex\\": 0,\\n    \\"likeFrequency\\": 2,\\n    \\"replyFrequency\\": 2,\\n    \\"followFrequency\\": 2,\\n    \\"messageFrequency\\": 2,\\n    \\"executeFrequencyMin\\": 5,\\n    \\"executeFrequencyMax\\": 15,\\n    \\"directMsgSwitch\\": 0,\\n    \\"directMsgAiSwitch\\": 0,\\n    \\"commentSwitch\\": 0,\\n    \\"commentAiSwitch\\": 0,\\n    \\"position\\": \\"北京,朝阳区\\",\\n    \\"identity\\": \\"美妆博主\\",\\n    \\"style\\": \\"亲切自然\\",\\n    \\"industryStrategy\\": 1,\\n    \\"industrySource\\": 1,\\n    \\"brand\\": \\"花西子\\",\\n    \\"competitor\\": \\"完美日记\\",\\n    \\"contentDesc\\": \\"国风彩妆\\",\\n    \\"scene\\": \\"美妆推荐\\",\\n    \\"importConfigId\\": \\"config_001\\"\\n  }\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"操作成功\\",\\n  \\"body\\": \\"a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6\\"\\n}","failure":"{\\n  \\"code\\": 400,\\n  \\"message\\": \\"<error message>\\"\\n}"}},"headers":[],"relativePath":"reference/270.md","filePath":"reference/270.md"}'),q={name:"reference/270.md"};function p(c,t,l,m,h,y){const n=e("ApiSandbox");return s(),a("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[u("小红书新建拓客任务"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 微小助营销管理"),d("span",null,"采集日期 2026-11-26")],-1)),r(n),t[2]||(t[2]=i(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/wxz/task/xhs/createExpansionTaskLast</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>20次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>新版小红书-新建运营任务接口</p><p>用于新建小红书拓客任务，任务仅支持选择【发送私信】或【发送评论】其中一种方式；每条笔记获客执行时间会在配置的执行频率最小值与最大值区间内随机取值。</p><p>⚠️注意控制调用频率，以免触发平台安全机制，导致接口封禁，影响业务正常使用。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>taskName</td><td>String</td><td>50</td><td><span>是</span></td><td>新版小红书运营任务</td><td>任务名称</td></tr><tr><td><span></span>startTime</td><td>String</td><td>20</td><td><span>是</span></td><td>2024-01-01 09:00:00</td><td>任务开始时间（yyyy-MM-dd HH:mm:ss）</td></tr><tr><td><span></span>endTime</td><td>String</td><td>20</td><td><span>是</span></td><td>2024-12-31 18:00:00</td><td>任务结束时间（yyyy-MM-dd HH:mm:ss）</td></tr><tr><td><span></span>doMansElement</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>[...]</td><td>执行人列表</td></tr><tr><td><span></span>id</td><td>String</td><td>64</td><td><span>是</span></td><td>demo-record-1130</td><td>人或部门ID</td></tr><tr><td><span></span>pid</td><td>String</td><td>50</td><td>否</td><td>dept001</td><td>父级部门ID</td></tr><tr><td><span></span>name</td><td>String</td><td>50</td><td>否</td><td>张三</td><td>人名或部门名</td></tr><tr><td><span></span>isDept</td><td>String</td><td>10</td><td><span>是</span></td><td>false</td><td>是否部门（true=是，false=否）</td></tr><tr><td><span></span>expansionConfig</td><td>Object</td><td>-</td><td><span>是</span></td><td>{...}</td><td>拓客配置</td></tr><tr><td><span></span>industry</td><td>String</td><td>50</td><td>否</td><td>美妆</td><td>行业</td></tr><tr><td><span></span>followMax</td><td>Number</td><td>10</td><td>否</td><td>100</td><td>关注上限/拓客数量</td></tr><tr><td><span></span>keywords</td><td>Array&lt;String&gt;</td><td>-</td><td>否</td><td>[&quot;口红&quot;,&quot;护肤&quot;]</td><td>关键词</td></tr><tr><td><span></span>comments</td><td>Array&lt;String&gt;</td><td>-</td><td>否</td><td>[&quot;好评&quot;]</td><td>评论话术</td></tr><tr><td><span></span>directMsgs</td><td>Array&lt;String&gt;</td><td>-</td><td>否</td><td>[&quot;欢迎了解&quot;]</td><td>私信话术</td></tr><tr><td><span></span>locations</td><td>Array&lt;String&gt;</td><td>-</td><td>否</td><td>[&quot;北京&quot;]</td><td>拓客所属地</td></tr><tr><td><span></span>searchSortCriteria</td><td>Number</td><td>3</td><td>否</td><td>0</td><td>搜索排序依据（0=综合）</td></tr><tr><td><span></span>searchContentType</td><td>Number</td><td>3</td><td>否</td><td>0</td><td>搜索内容类型（0=全部，1=视频，2=图文）</td></tr><tr><td><span></span>publicationDay</td><td>Number</td><td>3</td><td>否</td><td>-1</td><td>发布时间（-1=不限，0=今天）</td></tr><tr><td><span></span>commentDay</td><td>Number</td><td>3</td><td>否</td><td>-1</td><td>评论时间（-1=不限，0=今天）</td></tr><tr><td><span></span>skipAuthorSwitch</td><td>Number</td><td>3</td><td>否</td><td>0</td><td>跳过视频作者（0=关，1=开）</td></tr><tr><td><span></span>filterExecutedSwitch</td><td>Number</td><td>3</td><td>否</td><td>0</td><td>过滤已执行（0=关，1=开）</td></tr><tr><td><span></span>filterAdsSponsor</td><td>Number</td><td>3</td><td>否</td><td>0</td><td>过滤广告/赞助（0=关，1=开）</td></tr><tr><td><span></span>followerMinSwitch</td><td>Number</td><td>3</td><td>否</td><td>0</td><td>粉丝最少数量开关（0=关，1=开）</td></tr><tr><td><span></span>followerMin</td><td>Number</td><td>10</td><td>否</td><td>100</td><td>粉丝最少数量</td></tr><tr><td><span></span>ageGroupSwitch</td><td>Number</td><td>3</td><td>否</td><td>0</td><td>年龄段开关（0=关，1=开）</td></tr><tr><td><span></span>ageGroupMin</td><td>Number</td><td>3</td><td>否</td><td>18</td><td>年龄段最小</td></tr><tr><td><span></span>ageGroupMax</td><td>Number</td><td>3</td><td>否</td><td>45</td><td>年龄段最大</td></tr><tr><td><span></span>sex</td><td>Number</td><td>3</td><td>否</td><td>0</td><td>性别（0=不限，1=男，2=女）</td></tr><tr><td><span></span>likeFrequency</td><td>Number</td><td>3</td><td>否</td><td>2</td><td>点赞频率（1=低，2=中，3=高）</td></tr><tr><td><span></span>replyFrequency</td><td>Number</td><td>3</td><td>否</td><td>2</td><td>回复频率（1=低，2=中，3=高）</td></tr><tr><td><span></span>followFrequency</td><td>Number</td><td>3</td><td>否</td><td>2</td><td>关注频率（1=低，2=中，3=高）</td></tr><tr><td><span></span>messageFrequency</td><td>Number</td><td>3</td><td>否</td><td>2</td><td>私信频率（1=低，2=中，3=高）</td></tr><tr><td><span></span>executeFrequencyMin</td><td>Number</td><td>10</td><td>否</td><td>5</td><td>执行频率最低（单位：分钟）</td></tr><tr><td><span></span>executeFrequencyMax</td><td>Number</td><td>10</td><td>否</td><td>15</td><td>执行频率最高（单位：分钟）</td></tr><tr><td><span></span>directMsgSwitch</td><td>Number</td><td>3</td><td>否</td><td>0</td><td>发送私信开关（0=关，1=开）</td></tr><tr><td><span></span>directMsgAiSwitch</td><td>Number</td><td>3</td><td>否</td><td>0</td><td>发送私信AI开关（0=关，1=开）</td></tr><tr><td><span></span>commentSwitch</td><td>Number</td><td>3</td><td>否</td><td>0</td><td>发送评论开关（0=关，1=开）</td></tr><tr><td><span></span>commentAiSwitch</td><td>Number</td><td>3</td><td>否</td><td>0</td><td>发送评论AI开关（0=关，1=开）</td></tr><tr><td><span></span>position</td><td>String</td><td>100</td><td>否</td><td>北京,朝阳区</td><td>地址（省市区，逗号隔开）</td></tr><tr><td><span></span>identity</td><td>String</td><td>50</td><td>否</td><td>美妆博主</td><td>身份</td></tr><tr><td><span></span>style</td><td>String</td><td>50</td><td>否</td><td>亲切自然</td><td>沟通风格</td></tr><tr><td><span></span>industryStrategy</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>拓客行业策略（1=词条，2=话题）</td></tr><tr><td><span></span>industrySource</td><td>Number</td><td>3</td><td>否</td><td>1</td><td>拓客行业来源方式（1=手动输入，2=导入，3=AI生成）</td></tr><tr><td><span></span>brand</td><td>String</td><td>50</td><td>否</td><td>花西子</td><td>企业/品牌（AI生成时使用）</td></tr><tr><td><span></span>competitor</td><td>String</td><td>50</td><td>否</td><td>完美日记</td><td>竞品名称（AI生成时使用）</td></tr><tr><td><span></span>contentDesc</td><td>String</td><td>200</td><td>否</td><td>国风彩妆</td><td>内容描述（AI生成时使用）</td></tr><tr><td><span></span>scene</td><td>String</td><td>50</td><td>否</td><td>美妆推荐</td><td>拓客场景（AI生成时使用）</td></tr><tr><td><span></span>importConfigId</td><td>String</td><td>50</td><td>否</td><td>config_001</td><td>导入关联ID（导入行业关键词时的临时configId）</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;taskName&quot;: &quot;新版小红书运营任务&quot;,
  &quot;startTime&quot;: &quot;2024-01-01 09:00:00&quot;,
  &quot;endTime&quot;: &quot;2024-12-31 18:00:00&quot;,
  &quot;doMansElement&quot;: [
    {
      &quot;id&quot;: &quot;demo-record-1130&quot;,
      &quot;pid&quot;: &quot;dept001&quot;,
      &quot;name&quot;: &quot;张三&quot;,
      &quot;isDept&quot;: &quot;false&quot;
    }
  ],
  &quot;expansionConfig&quot;: {
    &quot;industry&quot;: &quot;美妆&quot;,
    &quot;followMax&quot;: 100,
    &quot;keywords&quot;: [
      &quot;口红&quot;,
      &quot;护肤&quot;
    ],
    &quot;comments&quot;: [
      &quot;好评&quot;
    ],
    &quot;directMsgs&quot;: [
      &quot;欢迎了解&quot;
    ],
    &quot;locations&quot;: [
      &quot;北京&quot;
    ],
    &quot;searchSortCriteria&quot;: 0,
    &quot;searchContentType&quot;: 0,
    &quot;publicationDay&quot;: -1,
    &quot;commentDay&quot;: -1,
    &quot;skipAuthorSwitch&quot;: 0,
    &quot;filterExecutedSwitch&quot;: 0,
    &quot;filterAdsSponsor&quot;: 0,
    &quot;followerMinSwitch&quot;: 0,
    &quot;followerMin&quot;: 100,
    &quot;ageGroupSwitch&quot;: 0,
    &quot;ageGroupMin&quot;: 18,
    &quot;ageGroupMax&quot;: 45,
    &quot;sex&quot;: 0,
    &quot;likeFrequency&quot;: 2,
    &quot;replyFrequency&quot;: 2,
    &quot;followFrequency&quot;: 2,
    &quot;messageFrequency&quot;: 2,
    &quot;executeFrequencyMin&quot;: 5,
    &quot;executeFrequencyMax&quot;: 15,
    &quot;directMsgSwitch&quot;: 0,
    &quot;directMsgAiSwitch&quot;: 0,
    &quot;commentSwitch&quot;: 0,
    &quot;commentAiSwitch&quot;: 0,
    &quot;position&quot;: &quot;北京,朝阳区&quot;,
    &quot;identity&quot;: &quot;美妆博主&quot;,
    &quot;style&quot;: &quot;亲切自然&quot;,
    &quot;industryStrategy&quot;: 1,
    &quot;industrySource&quot;: 1,
    &quot;brand&quot;: &quot;花西子&quot;,
    &quot;competitor&quot;: &quot;完美日记&quot;,
    &quot;contentDesc&quot;: &quot;国风彩妆&quot;,
    &quot;scene&quot;: &quot;美妆推荐&quot;,
    &quot;importConfigId&quot;: &quot;config_001&quot;
  }
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 基础类型<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><span></span><div><div>body 为 String 基础类型</div><div>示例值：a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6</div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>200</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;操作成功&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>&quot;a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6&quot;</span>
<span>}</span></pre></div></div><div><div><span></span>失败响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>400</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;&lt;error message&gt;&quot;</span>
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
PLAIN=&#39;{&quot;taskName&quot;:&quot;新版小红书运营任务&quot;,&quot;startTime&quot;:&quot;2024-01-01 09:00:00&quot;,&quot;endTime&quot;:&quot;2024-12-31 18:00:00&quot;,&quot;doMansElement&quot;:[{&quot;id&quot;:&quot;demo-record-1130&quot;,&quot;pid&quot;:&quot;dept001&quot;,&quot;name&quot;:&quot;张三&quot;,&quot;isDept&quot;:&quot;false&quot;}],&quot;expansionConfig&quot;:{&quot;industry&quot;:&quot;美妆&quot;,&quot;followMax&quot;:100,&quot;keywords&quot;:[&quot;口红&quot;,&quot;护肤&quot;],&quot;comments&quot;:[&quot;好评&quot;],&quot;directMsgs&quot;:[&quot;欢迎了解&quot;],&quot;locations&quot;:[&quot;北京&quot;],&quot;searchSortCriteria&quot;:0,&quot;searchContentType&quot;:0,&quot;publicationDay&quot;:-1,&quot;commentDay&quot;:-1,&quot;skipAuthorSwitch&quot;:0,&quot;filterExecutedSwitch&quot;:0,&quot;filterAdsSponsor&quot;:0,&quot;followerMinSwitch&quot;:0,&quot;followerMin&quot;:100,&quot;ageGroupSwitch&quot;:0,&quot;ageGroupMin&quot;:18,&quot;ageGroupMax&quot;:45,&quot;sex&quot;:0,&quot;likeFrequency&quot;:2,&quot;replyFrequency&quot;:2,&quot;followFrequency&quot;:2,&quot;messageFrequency&quot;:2,&quot;executeFrequencyMin&quot;:5,&quot;executeFrequencyMax&quot;:15,&quot;directMsgSwitch&quot;:0,&quot;directMsgAiSwitch&quot;:0,&quot;commentSwitch&quot;:0,&quot;commentAiSwitch&quot;:0,&quot;position&quot;:&quot;北京,朝阳区&quot;,&quot;identity&quot;:&quot;美妆博主&quot;,&quot;style&quot;:&quot;亲切自然&quot;,&quot;industryStrategy&quot;:1,&quot;industrySource&quot;:1,&quot;brand&quot;:&quot;花西子&quot;,&quot;competitor&quot;:&quot;完美日记&quot;,&quot;contentDesc&quot;:&quot;国风彩妆&quot;,&quot;scene&quot;:&quot;美妆推荐&quot;,&quot;importConfigId&quot;:&quot;config_001&quot;}}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/wxz/task/xhs/createExpansionTaskLast&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const g=o(q,[["render",p]]);export{S as __pageData,g as default};
