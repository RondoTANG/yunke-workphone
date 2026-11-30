import{_ as a,C as s,o,c as l,j as d,a as e,E as p,a5 as u}from"./chunks/framework.BCVhNqiI.js";const I=JSON.parse('{"title":"员工通话总量统计","description":"数据统计","frontmatter":{"title":"员工通话总量统计","description":"数据统计","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/stats/call/employee/day","contentType":"application/json","request":"{\\n  \\"ymd\\": \\"2026-10-13\\",\\n  \\"userIds\\": [\\n    \\"p_88231\\",\\n    \\"p_88232\\"\\n  ]\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"success\\",\\n  \\"body\\": {\\n    \\"dataReady\\": true,\\n    \\"latestYmd\\": \\"2026-10-13\\",\\n    \\"total\\": 2,\\n    \\"list\\": [\\n      {\\n        \\"userId\\": \\"demo-record-1180\\",\\n        \\"ymd\\": \\"2026-10-13\\",\\n        \\"outCallNum\\": 86,\\n        \\"outCallConnect\\": 52,\\n        \\"inCallNum\\": 18,\\n        \\"inCallConnect\\": 11,\\n        \\"totalCallCnt\\": 104,\\n        \\"outCallDuration\\": 4810,\\n        \\"inCallDuration\\": 720,\\n        \\"10secondsOutCallValid\\": 31,\\n        \\"20secondsOutCallValid\\": 24,\\n        \\"30secondsOutCallValid\\": 20,\\n        \\"40secondsOutCallValid\\": 17,\\n        \\"50secondsOutCallValid\\": 15,\\n        \\"60secondsOutCallValid\\": 13,\\n        \\"70secondsOutCallValid\\": 12,\\n        \\"80secondsOutCallValid\\": 11,\\n        \\"90secondsOutCallValid\\": 10,\\n        \\"100secondsOutCallValid\\": 10,\\n        \\"110secondsOutCallValid\\": 9,\\n        \\"120secondsOutCallValid\\": 9,\\n        \\"10secondsInCallValid\\": 7,\\n        \\"20secondsInCallValid\\": 6,\\n        \\"30secondsInCallValid\\": 5,\\n        \\"40secondsInCallValid\\": 5,\\n        \\"50secondsInCallValid\\": 4,\\n        \\"60secondsInCallValid\\": 4,\\n        \\"70secondsInCallValid\\": 4,\\n        \\"80secondsInCallValid\\": 3,\\n        \\"90secondsInCallValid\\": 3,\\n        \\"100secondsInCallValid\\": 3,\\n        \\"110secondsInCallValid\\": 3,\\n        \\"120secondsInCallValid\\": 3,\\n        \\"count121To300Out\\": 5,\\n        \\"count121To300In\\": 1,\\n        \\"name\\": \\"张三\\",\\n        \\"phone\\": \\"138xxxx1234\\",\\n        \\"deptId\\": \\"1181\\",\\n        \\"deptName\\": \\"示例人员\\"\\n      },\\n      {\\n        \\"userId\\": \\"demo-record-1182\\",\\n        \\"ymd\\": \\"2026-10-13\\",\\n        \\"outCallNum\\": 71,\\n        \\"outCallConnect\\": 44,\\n        \\"inCallNum\\": 12,\\n        \\"inCallConnect\\": 8,\\n        \\"totalCallCnt\\": 83,\\n        \\"outCallDuration\\": 3960,\\n        \\"inCallDuration\\": 510,\\n        \\"10secondsOutCallValid\\": 26,\\n        \\"20secondsOutCallValid\\": 20,\\n        \\"30secondsOutCallValid\\": 17,\\n        \\"40secondsOutCallValid\\": 14,\\n        \\"50secondsOutCallValid\\": 12,\\n        \\"60secondsOutCallValid\\": 11,\\n        \\"70secondsOutCallValid\\": 10,\\n        \\"80secondsOutCallValid\\": 9,\\n        \\"90secondsOutCallValid\\": 8,\\n        \\"100secondsOutCallValid\\": 8,\\n        \\"110secondsOutCallValid\\": 7,\\n        \\"120secondsOutCallValid\\": 7,\\n        \\"10secondsInCallValid\\": 5,\\n        \\"20secondsInCallValid\\": 4,\\n        \\"30secondsInCallValid\\": 4,\\n        \\"40secondsInCallValid\\": 3,\\n        \\"50secondsInCallValid\\": 3,\\n        \\"60secondsInCallValid\\": 3,\\n        \\"70secondsInCallValid\\": 2,\\n        \\"80secondsInCallValid\\": 2,\\n        \\"90secondsInCallValid\\": 2,\\n        \\"100secondsInCallValid\\": 2,\\n        \\"110secondsInCallValid\\": 2,\\n        \\"120secondsInCallValid\\": 2,\\n        \\"count121To300Out\\": 4,\\n        \\"count121To300In\\": 1,\\n        \\"name\\": \\"李四\\",\\n        \\"phone\\": \\"139xxxx5678\\",\\n        \\"deptId\\": \\"1181\\",\\n        \\"deptName\\": \\"示例人员\\"\\n      }\\n    ]\\n  }\\n}","failure":"{\\n  \\"code\\": 80024,\\n  \\"message\\": \\"查询日期数据未就绪，当日数据刷新中\\",\\n  \\"body\\": {\\n    \\"dataReady\\": false,\\n    \\"latestYmd\\": \\"2026-10-12\\",\\n    \\"total\\": 0,\\n    \\"list\\": []\\n  }\\n}"}},"headers":[],"relativePath":"reference/336.md","filePath":"reference/336.md"}'),i={name:"reference/336.md"};function r(c,t,q,C,V,m){const n=s("ApiSandbox");return o(),l("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[e("员工通话总量统计"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 数据统计"),d("span",null,"采集日期 2026-11-26")],-1)),p(n),t[2]||(t[2]=u(`<div class="source-content"><div><div><div></div><div><span>高级版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/stats/call/employee/day</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>10次/分钟</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>查询某一天企业员工的通话总量：打了多少通电话、总共打了多久，以及超过不同秒数的「有效通话」各有多少。一次调用返回当天全部员工的统计行，不需要分页。</p><p>数据更新时间：统计数据按天生成，当天数据要到次日凌晨才能查询。查询尚未生成的日期时，接口返回「数据未就绪」提示（code=80024），并在返回的 latestYmd 字段中给出当前最新可查的日期。</p><p>返回字段固定，分三组：① <strong>通话次数</strong>：外呼次数、外呼接通次数、呼入次数、呼入接通次数、通话总次数（含未接通）；② <strong>通话时长</strong>：外呼通话时长、呼入通话时长（单位：秒）；③ <strong>有效通话（累计口径）</strong>：外呼、呼入各有 12 档（10/20/…/120 秒），表示通话时长<strong>超过</strong>对应秒数的通话数量——例如 20secondsOutCallValid 是时长超过 20 秒的外呼通话数，它已经包含超过 30/40/…/120 秒的通话。<strong>各档之间是包含关系，不能相加</strong>；数值上 10 秒档 ≥ 20 秒档 ≥ … ≥ 120 秒档。另有 count121To300Out / count121To300In 两项，统计时长在 <strong>121～300 秒这一个区间内</strong>的通话数量（互斥口径），与上述累计档位口径不同，不可混加。每行同时附带员工基础信息（姓名、手机号、员工账号ID、部门ID、部门名称）。</p><p>调用约定：每个企业每分钟最多调用 10 次；如需一段历史数据（如整个 10 月），请按天逐日调用。</p><p>权限要求：需开通<strong>高级版</strong>权限，并完成 IP 白名单配置。</p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>ymd</td><td>String</td><td>10</td><td><span>是</span></td><td>2026-10-13</td><td>要查询的日期，格式 yyyy-MM-dd，只能查单日</td></tr><tr><td>userIds</td><td>Array&lt;String&gt;</td><td>-</td><td>否</td><td>[&quot;p_88231&quot;,&quot;p_88232&quot;]</td><td>要查询的员工账号ID列表，最多 500 个；不传时返回当天全部有数据的员工</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;ymd&quot;</span>: <span>&quot;2026-10-13&quot;</span><span>,</span>
  <span>&quot;userIds&quot;</span>: <span>[</span>
    <span>&quot;p_88231&quot;</span><span>,</span>
    <span>&quot;p_88232&quot;</span>
  <span>]</span>
<span>}</span></pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>dataReady</td><td>Boolean</td><td>-</td><td><span>是</span></td><td>true</td><td>查询日期的数据是否已生成；false 表示该日期数据尚未生成</td></tr><tr><td><span></span>latestYmd</td><td>String</td><td>10</td><td><span>是</span></td><td>2026-10-13</td><td>数据已生成到的最新日期（yyyy-MM-dd）；无数据时不返回</td></tr><tr><td><span></span>total</td><td>Number</td><td>-</td><td><span>是</span></td><td>2</td><td>当天有统计数据的员工人数（等于 list 的行数）</td></tr><tr><td><span></span>list</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>-</td><td>员工通话统计列表，每位员工一行</td></tr><tr><td><span></span>userId</td><td>String</td><td>32</td><td><span>是</span></td><td>demo-record-1180</td><td>员工账号ID（与请求参数 userIds 中的标识相同）</td></tr><tr><td><span></span>ymd</td><td>String</td><td>10</td><td><span>是</span></td><td>2026-10-13</td><td>统计日期（等于请求参数 ymd）</td></tr><tr><td><span></span>outCallNum</td><td>Number</td><td>-</td><td><span>是</span></td><td>86</td><td>外呼次数</td></tr><tr><td><span></span>outCallConnect</td><td>Number</td><td>-</td><td><span>是</span></td><td>52</td><td>外呼接通次数</td></tr><tr><td><span></span>inCallNum</td><td>Number</td><td>-</td><td><span>是</span></td><td>18</td><td>呼入次数</td></tr><tr><td><span></span>inCallConnect</td><td>Number</td><td>-</td><td><span>是</span></td><td>11</td><td>呼入接通次数</td></tr><tr><td><span></span>totalCallCnt</td><td>Number</td><td>-</td><td><span>是</span></td><td>104</td><td>通话总次数</td></tr><tr><td><span></span>outCallDuration</td><td>Number</td><td>-</td><td><span>是</span></td><td>4810</td><td>外呼通话时长（秒）</td></tr><tr><td><span></span>inCallDuration</td><td>Number</td><td>-</td><td><span>是</span></td><td>720</td><td>呼入通话时长（秒）</td></tr><tr><td><span></span>10secondsOutCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>31</td><td>外呼通话中时长超过 10 秒的通话数量</td></tr><tr><td><span></span>20secondsOutCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>24</td><td>外呼通话中时长超过 20 秒的通话数量</td></tr><tr><td><span></span>30secondsOutCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>20</td><td>外呼通话中时长超过 30 秒的通话数量</td></tr><tr><td><span></span>40secondsOutCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>17</td><td>外呼通话中时长超过 40 秒的通话数量</td></tr><tr><td><span></span>50secondsOutCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>15</td><td>外呼通话中时长超过 50 秒的通话数量</td></tr><tr><td><span></span>60secondsOutCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>13</td><td>外呼通话中时长超过 60 秒的通话数量</td></tr><tr><td><span></span>70secondsOutCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>12</td><td>外呼通话中时长超过 70 秒的通话数量</td></tr><tr><td><span></span>80secondsOutCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>11</td><td>外呼通话中时长超过 80 秒的通话数量</td></tr><tr><td><span></span>90secondsOutCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>10</td><td>外呼通话中时长超过 90 秒的通话数量</td></tr><tr><td><span></span>100secondsOutCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>10</td><td>外呼通话中时长超过 100 秒的通话数量</td></tr><tr><td><span></span>110secondsOutCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>9</td><td>外呼通话中时长超过 110 秒的通话数量</td></tr><tr><td><span></span>120secondsOutCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>9</td><td>外呼通话中时长超过 120 秒的通话数量</td></tr><tr><td><span></span>10secondsInCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>7</td><td>呼入通话中时长超过 10 秒的通话数量</td></tr><tr><td><span></span>20secondsInCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>6</td><td>呼入通话中时长超过 20 秒的通话数量</td></tr><tr><td><span></span>30secondsInCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>5</td><td>呼入通话中时长超过 30 秒的通话数量</td></tr><tr><td><span></span>40secondsInCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>5</td><td>呼入通话中时长超过 40 秒的通话数量</td></tr><tr><td><span></span>50secondsInCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>4</td><td>呼入通话中时长超过 50 秒的通话数量</td></tr><tr><td><span></span>60secondsInCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>4</td><td>呼入通话中时长超过 60 秒的通话数量</td></tr><tr><td><span></span>70secondsInCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>4</td><td>呼入通话中时长超过 70 秒的通话数量</td></tr><tr><td><span></span>80secondsInCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>3</td><td>呼入通话中时长超过 80 秒的通话数量</td></tr><tr><td><span></span>90secondsInCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>3</td><td>呼入通话中时长超过 90 秒的通话数量</td></tr><tr><td><span></span>100secondsInCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>3</td><td>呼入通话中时长超过 100 秒的通话数量</td></tr><tr><td><span></span>110secondsInCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>3</td><td>呼入通话中时长超过 110 秒的通话数量</td></tr><tr><td><span></span>120secondsInCallValid</td><td>Number</td><td>-</td><td><span>是</span></td><td>3</td><td>呼入通话中时长超过 120 秒的通话数量</td></tr><tr><td><span></span>count121To300Out</td><td>Number</td><td>-</td><td><span>是</span></td><td>5</td><td>外呼通话中时长在 121～300 秒区间的通话数量</td></tr><tr><td><span></span>count121To300In</td><td>Number</td><td>-</td><td><span>是</span></td><td>1</td><td>呼入通话中时长在 121～300 秒区间的通话数量</td></tr><tr><td><span></span>name</td><td>String</td><td>64</td><td>否</td><td>张三</td><td>员工姓名</td></tr><tr><td><span></span>phone</td><td>String</td><td>11</td><td>否</td><td>138xxxx1234</td><td>员工手机号</td></tr><tr><td><span></span>deptId</td><td>String</td><td>32</td><td>否</td><td>1181</td><td>所属部门ID（无部门归属时该字段值为空字符串（&quot;&quot;））</td></tr><tr><td><span></span>deptName</td><td>String</td><td>64</td><td>否</td><td>示例人员</td><td>所属部门名称（无部门归属时该字段值为空字符串（&quot;&quot;））</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;success&quot;,
  &quot;body&quot;: {
    &quot;dataReady&quot;: true,
    &quot;latestYmd&quot;: &quot;2026-10-13&quot;,
    &quot;total&quot;: 2,
    &quot;list&quot;: [
      {
        &quot;userId&quot;: &quot;demo-record-1180&quot;,
        &quot;ymd&quot;: &quot;2026-10-13&quot;,
        &quot;outCallNum&quot;: 86,
        &quot;outCallConnect&quot;: 52,
        &quot;inCallNum&quot;: 18,
        &quot;inCallConnect&quot;: 11,
        &quot;totalCallCnt&quot;: 104,
        &quot;outCallDuration&quot;: 4810,
        &quot;inCallDuration&quot;: 720,
        &quot;10secondsOutCallValid&quot;: 31,
        &quot;20secondsOutCallValid&quot;: 24,
        &quot;30secondsOutCallValid&quot;: 20,
        &quot;40secondsOutCallValid&quot;: 17,
        &quot;50secondsOutCallValid&quot;: 15,
        &quot;60secondsOutCallValid&quot;: 13,
        &quot;70secondsOutCallValid&quot;: 12,
        &quot;80secondsOutCallValid&quot;: 11,
        &quot;90secondsOutCallValid&quot;: 10,
        &quot;100secondsOutCallValid&quot;: 10,
        &quot;110secondsOutCallValid&quot;: 9,
        &quot;120secondsOutCallValid&quot;: 9,
        &quot;10secondsInCallValid&quot;: 7,
        &quot;20secondsInCallValid&quot;: 6,
        &quot;30secondsInCallValid&quot;: 5,
        &quot;40secondsInCallValid&quot;: 5,
        &quot;50secondsInCallValid&quot;: 4,
        &quot;60secondsInCallValid&quot;: 4,
        &quot;70secondsInCallValid&quot;: 4,
        &quot;80secondsInCallValid&quot;: 3,
        &quot;90secondsInCallValid&quot;: 3,
        &quot;100secondsInCallValid&quot;: 3,
        &quot;110secondsInCallValid&quot;: 3,
        &quot;120secondsInCallValid&quot;: 3,
        &quot;count121To300Out&quot;: 5,
        &quot;count121To300In&quot;: 1,
        &quot;name&quot;: &quot;张三&quot;,
        &quot;phone&quot;: &quot;138xxxx1234&quot;,
        &quot;deptId&quot;: &quot;1181&quot;,
        &quot;deptName&quot;: &quot;示例人员&quot;
      },
      {
        &quot;userId&quot;: &quot;demo-record-1182&quot;,
        &quot;ymd&quot;: &quot;2026-10-13&quot;,
        &quot;outCallNum&quot;: 71,
        &quot;outCallConnect&quot;: 44,
        &quot;inCallNum&quot;: 12,
        &quot;inCallConnect&quot;: 8,
        &quot;totalCallCnt&quot;: 83,
        &quot;outCallDuration&quot;: 3960,
        &quot;inCallDuration&quot;: 510,
        &quot;10secondsOutCallValid&quot;: 26,
        &quot;20secondsOutCallValid&quot;: 20,
        &quot;30secondsOutCallValid&quot;: 17,
        &quot;40secondsOutCallValid&quot;: 14,
        &quot;50secondsOutCallValid&quot;: 12,
        &quot;60secondsOutCallValid&quot;: 11,
        &quot;70secondsOutCallValid&quot;: 10,
        &quot;80secondsOutCallValid&quot;: 9,
        &quot;90secondsOutCallValid&quot;: 8,
        &quot;100secondsOutCallValid&quot;: 8,
        &quot;110secondsOutCallValid&quot;: 7,
        &quot;120secondsOutCallValid&quot;: 7,
        &quot;10secondsInCallValid&quot;: 5,
        &quot;20secondsInCallValid&quot;: 4,
        &quot;30secondsInCallValid&quot;: 4,
        &quot;40secondsInCallValid&quot;: 3,
        &quot;50secondsInCallValid&quot;: 3,
        &quot;60secondsInCallValid&quot;: 3,
        &quot;70secondsInCallValid&quot;: 2,
        &quot;80secondsInCallValid&quot;: 2,
        &quot;90secondsInCallValid&quot;: 2,
        &quot;100secondsInCallValid&quot;: 2,
        &quot;110secondsInCallValid&quot;: 2,
        &quot;120secondsInCallValid&quot;: 2,
        &quot;count121To300Out&quot;: 4,
        &quot;count121To300In&quot;: 1,
        &quot;name&quot;: &quot;李四&quot;,
        &quot;phone&quot;: &quot;139xxxx5678&quot;,
        &quot;deptId&quot;: &quot;1181&quot;,
        &quot;deptName&quot;: &quot;示例人员&quot;
      }
    ]
  }
}</pre></div></div><div><div><span></span>失败响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre><span>{</span>
  <span>&quot;code&quot;</span>: <span>80024</span><span>,</span>
  <span>&quot;message&quot;</span>: <span>&quot;查询日期数据未就绪，当日数据刷新中&quot;</span><span>,</span>
  <span>&quot;body&quot;</span>: <span>{</span>
    <span>&quot;dataReady&quot;</span>: <span>false</span><span>,</span>
    <span>&quot;latestYmd&quot;</span>: <span>&quot;2026-10-12&quot;</span><span>,</span>
    <span>&quot;total&quot;</span>: <span>0</span><span>,</span>
    <span>&quot;list&quot;</span>: <span>[</span><span>]</span>
  <span>}</span>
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
PLAIN=<span>&#39;{&quot;ymd&quot;:&quot;2026-10-13&quot;,&quot;userIds&quot;:[&quot;p_88231&quot;,&quot;p_88232&quot;]}&#39;</span>
CIPHER=$(printf <span>&#39;%s&#39;</span> <span>&quot;$PLAIN&quot;</span> | openssl enc -aes-128-ecb <span>-K</span> <span>&quot;$AES_KEY&quot;</span> -nosalt | base64 | tr <span>-d</span> <span>&#39;\\n&#39;</span> | tr <span>&#39;+/&#39;</span> <span>&#39;-_&#39;</span> | tr <span>-d</span> <span>&#39;=&#39;</span>)
BODY=<span>&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;</span>

curl <span>-X</span> POST <span>&#39;https://open2.yunkecn.com/open/v3/stats/call/employee/day&#39;</span> <span>\\</span>
  <span>-H</span> <span>&quot;X-Request-Encrypted: true&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;company: \${COMPANY_CODE}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;userId: \${USER_ID}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;timestamp: \${TIMESTAMP}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;sign: \${SIGN}&quot;</span> <span>\\</span>
  <span>-H</span> <span>&quot;Content-Type: application/json&quot;</span> <span>\\</span>
  <span>-d</span> <span>&quot;$BODY&quot;</span></pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const v=a(i,[["render",r]]);export{I as __pageData,v as default};
