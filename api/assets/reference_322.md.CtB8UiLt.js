import{_ as o,C as n,o as s,c as a,j as d,a as r,E as u,a5 as i}from"./chunks/framework.BCVhNqiI.js";const A=JSON.parse('{"title":"分页查询企业内部订单","description":"内部订单管理","frontmatter":{"title":"分页查询企业内部订单","description":"内部订单管理","sandbox":{"kind":"active","method":"POST","methods":["POST"],"path":"/open/v3/innerOrder/queryOrder","contentType":"application/json","request":"{\\n  \\"oid\\": \\"9802A029948D4B32BEB85C5E564D7AA4\\",\\n  \\"oidKeyWord\\": \\"9802A0\\",\\n  \\"oids\\": [\\n    \\"9802A029948D4B32BEB85C5E564D7AA4\\"\\n  ],\\n  \\"userId\\": \\"00000000000000000000000000000494\\",\\n  \\"customerId\\": \\"00000000000000000000000000000493\\",\\n  \\"deptId\\": \\"00000000000000000000000000000493\\",\\n  \\"status\\": [\\n    \\"3\\"\\n  ],\\n  \\"startTime\\": \\"2026-09-01 00:00:00\\",\\n  \\"endTime\\": \\"2026-09-30 23:59:59\\",\\n  \\"createTimeSort\\": -1,\\n  \\"pageNum\\": 1,\\n  \\"pageSize\\": 20\\n}","success":"{\\n  \\"code\\": 200,\\n  \\"message\\": \\"success\\",\\n  \\"body\\": {\\n    \\"pageNum\\": 1,\\n    \\"total\\": 2,\\n    \\"pageSize\\": 20,\\n    \\"data\\": [\\n      {\\n        \\"priceTotal\\": 2400,\\n        \\"approvingAuthority\\": false,\\n        \\"flowTaskId\\": 8801,\\n        \\"flowTaskStatus\\": 0,\\n        \\"isAdd\\": false,\\n        \\"isEdit\\": true,\\n        \\"orderInfo\\": {\\n          \\"oid\\": \\"9802A029948D4B32BEB85C5E564D7AA4\\",\\n          \\"companyCode\\": \\"ox91k8\\",\\n          \\"userId\\": \\"00000000000000000000000000000494\\",\\n          \\"customerId\\": \\"00000000000000000000000000000493\\",\\n          \\"status\\": 3,\\n          \\"priceTotal\\": 1200,\\n          \\"useExpress\\": 1,\\n          \\"createUser\\": \\"663B80DAE459460D85DB41FCC02E7E82\\",\\n          \\"createTime\\": \\"2026-03-10 15:59:31\\",\\n          \\"updateUser\\": \\"663B80DAE459460D85DB41FCC02E7E82\\",\\n          \\"updateTime\\": \\"2026-03-10 16:20:00\\",\\n          \\"userName\\": \\"张三\\",\\n          \\"customerName\\": \\"示例客户有限公司\\",\\n          \\"customerPhone\\": \\"13800000000\\",\\n          \\"deptRoteName\\": \\"华东大区-上海分公司\\"\\n        },\\n        \\"products\\": [\\n          {\\n            \\"oid\\": \\"9802A029948D4B32BEB85C5E564D7AA4\\",\\n            \\"id\\": 1080,\\n            \\"companyCode\\": \\"ox91k8\\",\\n            \\"productId\\": 2001,\\n            \\"productName\\": \\"示例商品A\\",\\n            \\"num\\": 2,\\n            \\"price\\": 600,\\n            \\"expressName\\": \\"顺丰速运\\",\\n            \\"expressId\\": \\"SF1234567890\\",\\n            \\"expressAddress\\": \\"上海市浦东新区xx路xx号\\",\\n            \\"expressTime\\": \\"2026-03-11 10:00:00\\",\\n            \\"expressPhone\\": \\"13800000000\\",\\n            \\"expressUserName\\": \\"李四\\",\\n            \\"createUser\\": \\"663B80DAE459460D85DB41FCC02E7E82\\",\\n            \\"createTime\\": \\"2026-03-10 15:59:31\\",\\n            \\"updateUser\\": \\"663B80DAE459460D85DB41FCC02E7E82\\",\\n            \\"updateTime\\": \\"2026-03-11 10:00:00\\",\\n            \\"createUserName\\": \\"张三\\"\\n          }\\n        ],\\n        \\"fieldValues\\": [\\n          {\\n            \\"id\\": 1139,\\n            \\"companyCode\\": \\"ox91k8\\",\\n            \\"oid\\": \\"9802A029948D4B32BEB85C5E564D7AA4\\",\\n            \\"type\\": 1,\\n            \\"fieldId\\": 301,\\n            \\"fieldValue\\": \\"备注内容\\",\\n            \\"createUser\\": \\"663B80DAE459460D85DB41FCC02E7E82\\",\\n            \\"createTime\\": \\"2026-03-10 15:59:31\\",\\n            \\"showName\\": \\"订单备注\\",\\n            \\"fieldValues\\": [\\n              \\"[\\\\\\"A\\\\\\",\\\\\\"B\\\\\\"]\\"\\n            ]\\n          }\\n        ]\\n      }\\n    ]\\n  }\\n}","failure":"{\\n  \\"code\\": 500,\\n  \\"message\\": \\"<error message>\\",\\n  \\"body\\": null\\n}"}},"headers":[],"relativePath":"reference/322.md","filePath":"reference/322.md"}'),p={name:"reference/322.md"};function q(c,t,m,l,E,h){const e=n("ApiSandbox");return s(),a("div",null,[t[0]||(t[0]=d("h1",{id:"top"},[r("分页查询企业内部订单"),d("a",{class:"header-anchor",href:"#top","aria-label":"本页链接"})],-1)),t[1]||(t[1]=d("div",{class:"source-note"},[d("span",null,"API文档 / 内部订单管理"),d("span",null,"采集日期 2026-11-26")],-1)),u(e),t[2]||(t[2]=i(`<div class="source-content"><div><div><div></div><div><span>基础版</span></div></div><section><h2 id="section-1">接口基础信息<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><div><table><tbody><tr><th>接口类型</th><td><span>主动调用</span><span>企业主动调用平台接口，请求方向：企业 → 平台</span></td></tr><tr><th>接口地址</th><td><span>https://open2.yunkecn.com/open/v3/innerOrder/queryOrder</span></td></tr><tr><th>请求方式</th><td><span>POST</span></td></tr><tr><th>请求格式</th><td>application/json</td></tr><tr><th>频率限制</th><td>无限制</td></tr></tbody></table></div></section><section><h2 id="section-2">接口描述<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><div><p>分页查询企业内部订单，返回订单主体（orderInfo）、商品明细（products）与自定义字段值（fieldValues）。</p><p><span>⚠️注意控制调用频率，以免触发平台安全机制，导致接口封禁，影响业务正常使用。</span></p></div></section><section><h2 id="section-3">请求参数<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td>oid</td><td>String</td><td>50</td><td>否</td><td>9802A029948D4B32BEB85C5E564D7AA4</td><td>订单号（精确匹配）</td></tr><tr><td>oidKeyWord</td><td>String</td><td>50</td><td>否</td><td>9802A0</td><td>订单号关键词（模糊匹配，LIKE %kw%）</td></tr><tr><td>oids</td><td>Array&lt;String&gt;</td><td>50</td><td>否</td><td>9802A029948D4B32BEB85C5E564D7AA4</td><td>订单号集合（命中任一）；</td></tr><tr><td>userId</td><td>String</td><td>64</td><td>否</td><td>00000000000000000000000000000494</td><td>用户id（合作方工号 partner_id），</td></tr><tr><td>customerId</td><td>String</td><td>64</td><td>否</td><td>00000000000000000000000000000493</td><td>客户id</td></tr><tr><td>deptId</td><td>String</td><td>32</td><td>否</td><td>00000000000000000000000000000493</td><td>部门id（单个）</td></tr><tr><td>status</td><td>Array&lt;Number&gt;</td><td>10</td><td>否</td><td>3</td><td>订单状态集合：0 审批不通过 1 审批中 2 待发货 3 已发货(代签收) 4 已完成 5 已退单 6 编辑中 7 待审批</td></tr><tr><td>startTime</td><td>String</td><td>19</td><td>否</td><td>2026-09-01 00:00:00</td><td>下单时间起（yyyy-MM-dd HH:mm:ss，create_time &gt;= startTime，含边界）</td></tr><tr><td>endTime</td><td>String</td><td>19</td><td>否</td><td>2026-09-30 23:59:59</td><td>下单时间止（yyyy-MM-dd HH:mm:ss，create_time &lt;= endTime，含边界）</td></tr><tr><td>createTimeSort</td><td>Number</td><td>1</td><td>否</td><td>-1</td><td>创建时间排序：-1 倒序 / 1 正序 / 其他不排序（来源: 运算结果 ORDER BY o.create_time）</td></tr><tr><td>pageNum</td><td>Number</td><td>11</td><td>否</td><td>1</td><td>页码，缺省 1</td></tr><tr><td>pageSize</td><td>Number</td><td>11</td><td>否</td><td>20</td><td>每页条数，缺省 20</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-4">请求示例<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h2><h3 id="section-5">请求体 JSON<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h3><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;oid&quot;: &quot;9802A029948D4B32BEB85C5E564D7AA4&quot;,
  &quot;oidKeyWord&quot;: &quot;9802A0&quot;,
  &quot;oids&quot;: [
    &quot;9802A029948D4B32BEB85C5E564D7AA4&quot;
  ],
  &quot;userId&quot;: &quot;00000000000000000000000000000494&quot;,
  &quot;customerId&quot;: &quot;00000000000000000000000000000493&quot;,
  &quot;deptId&quot;: &quot;00000000000000000000000000000493&quot;,
  &quot;status&quot;: [
    &quot;3&quot;
  ],
  &quot;startTime&quot;: &quot;2026-09-01 00:00:00&quot;,
  &quot;endTime&quot;: &quot;2026-09-30 23:59:59&quot;,
  &quot;createTimeSort&quot;: -1,
  &quot;pageNum&quot;: 1,
  &quot;pageSize&quot;: 20
}</pre></div></section><section><h2 id="section-6">返回结果<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h2><h3 id="section-7">通用响应结构<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h3><div><span></span><div><div>通用响应结构，所有接口统一</div></div></div><div><table><thead><tr><th>字段名称</th><th>类型</th><th>必须</th><th>描述</th></tr></thead><tbody><tr><td><code>code</code></td><td>Number</td><td><span>是</span></td><td>状态码，200 表示成功，其他表示异常</td></tr><tr><td><code>message</code></td><td>String</td><td><span>是</span></td><td>响应描述，失败时返回具体原因，成功时为 &quot;finished&quot;</td></tr><tr><td><code>body</code></td><td>Object</td><td>否</td><td>接口返回数据对象，无数据时返回 null</td></tr></tbody></table></div><h3 id="section-8">body 对象字段<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h3><div><div><div><div><div><div><table><thead><tr><th scope="col">参数名</th><th scope="col">类型</th><th scope="col">长度</th><th scope="col">必填</th><th scope="col">示例值</th><th scope="col">描述</th></tr></thead><tbody><tr><td><span></span>pageNum</td><td>Number</td><td>11</td><td>否</td><td>1</td><td>当前页码，原样回显入参 pageNum，缺省 1；startPage=false 时为 0</td></tr><tr><td><span></span>total</td><td>Number</td><td>11</td><td>否</td><td>2</td><td>命中总记录数（下游同 WHERE 去 ORDER BY 的 count(*)）；startPage=false 时为 0</td></tr><tr><td><span></span>pageSize</td><td>Number</td><td>11</td><td>否</td><td>20</td><td>每页条数，回显入参 pageSize；startPage=false 时为 0</td></tr><tr><td><span></span>data</td><td>Array&lt;Object&gt;</td><td>-</td><td><span>是</span></td><td>-</td><td>订单行数组，见下方 data 数组项；无数据时为空数组 []，只返回有值的字段，为 null 的字段不返回</td></tr><tr><td><span></span>priceTotal</td><td>Number</td><td>11</td><td>否</td><td>2400</td><td>金额合计（sum(price_total)，单位元，整数；按 deptId 单值统计，与明细行求和不保证一致）</td></tr><tr><td><span></span>approvingAuthority</td><td>Boolean</td><td>-</td><td>否</td><td>false</td><td>当前登录用户是否为本单审批人（来源: 下游流程任务运算结果）</td></tr><tr><td><span></span>flowTaskId</td><td>Number</td><td>11</td><td>否</td><td>8801</td><td>当前用户待办流程任务id，无待办时为 null 不返回（来源: 表流程任务 flowTask.id）</td></tr><tr><td><span></span>flowTaskStatus</td><td>Number</td><td>11</td><td>否</td><td>0</td><td>流程任务状态，无流程任务时为 null 不返回（来源: 下游 flowTask.status）</td></tr><tr><td><span></span>isAdd</td><td>Boolean</td><td>-</td><td>否</td><td>false</td><td>占位字段，恒为 false（下游从不置 true）</td></tr><tr><td><span></span>isEdit</td><td>Boolean</td><td>-</td><td>否</td><td>true</td><td>是否可编辑：本单跟进人为当前用户且未被审批修改</td></tr><tr><td><span></span>orderInfo</td><td>Object</td><td>-</td><td>否</td><td>-</td><td>订单主体，见下方 orderInfo 对象字段</td></tr><tr><td><span></span>oid</td><td>String</td><td>50</td><td>否</td><td>9802A029948D4B32BEB85C5E564D7AA4</td><td>订单号</td></tr><tr><td><span></span>companyCode</td><td>String</td><td>50</td><td>否</td><td>ox91k8</td><td>企业码</td></tr><tr><td><span></span>userId</td><td>String</td><td>64</td><td>否</td><td>00000000000000000000000000000494</td><td>跟进人外部id</td></tr><tr><td><span></span>customerId</td><td>String</td><td>64</td><td>否</td><td>00000000000000000000000000000493</td><td>客户外部id</td></tr><tr><td><span></span>status</td><td>Number</td><td>11</td><td>否</td><td>3</td><td>订单状态：0 审批不通过 1 审批中 2 待发货 3 已发货(代签收) 4 已完成 5 已退单 6 编辑中 7 待审批（新建订单后审批流程还未开始时的初始状态）</td></tr><tr><td><span></span>priceTotal</td><td>Number</td><td>11</td><td>否</td><td>1200</td><td>订单金额（元，两位小数）</td></tr><tr><td><span></span>useExpress</td><td>Number</td><td>11</td><td>否</td><td>1</td><td>是否需要发货：0 不需要发货 1 需要发货</td></tr><tr><td><span></span>createUser</td><td>String</td><td>50</td><td>否</td><td>663B80DAE459460D85DB41FCC02E7E82</td><td>创建人</td></tr><tr><td><span></span>createTime</td><td>String</td><td>19</td><td>否</td><td>2026-03-10 15:59:31</td><td>创建时间（yyyy-MM-dd HH:mm:ss，GMT+8）</td></tr><tr><td><span></span>updateUser</td><td>String</td><td>50</td><td>否</td><td>663B80DAE459460D85DB41FCC02E7E82</td><td>最后编辑人（内部用户id）</td></tr><tr><td><span></span>updateTime</td><td>String</td><td>19</td><td>否</td><td>2026-03-10 16:20:00</td><td>最后编辑时间（yyyy-MM-dd HH:mm:ss，GMT+8）</td></tr><tr><td><span></span>userName</td><td>String</td><td>50</td><td>否</td><td>张三</td><td>跟进人姓名</td></tr><tr><td><span></span>customerName</td><td>String</td><td>500</td><td>否</td><td>示例客户有限公司</td><td>客户名称；命中脱敏开关时按配置脱敏</td></tr><tr><td><span></span>customerPhone</td><td>String</td><td>100</td><td>否</td><td>13800000000</td><td>客户手机号，数据库加密存储，接口返回解密后明文；命中脱敏开关（PC_HIDE_PHONE_NUM）时按配置脱敏</td></tr><tr><td><span></span>deptRoteName</td><td>String</td><td>400</td><td>否</td><td>华东大区-上海分公司</td><td>跟进人所属部门路径名（各级部门名以 &quot;-&quot; 连接；无部门时为 &quot;&quot;）</td></tr><tr><td><span></span>products</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>-</td><td>商品明细数组，见下方 products 数组项字段；无商品时不返回</td></tr><tr><td><span></span>oid</td><td>String</td><td>50</td><td>否</td><td>9802A029948D4B32BEB85C5E564D7AA4</td><td>所属订单号（</td></tr><tr><td><span></span>id</td><td>Number</td><td>10</td><td>否</td><td>1080</td><td>明细行自增主键</td></tr><tr><td><span></span>companyCode</td><td>String</td><td>50</td><td>否</td><td>ox91k8</td><td>企业码</td></tr><tr><td><span></span>productId</td><td>Number</td><td>50</td><td>否</td><td>2001</td><td>商品id</td></tr><tr><td><span></span>productName</td><td>String</td><td>62</td><td>否</td><td>示例商品A</td><td>商品名称</td></tr><tr><td><span></span>num</td><td>Number</td><td>10</td><td>否</td><td>2</td><td>选购数量</td></tr><tr><td><span></span>price</td><td>Number</td><td>11</td><td>否</td><td>600</td><td>单价（元，两位小数）</td></tr><tr><td><span></span>expressName</td><td>String</td><td>80</td><td>否</td><td>顺丰速运</td><td>快递公司名</td></tr><tr><td><span></span>expressId</td><td>String</td><td>100</td><td>否</td><td>SF1234567890</td><td>快递单号</td></tr><tr><td><span></span>expressAddress</td><td>String</td><td>200</td><td>否</td><td>上海市浦东新区xx路xx号</td><td>收货地址</td></tr><tr><td><span></span>expressTime</td><td>String</td><td>19</td><td>否</td><td>2026-03-11 10:00:00</td><td>发货时间（yyyy-MM-dd HH:mm:ss，GMT+8）</td></tr><tr><td><span></span>expressPhone</td><td>String</td><td>20</td><td>否</td><td>13800000000</td><td>收货人电话；命中脱敏开关时按配置脱敏</td></tr><tr><td><span></span>expressUserName</td><td>String</td><td>20</td><td>否</td><td>李四</td><td>收货人姓名</td></tr><tr><td><span></span>createUser</td><td>String</td><td>50</td><td>否</td><td>663B80DAE459460D85DB41FCC02E7E82</td><td>创建人（内部用户id）</td></tr><tr><td><span></span>createTime</td><td>String</td><td>19</td><td>否</td><td>2026-03-10 15:59:31</td><td>创建时间（yyyy-MM-dd HH:mm:ss，GMT+8）</td></tr><tr><td><span></span>updateUser</td><td>String</td><td>50</td><td>否</td><td>663B80DAE459460D85DB41FCC02E7E82</td><td>最后编辑人（内部用户id）</td></tr><tr><td><span></span>updateTime</td><td>String</td><td>19</td><td>否</td><td>2026-03-11 10:00:00</td><td>最后编辑时间（yyyy-MM-dd HH:mm:ss，GMT+8）</td></tr><tr><td><span></span>createUserName</td><td>String</td><td>50</td><td>否</td><td>张三</td><td>创建人姓名</td></tr><tr><td><span></span>fieldValues</td><td>Array&lt;Object&gt;</td><td>-</td><td>否</td><td>-</td><td>自定义字段值数组，见下方 fieldValues 数组项字段；无值时不下发</td></tr><tr><td><span></span>id</td><td>Number</td><td>10</td><td>否</td><td>1139</td><td>字段值行自增主键</td></tr><tr><td><span></span>companyCode</td><td>String</td><td>50</td><td>否</td><td>ox91k8</td><td>企业码（</td></tr><tr><td><span></span>oid</td><td>String</td><td>50</td><td>否</td><td>9802A029948D4B32BEB85C5E564D7AA4</td><td>所属订单号</td></tr><tr><td><span></span>type</td><td>Number</td><td>11</td><td>否</td><td>1</td><td>字段类型：1 文本 / 2 附件 / 3 单选 / 4 多选</td></tr><tr><td><span></span>fieldId</td><td>Number</td><td>10</td><td>否</td><td>301</td><td>自定义字段id</td></tr><tr><td><span></span>fieldValue</td><td>String</td><td>200</td><td>否</td><td>备注内容</td><td>字段值；type=2（附件）时为文件 OSS 签名地址</td></tr><tr><td><span></span>createUser</td><td>String</td><td>50</td><td>否</td><td>663B80DAE459460D85DB41FCC02E7E82</td><td>创建人（内部用户id）</td></tr><tr><td><span></span>createTime</td><td>String</td><td>19</td><td>否</td><td>2026-03-10 15:59:31</td><td>创建时间（yyyy-MM-dd HH:mm:ss，GMT+8）</td></tr><tr><td><span></span>showName</td><td>String</td><td>100</td><td>否</td><td>订单备注</td><td>字段显示名</td></tr><tr><td><span></span>fieldValues</td><td>Array&lt;String&gt;</td><td>200</td><td>否</td><td>[&quot;A&quot;,&quot;B&quot;]</td><td>多选值集合，由 fieldValue 按逗号拆分派生；fieldValue 为空时不返回</td></tr></tbody></table></div></div></div></div></div></div></section><section><h2 id="section-9">响应示例<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><div><div><div><span></span>成功响应</div><div><div><span>json</span><div><span><span></span>复制</span></div></div><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;success&quot;,
  &quot;body&quot;: {
    &quot;pageNum&quot;: 1,
    &quot;total&quot;: 2,
    &quot;pageSize&quot;: 20,
    &quot;data&quot;: [
      {
        &quot;priceTotal&quot;: 2400,
        &quot;approvingAuthority&quot;: false,
        &quot;flowTaskId&quot;: 8801,
        &quot;flowTaskStatus&quot;: 0,
        &quot;isAdd&quot;: false,
        &quot;isEdit&quot;: true,
        &quot;orderInfo&quot;: {
          &quot;oid&quot;: &quot;9802A029948D4B32BEB85C5E564D7AA4&quot;,
          &quot;companyCode&quot;: &quot;ox91k8&quot;,
          &quot;userId&quot;: &quot;00000000000000000000000000000494&quot;,
          &quot;customerId&quot;: &quot;00000000000000000000000000000493&quot;,
          &quot;status&quot;: 3,
          &quot;priceTotal&quot;: 1200,
          &quot;useExpress&quot;: 1,
          &quot;createUser&quot;: &quot;663B80DAE459460D85DB41FCC02E7E82&quot;,
          &quot;createTime&quot;: &quot;2026-03-10 15:59:31&quot;,
          &quot;updateUser&quot;: &quot;663B80DAE459460D85DB41FCC02E7E82&quot;,
          &quot;updateTime&quot;: &quot;2026-03-10 16:20:00&quot;,
          &quot;userName&quot;: &quot;张三&quot;,
          &quot;customerName&quot;: &quot;示例客户有限公司&quot;,
          &quot;customerPhone&quot;: &quot;13800000000&quot;,
          &quot;deptRoteName&quot;: &quot;华东大区-上海分公司&quot;
        },
        &quot;products&quot;: [
          {
            &quot;oid&quot;: &quot;9802A029948D4B32BEB85C5E564D7AA4&quot;,
            &quot;id&quot;: 1080,
            &quot;companyCode&quot;: &quot;ox91k8&quot;,
            &quot;productId&quot;: 2001,
            &quot;productName&quot;: &quot;示例商品A&quot;,
            &quot;num&quot;: 2,
            &quot;price&quot;: 600,
            &quot;expressName&quot;: &quot;顺丰速运&quot;,
            &quot;expressId&quot;: &quot;SF1234567890&quot;,
            &quot;expressAddress&quot;: &quot;上海市浦东新区xx路xx号&quot;,
            &quot;expressTime&quot;: &quot;2026-03-11 10:00:00&quot;,
            &quot;expressPhone&quot;: &quot;13800000000&quot;,
            &quot;expressUserName&quot;: &quot;李四&quot;,
            &quot;createUser&quot;: &quot;663B80DAE459460D85DB41FCC02E7E82&quot;,
            &quot;createTime&quot;: &quot;2026-03-10 15:59:31&quot;,
            &quot;updateUser&quot;: &quot;663B80DAE459460D85DB41FCC02E7E82&quot;,
            &quot;updateTime&quot;: &quot;2026-03-11 10:00:00&quot;,
            &quot;createUserName&quot;: &quot;张三&quot;
          }
        ],
        &quot;fieldValues&quot;: [
          {
            &quot;id&quot;: 1139,
            &quot;companyCode&quot;: &quot;ox91k8&quot;,
            &quot;oid&quot;: &quot;9802A029948D4B32BEB85C5E564D7AA4&quot;,
            &quot;type&quot;: 1,
            &quot;fieldId&quot;: 301,
            &quot;fieldValue&quot;: &quot;备注内容&quot;,
            &quot;createUser&quot;: &quot;663B80DAE459460D85DB41FCC02E7E82&quot;,
            &quot;createTime&quot;: &quot;2026-03-10 15:59:31&quot;,
            &quot;showName&quot;: &quot;订单备注&quot;,
            &quot;fieldValues&quot;: [
              &quot;[\\&quot;A\\&quot;,\\&quot;B\\&quot;]&quot;
            ]
          }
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
PLAIN=&#39;{&quot;oid&quot;:&quot;9802A029948D4B32BEB85C5E564D7AA4&quot;,&quot;oidKeyWord&quot;:&quot;9802A0&quot;,&quot;oids&quot;:[&quot;9802A029948D4B32BEB85C5E564D7AA4&quot;],&quot;userId&quot;:&quot;00000000000000000000000000000494&quot;,&quot;customerId&quot;:&quot;00000000000000000000000000000493&quot;,&quot;deptId&quot;:&quot;00000000000000000000000000000493&quot;,&quot;status&quot;:[&quot;3&quot;],&quot;startTime&quot;:&quot;2026-09-01 00:00:00&quot;,&quot;endTime&quot;:&quot;2026-09-30 23:59:59&quot;,&quot;createTimeSort&quot;:-1,&quot;pageNum&quot;:1,&quot;pageSize&quot;:20}&#39;
CIPHER=$(printf &#39;%s&#39; &quot;$PLAIN&quot; | openssl enc -aes-128-ecb -K &quot;$AES_KEY&quot; -nosalt | base64 | tr -d &#39;\\n&#39; | tr &#39;+/&#39; &#39;-_&#39; | tr -d &#39;=&#39;)
BODY=&quot;{\\&quot;reqCipherBody\\&quot;:\\&quot;$CIPHER\\&quot;}&quot;

curl -X POST &#39;https://open2.yunkecn.com/open/v3/innerOrder/queryOrder&#39; \\
  -H &quot;X-Request-Encrypted: true&quot; \\
  -H &quot;company: \${COMPANY_CODE}&quot; \\
  -H &quot;userId: \${USER_ID}&quot; \\
  -H &quot;timestamp: \${TIMESTAMP}&quot; \\
  -H &quot;sign: \${SIGN}&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &quot;$BODY&quot;</pre></div></section></div><div><div>目录</div><div>接口基础信息</div><div>接口描述</div><div>请求参数</div><div>请求示例</div><div>返回结果</div><div>响应示例</div><div>示例代码</div></div></div>`,1))])}const B=o(p,[["render",q]]);export{A as __pageData,B as default};
