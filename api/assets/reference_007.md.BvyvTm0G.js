import{_ as e,o,c as a,a5 as n}from"./chunks/framework.BCVhNqiI.js";const h=JSON.parse('{"title":"5分钟快速开始","description":"接入指南","frontmatter":{"title":"5分钟快速开始","description":"接入指南"},"headers":[],"relativePath":"reference/007.md","filePath":"reference/007.md"}'),d={name:"reference/007.md"};function r(i,t,s,u,p,c){return o(),a("div",null,[...t[0]||(t[0]=[n(`<h1 id="top">5分钟快速开始<a class="header-anchor" href="#top" aria-label="本页链接"></a></h1><div class="source-note"><span>接入指南</span><span>采集日期 2026-11-26</span></div><div class="source-content"><div><div><span>全局版</span></div><div><p>通过五个步骤完成首次接口调用，验证从签名到响应的完整链路。详细规则请查阅《接口调用规范》。</p><div><h2 id="section-1">前置条件<a class="header-anchor" href="#section-1" aria-label="本节链接"></a></h2><ul><li><p>已开通开放平台，持有企业标识 <code>company</code> 与签名 <code>KEY</code></p></li><li><p>调用方服务器IP已加入白名单</p></li><li><p>部门管理模块接口权限已开通</p></li></ul></div><div><h2 id="section-2">第1步：组装请求头<a class="header-anchor" href="#section-2" aria-label="本节链接"></a></h2><p>每次请求必须携带以下请求头，详细说明见《接口调用规范》：</p><table><tbody><tr><th>Header</th><th>示例值</th><th>说明</th></tr><tr><td><code>company</code></td><td>COMP_001</td><td>企业标识</td></tr><tr><td><code>userId</code></td><td>ADMIN_001</td><td>调用者身份，示例使用超管ID</td></tr><tr><td><code>timestamp</code></td><td>1689234567890</td><td>13位毫秒时间戳</td></tr><tr><td><code>key</code></td><td>TEST_KEY_123</td><td>接口签名KEY</td></tr><tr><td><code>sign</code></td><td>6DA1A1A733F6257CEE75575AB9BF7A9D</td><td>按第2步算法计算</td></tr><tr><td><code>Content-Type</code></td><td>application/json</td><td>请求体格式</td></tr></tbody></table></div><div><h2 id="section-3">第2步：计算签名<a class="header-anchor" href="#section-3" aria-label="本节链接"></a></h2><p><strong>算法：</strong>按 key + company + userId + timestamp 顺序拼接字符串，取MD5摘要后转大写。</p><pre>sign = MD5(key + company + userId + timestamp).toUpperCase()</pre><h3 id="section-4">多语言参考实现<a class="header-anchor" href="#section-4" aria-label="本节链接"></a></h3><h4 id="section-5">Java<a class="header-anchor" href="#section-5" aria-label="本节链接"></a></h4><pre>import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;

public class OpenSign {
    public static String sign(String key, String company,
                              String userId, String timestamp) throws Exception {
        String raw = key + company + userId + timestamp;
        byte[] digest = MessageDigest.getInstance(&quot;MD5&quot;)
                .digest(raw.getBytes(StandardCharsets.UTF_8));
        StringBuilder sb = new StringBuilder();
        for (byte b : digest) sb.append(String.format(&quot;%02x&quot;, b));
        return sb.toString().toUpperCase();
    }
    // sign(&quot;TEST_KEY_123&quot;,&quot;COMP_001&quot;,&quot;ADMIN_001&quot;,&quot;1689234567890&quot;)
    // =&gt; 6DA1A1A733F6257CEE75575AB9BF7A9D
}</pre><h4 id="section-6">Python<a class="header-anchor" href="#section-6" aria-label="本节链接"></a></h4><pre>import hashlib

def sign(key, company, user_id, timestamp):
    raw = key + company + user_id + timestamp
    return hashlib.md5(raw.encode(&quot;utf-8&quot;)).hexdigest().upper()

# sign(&quot;TEST_KEY_123&quot;, &quot;COMP_001&quot;, &quot;ADMIN_001&quot;, &quot;1689234567890&quot;)
# =&gt; &#39;6DA1A1A733F6257CEE75575AB9BF7A9D&#39;</pre><h4 id="section-7">Node.js<a class="header-anchor" href="#section-7" aria-label="本节链接"></a></h4><pre>const crypto = require(&quot;crypto&quot;);

function sign(key, company, userId, timestamp) {
  return crypto.createHash(&quot;md5&quot;)
    .update(key + company + userId + timestamp, &quot;utf8&quot;)
    .digest(&quot;hex&quot;)
    .toUpperCase();
}

// sign(&quot;TEST_KEY_123&quot;, &quot;COMP_001&quot;, &quot;ADMIN_001&quot;, &quot;1689234567890&quot;)
// =&gt; &#39;6DA1A1A733F6257CEE75575AB9BF7A9D&#39;</pre><h4 id="section-8">PHP<a class="header-anchor" href="#section-8" aria-label="本节链接"></a></h4><pre>&lt;?php
function openSign($key, $company, $userId, $timestamp) {
    return strtoupper(md5($key . $company . $userId . $timestamp));
}

// openSign(&quot;TEST_KEY_123&quot;, &quot;COMP_001&quot;, &quot;ADMIN_001&quot;, &quot;1689234567890&quot;)
// =&gt; &#39;6DA1A1A733F6257CEE75575AB9BF7A9D&#39;
?&gt;</pre><div><strong>常见问题：</strong>拼接顺序错误、未转大写、时间戳取成10位秒级，是签名失败的三大主要原因。 </div></div><div><h2 id="section-9">第3步：发起首个请求<a class="header-anchor" href="#section-9" aria-label="本节链接"></a></h2><p>以【查询部门信息】为例，使用curl验证完整调用链路：</p><pre>curl -X POST &quot;https://open2.yunkecn.com/open/v3/department/deptList&quot; \\
  -H &quot;company: COMP_001&quot; \\
  -H &quot;userId: ADMIN_001&quot; \\
  -H &quot;timestamp: 1689234567890&quot; \\
  -H &quot;key: ************&quot; \\
  -H &quot;sign: ********************************&quot; \\
  -H &quot;Content-Type: application/json&quot; \\
  -d &#39;{&quot;id&quot;: &quot;&quot;}&#39;</pre><p>成功响应示例：</p><pre>{
  &quot;code&quot;: 200,
  &quot;message&quot;: &quot;成功&quot;,
  &quot;body&quot;: [
    { &quot;id&quot;: &quot;1004&quot;, &quot;name&quot;: &quot;示例人员&quot;, &quot;parentId&quot;: &quot;&quot; },
    { &quot;id&quot;: &quot;1005&quot;, &quot;name&quot;: &quot;示例人员&quot;, &quot;parentId&quot;: &quot;1001&quot; }
  ]
}</pre><div><strong>注意：</strong>示例中的timestamp与sign为配套演示值，实际调用请使用当前时间戳重新计算签名，直接复制会因过期返回80001。 </div></div><div><h2 id="section-10">第4步：同步主数据<a class="header-anchor" href="#section-10" aria-label="本节链接"></a></h2><p>链路验证通过后，按主数据先行原则逐步接入：</p><ol><li><p>【部门管理】创建企业部门树</p></li><li><p>【用户管理】新增员工并同步资料</p></li><li><p>【客户管理】同步客户档案</p></li><li><p>按需接入通话、短信、微信等业务模块</p></li></ol></div><div><h2 id="section-11">第5步：常见错误排查<a class="header-anchor" href="#section-11" aria-label="本节链接"></a></h2><table><tbody><tr><th>错误现象</th><th>常见原因</th><th>处理方式</th></tr><tr><td>80000 请求头缺失</td><td>缺少必带请求头参数</td><td>对照第1步表格逐项核对</td></tr><tr><td>80001 请求已过期</td><td>时间戳错误或服务器时钟偏差</td><td>确认13位毫秒值，启用NTP对时</td></tr><tr><td>80002 签名校验失败</td><td>拼接顺序错误、未转大写</td><td>对照算法示例核对拼接原文</td></tr><tr><td>请求无响应/被拦截</td><td>IP白名单未配置</td><td>核对调用方实际出口IP</td></tr><tr><td>80006 请勿频繁请求</td><td>调用频率超阈值</td><td>降低频率，实现指数退避重试</td></tr></tbody></table></div></div></div></div>`,3)])])}const l=e(d,[["render",r]]);export{h as __pageData,l as default};
