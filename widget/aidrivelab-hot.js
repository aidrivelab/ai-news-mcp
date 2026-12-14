/*! AIDriveLab 热点卡片 · 一行嵌入 (MIT) · https://ainews.pcfox.cn/agent
 * 用法：
 *   <div data-aidrivelab-hot data-limit="5"></div>
 *   <script src="https://cdn.jsdelivr.net/gh/aidrivelab/ai-news-mcp@master/widget/aidrivelab-hot.js" defer></script>
 * 数据：https://ainews.pcfox.cn/api/v1/hot-topics （匿名只读，无需 Key）
 */
(function () {
  'use strict';
  var API = 'https://ainews.pcfox.cn/api/v1/hot-topics';
  var SITE = 'https://ainews.pcfox.cn';
  var AGENT = SITE + '/agent';
  var UTM = '?utm_source=widget&utm_medium=embed&utm_campaign=hot_widget';

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function render(root, data, limit) {
    var items = (data && data.items ? data.items : []).slice(0, limit);
    root.innerHTML = '';
    root.setAttribute('data-aidrivelab-hot', 'ready');
    var box = el('div', 'adl-hot');
    box.style.cssText =
      'font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;' +
      'max-width:420px;border:1px solid #e5e7eb;border-radius:10px;overflow:hidden;background:#fff;color:#111827';

    var head = el('div', 'adl-hot-head');
    head.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 12px;background:#f9fafb;border-bottom:1px solid #e5e7eb;font-weight:600';
    var t = el('a', null, 'AI 热点 · AIDriveLab');
    t.href = SITE + UTM;
    t.target = '_blank';
    t.rel = 'noopener';
    t.style.cssText = 'color:#111827;text-decoration:none';
    var live = el('span', null, '实时');
    live.style.cssText = 'font-size:12px;font-weight:400;color:#6b7280';
    head.appendChild(t);
    head.appendChild(live);
    box.appendChild(head);

    var list = el('ol', 'adl-hot-list');
    list.style.cssText = 'list-style:none;margin:0;padding:0';
    items.forEach(function (it) {
      var li = el('li');
      li.style.cssText = 'padding:9px 12px;border-bottom:1px solid #f3f4f6';
      var a = el('a', null, it.title || '(无标题)');
      a.href = (it.links && it.links.aihot) || SITE + UTM;
      a.target = '_blank';
      a.rel = 'noopener';
      a.style.cssText = 'color:#111827;text-decoration:none;display:block;font-weight:500';
      li.appendChild(a);
      var meta = [];
      if (it.sourceCount) meta.push(it.sourceCount + ' 个信源');
      if (it.source && it.source.name) meta.push(it.source.name);
      if (meta.length) {
        var m = el('div', null, meta.join(' · '));
        m.style.cssText = 'color:#6b7280;font-size:12px;margin-top:2px';
        li.appendChild(m);
      }
      list.appendChild(li);
    });
    if (!items.length) {
      var empty = el('li', null, '暂无数据');
      empty.style.cssText = 'padding:12px;color:#6b7280';
      list.appendChild(empty);
    }
    box.appendChild(list);

    var foot = el('div', 'adl-hot-foot');
    foot.style.cssText = 'padding:8px 12px;background:#f9fafb;font-size:12px;color:#6b7280;display:flex;gap:10px;flex-wrap:wrap';
    var g = el('a', null, '全部热点 →');
    g.href = SITE + UTM;
    g.target = '_blank';
    g.rel = 'noopener';
    g.style.cssText = 'color:#2563eb;text-decoration:none';
    var api = el('a', null, '免费 API / MCP');
    api.href = AGENT + UTM;
    api.target = '_blank';
    api.rel = 'noopener';
    api.style.cssText = 'color:#2563eb;text-decoration:none';
    foot.appendChild(g);
    foot.appendChild(api);
    box.appendChild(foot);
    root.appendChild(box);
  }

  function fail(root) {
    root.setAttribute('data-aidrivelab-hot', 'error');
    root.innerHTML = '';
    var a = el('a', null, 'AI 热点 · AIDriveLab');
    a.href = SITE + UTM;
    a.target = '_blank';
    a.rel = 'noopener';
    a.style.cssText = 'display:inline-block;padding:8px 12px;border:1px solid #e5e7eb;border-radius:8px;font:14px/1.4 sans-serif;color:#111827;text-decoration:none';
    root.appendChild(a);
  }

  function mount() {
    var roots = document.querySelectorAll('[data-aidrivelab-hot]');
    if (!roots.length) return;
    fetch(API, { headers: { Accept: 'application/json' } })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .then(function (data) {
        for (var i = 0; i < roots.length; i++) {
          var lim = parseInt(roots[i].getAttribute('data-limit') || '5', 10) || 5;
          render(roots[i], data, Math.max(1, Math.min(10, lim)));
        }
      })
      .catch(function () {
        for (var i = 0; i < roots.length; i++) fail(roots[i]);
      });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
