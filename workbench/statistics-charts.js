"use strict";

(() => {
  const colors = ["#176f60", "#5d82a3", "#a86534", "#7a6ca1", "#9a5360", "#789557"];
  const axisColor = "#56665f";
  const gridColor = "#dce5e0";
  const format = new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 1 });
  const labels = {
    trend: "趋势",
    distribution: "分布",
    grouped: "分组柱图",
    combo: "双轴图",
    pie: "饼图",
    progress: "进度环",
    ranking: "排行",
    share: "占比",
    funnel: "漏斗",
    geography: "地区分布"
  };

  function html(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }

  function kindFor({ title = "", pageTitle = "", legacyType = "" } = {}) {
    const heading = title.trim();
    const profile = window.workbenchChartProfiles?.find({ title: heading, pageTitle });
    if (profile?.kind) return profile.kind;
    if (/客户分布概览/.test(heading)) return "geography";
    if (/漏斗/.test(heading)) return "funnel";
    if (/排行|排名|榜单|拉低榜|低位榜|连续末位|Top\s*\d/i.test(heading)) return "ranking";
    if (/总时长与平均/.test(heading)) return "trend";
    if (/趋势|走势|逐日|每日变化|同比走势|环比走势/.test(heading)) return "trend";
    if (/占比|构成|发送状态|设备在线状态|沟通进度分析/.test(heading)) return "share";
    if (/时段|区间|频次|分布|时长|应用累计|广告平台统计|设备统计/.test(heading)) return "distribution";
    if (/统计图表|微信统计/.test(pageTitle) || legacyType === "daily") return "trend";
    if (legacyType === "team") return "ranking";
    if (Object.hasOwn(labels, legacyType)) return legacyType;
    return "distribution";
  }

  function normalizedPoints(points) {
    return Array.isArray(points) ? points.flatMap((point) => {
      const [label, amount, other] = Array.isArray(point) ? point :
        [point?.label, point?.value, point?.secondary];
      if (label == null || amount == null || amount === "" || !Number.isFinite(Number(amount))) return [];
      const secondary = other == null || other === "" || !Number.isFinite(Number(other)) ? null : Number(other);
      return [{ label: String(label), value: Number(amount), secondary }];
    }) : [];
  }

  function plotLabel(value, length) {
    const characters = [...value];
    return html(characters.length > length ? characters.slice(0, length - 1).join("") + "…" : value);
  }

  function tickLabels(points) {
    const limit = 7;
    const best = Math.max(1, Math.ceil(points.length / limit));
    return points.map((point, index) => index % best === 0 || index === points.length - 1);
  }

  function yScale(points) {
    const minimum = Math.min(0, ...points.map((point) => point.value));
    const maximum = Math.max(0, ...points.map((point) => point.value));
    const gap = (maximum - minimum || 1) / 4;
    const magnitude = 10 ** Math.floor(Math.log10(gap));
    const factor = [1, 2, 2.5, 5, 10].find((candidate) => candidate * magnitude >= gap) || 10;
    const step = factor * magnitude;
    const low = Math.floor(minimum / step) * step;
    const high = Math.max(low + step, Math.ceil(maximum / step) * step);
    return { low, high, step };
  }

  function line(x1, y1, x2, y2, color = gridColor) {
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 +
      '" stroke="' + color + '" stroke-width="1" vector-effect="non-scaling-stroke"/>';
  }

  function text(x, y, value, anchor = "start", size = 11, fill = axisColor) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + size +
      '" fill="' + fill + '">' + value + "</text>";
  }

  function svg({ title, height, width = 520, body, kind, description = "" }) {
    return '<svg viewBox="0 0 ' + width + " " + height + '" width="100%" role="img" aria-label="' +
      html(title + " · " + labels[kind] + "图") + '" style="display:block;height:auto;overflow:visible" ' +
      'xmlns="http://www.w3.org/2000/svg"><title>' + html(title) + "</title>" +
      (description ? "<desc>" + html(description) + "</desc>" : "") +
      '<g font-family="system-ui, sans-serif" style="font-variant-numeric:tabular-nums">' + body + "</g></svg>";
  }

  function chronological(points) {
    if (!points.every((point) => /^(?:\d{4}-)?\d{1,2}[-/]\d{1,2}$/.test(point.label))) return points;
    const asNumber = (label) => label.split(/[-/]/).reduce((date, part) => date * 100 + Number(part), 0);
    return [...points].sort((left, right) => asNumber(left.label) - asNumber(right.label));
  }

  function plot({ title, kind, points, unit, primaryLabel, secondaryUnit, secondaryLabel }) {
    const trend = kind === "trend";
    const grouped = kind === "grouped";
    const dual = kind === "trend" || kind === "combo";
    const seriesVisible = Boolean(primaryLabel || secondaryLabel);
    const width = 520;
    const height = seriesVisible ? 226 : 207;
    const left = 47;
    const top = 16;
    const bottom = 166;
    const hasSecondary = dual && points.some((point) => point.secondary !== null);
    const right = width - (hasSecondary ? 43 : 19);
    const valuesForAxis = grouped ? points.flatMap((point) =>
      point.secondary === null ? [point] : [point, { value: point.secondary }]
    ) : points;
    const { low, high, step } = yScale(valuesForAxis);
    const scaleY = (amount) => bottom - (amount - low) / (high - low) * (bottom - top);
    const secondaryScale = !hasSecondary || !secondaryUnit || secondaryUnit === "%" ? 100 :
      Math.max(1, ...points.map((point) => point.secondary || 0));
    const scaleSecondary = (amount) => bottom - Math.min(secondaryScale, Math.max(0, amount)) / secondaryScale * (bottom - top);
    const slot = (right - left) / points.length;
    const x = (index) => trend && points.length > 1 ? left + index * (right - left) / (points.length - 1)
      : left + (index + 0.5) * slot;
    const ticks = tickLabels(points);
    const count = Math.round((high - low) / step);
    let body = "";
    for (let index = 0; index <= count; index += 1) {
      const value = low + step * index;
      const y = scaleY(value);
      body += line(left, y, right, y, Math.abs(value) < 1e-9 ? "#a6b8af" : gridColor) +
        text(left - 6, y + 4, html(format.format(value)), "end");
    }
    if (hasSecondary) {
      body += [0, secondaryScale / 2, secondaryScale].map((amount) =>
        text(right + 5, scaleSecondary(amount) + 4, html(format.format(amount) + (secondaryUnit || "%")), "start", 10, colors[2])
      ).join("");
    }
    if (trend) {
      const polyline = points.map((point, index) => x(index) + "," + scaleY(point.value)).join(" ");
      body += '<polyline points="' + polyline + '" fill="none" stroke="' + colors[0] +
        '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>';
    }
    const secondaryPoints = hasSecondary ? points.flatMap((point, index) =>
      point.secondary === null ? [] : [[x(index), scaleSecondary(point.secondary), point]]
    ) : [];
    points.forEach((point, index) => {
      const position = x(index);
      const y = scaleY(point.value);
      const itemTitle = "<title>" + html(point.label + "　" + (primaryLabel ? primaryLabel + " " : "") + format.format(point.value) + unit) + "</title>";
      if (trend) {
        body += '<circle cx="' + position + '" cy="' + y + '" r="3.7" fill="white" stroke="' +
          colors[0] + '" stroke-width="2" vector-effect="non-scaling-stroke">' + itemTitle + "</circle>";
      } else {
        const barWidth = Math.min(43, slot * (grouped ? 0.32 : 0.58));
        const zero = scaleY(0);
        const inset = grouped ? barWidth + 1 : barWidth / 2;
        const bar = (leftEdge, amountY, color, tooltip) => '<rect x="' + leftEdge + '" y="' +
          Math.min(amountY, zero) + '" width="' + barWidth + '" height="' +
          Math.max(Math.abs(amountY - zero), 0.8) + '" rx="3" fill="' + color + '">' + tooltip + "</rect>";
        body += bar(position - inset, y, colors[0], itemTitle);
        if (grouped && point.secondary !== null) {
          const tooltip = "<title>" + html(point.label + "　" + secondaryLabel + " " +
            format.format(point.secondary) + (secondaryUnit || unit)) + "</title>";
          body += bar(position + 1, scaleY(point.secondary), colors[2], tooltip);
        }
      }
      if (ticks[index]) {
        const anchor = trend && points.length > 1 && index === 0 ? "start" :
          trend && points.length > 1 && index === points.length - 1 ? "end" : "middle";
        body += text(position, bottom + 19, plotLabel(point.label, 12), anchor);
      }
    });
    if (secondaryPoints.length) {
      const connected = secondaryPoints.map(([x, y]) => x + "," + y).join(" ");
      body += '<polyline points="' + connected + '" fill="none" stroke="' + colors[2] +
        '" stroke-width="2" stroke-dasharray="5 4" stroke-linecap="round" vector-effect="non-scaling-stroke"/>';
      body += secondaryPoints.map(([x, y, point]) => '<circle cx="' + x + '" cy="' + y +
        '" r="3" fill="' + colors[2] + '"><title>' + html(point.label + "　" + (secondaryLabel || "比率") + " " +
          format.format(point.secondary) + (secondaryUnit || "%")) + "</title></circle>").join("");
    }
    if (seriesVisible) {
      const series = [[primaryLabel, colors[0]], [secondaryLabel, colors[2]]].filter(([label]) => label);
      body += series.map(([label, color], index) => {
        const x = left + index * 189;
        return '<rect x="' + x + '" y="' + (height - 16) + '" width="11" height="7" rx="2" fill="' +
          color + '"/>' + text(x + 17, height - 9, html(label), "start", 11, axisColor);
      }).join("");
    }
    return svg({
      title, kind, height, width, body,
      description: (trend ? "横轴为时间，纵轴为统计值。" : "按类别分列比较。") +
        (unit ? "单位为" + unit + "。" : "") + (hasSecondary ? "右轴为" + (secondaryLabel || "比率") + "。" : "")
    });
  }

  function ranking({ title, kind, points, unit }) {
    const width = 520;
    const plotLeft = 144;
    const plotRight = 448;
    const rowHeight = 27;
    const max = Math.max(1, ...points.map((point) => Math.abs(point.value)));
    const hasNegative = points.some((point) => point.value < 0);
    const midpoint = hasNegative ? (plotLeft + plotRight) / 2 : plotLeft;
    const barExtent = (plotRight - plotLeft) / (hasNegative ? 2 : 1);
    const height = 11 + points.length * rowHeight;
    let body = line(midpoint, 2, midpoint, height - 1, "#a6b8af");
    points.forEach((point, index) => {
      const y = index * rowHeight + 5;
      const amount = point.value / max * barExtent;
      body += text(plotLeft - 9, y + 13, plotLabel(point.label, 11), "end") +
        '<rect x="' + Math.min(midpoint, midpoint + amount) + '" y="' + y + '" width="' +
        Math.max(0.8, Math.abs(amount)) + '" height="17" rx="3" fill="' + colors[index % colors.length] +
        '"><title>' + html(point.label + "　" + format.format(point.value) + unit) + "</title></rect>" +
        text(width - 5, y + 13, html(format.format(point.value) + unit), "end");
    });
    return svg({ title, kind, height, width, body, description: "水平条比较各对象数值，左侧为名称，右侧为数值。" });
  }

  function share({ title, kind, points, unit }) {
    const width = 520;
    const height = Math.max(189, 43 + points.length * 24);
    const pie = kind === "pie";
    const progress = kind === "progress";
    const radius = pie ? 37 : 61;
    const strokeWidth = pie ? 74 : 20;
    const circumference = Math.PI * 2 * radius;
    const centerX = 104;
    const centerY = height / 2;
    const total = points.reduce((sum, point) => sum + Math.max(point.value, 0), 0);
    let offset = 0;
    let body = '<circle cx="' + centerX + '" cy="' + centerY + '" r="' + radius +
      '" fill="none" stroke="#e8eeeb" stroke-width="' + strokeWidth + '"/>';
    points.forEach((point, index) => {
      const share = total ? Math.max(point.value, 0) / total : 0;
      const length = share * circumference;
      const color = colors[index % colors.length];
      if (length > 0) {
        body += '<circle cx="' + centerX + '" cy="' + centerY + '" r="' + radius +
          '" fill="none" stroke="' + color + '" stroke-width="' + strokeWidth + '" stroke-dasharray="' +
          length + " " + circumference + '" stroke-dashoffset="' + (-offset) +
          '" transform="rotate(-90 ' + centerX + " " + centerY + ')"><title>' +
          html(point.label + "　" + format.format(share * 100) + "%") + "</title></circle>";
        offset += length;
      }
      const y = (height - points.length * 24) / 2 + 9 + index * 24;
      body += '<circle cx="207" cy="' + (y - 4) + '" r="4" fill="' + color + '"/>' +
        text(219, y, plotLabel(point.label, 18)) +
        text(435, y, html(format.format(point.value) + unit), "end") +
        text(width - 7, y, html(format.format(share * 100) + "%"), "end", 11, "#243d33");
    });
    if (!pie) {
      const first = progress ? points[0] : null;
      body += text(centerX, centerY + 3, html(first ? (total ? format.format(first.value * 100 / total) : "0") + "%" :
        format.format(total)), "middle", 20, "#1e3b32") +
        text(centerX, centerY + 22, first ? html(first.label) : "合计" + (unit ? "（" + html(unit) + "）" : ""), "middle");
    }
    return svg({ title, kind, height, width, body, description: pie ? "按分类显示组成比例。" : progress ?
      "环中为目标分类占比。" : "按分类显示组成比例，环中为总数。" });
  }

  function funnel({ title, kind, points, unit }) {
    const width = 520;
    const ratioBase = Math.max(points[0].value, 0);
    const max = Math.max(1, ...points.map((point) => point.value));
    const stageHeight = 31;
    const height = Math.max(66, points.length * stageHeight + 11);
    const center = 287;
    let body = "";
    points.forEach((point, index) => {
      const start = 5 + index * stageHeight;
      const current = Math.max(0, point.value);
      const next = Math.max(0, points[index + 1]?.value ?? current * 0.9);
      const startWidth = Math.max(0.5, current / max * 140);
      const nextWidth = Math.max(0.5, next / max * 140);
      const area = [center - startWidth + "," + start, center + startWidth + "," + start,
        center + nextWidth + "," + (start + 27), center - nextWidth + "," + (start + 27)].join(" ");
      const summary = format.format(point.value) + unit;
      const ratio = ratioBase ? format.format(current / ratioBase * 100) + "%" : "—";
      body += text(7, start + 18, plotLabel(point.label, 11)) + '<polygon points="' + area + '" fill="' +
        colors[index % colors.length] + '"><title>' + html(point.label + "　" + summary + "　" + ratio) +
        "</title></polygon>" + text(width - 5, start + 18, html(summary + " · " + ratio), "end");
    });
    return svg({ title, kind, height, width, body, description: "阶段从上到下排列，比例按首阶段基数计算。" });
  }

  function dataTable(points, unit, primaryLabel, secondaryLabel, secondaryUnit, kind) {
    const hasSecondary = points.some((point) => point.secondary !== null);
    const ratioKind = ["share", "pie", "progress"].includes(kind);
    const total = ratioKind ? points.reduce((sum, point) => sum + Math.max(point.value, 0), 0)
      : kind === "funnel" ? Math.max(0, points[0].value) : 0;
    const appendRatio = ratioKind || kind === "funnel";
    const cellStyle = ' style="padding:4px 8px;border-bottom:1px solid #e4ebe7;text-align:left"';
    const ratioHeading = ratioKind ? "占比" : "相对首阶段比例";
    return '<details style="margin-top:7px;color:' + axisColor + ';font-size:.78rem">' +
      '<summary style="cursor:pointer;width:fit-content">查看图表数据</summary>' +
      '<div style="overflow:auto"><table style="width:100%;border-collapse:collapse"><thead><tr>' +
      '<th scope="col"' + cellStyle + '>分类或时间</th><th scope="col"' + cellStyle + ">" + html(primaryLabel || "数值") +
      (unit ? "（" + html(unit) + "）" : "") + "</th>" +
      (hasSecondary ? '<th scope="col"' + cellStyle + ">" + html(secondaryLabel || "比率") + "</th>" : "") +
      (appendRatio ? '<th scope="col"' + cellStyle + ">" + ratioHeading + "</th>" : "") +
      "</tr></thead><tbody>" + points.map((point) => '<tr><th scope="row"' + cellStyle + ">" +
        html(point.label) + "</th><td" + cellStyle + ">" + html(format.format(point.value)) + "</td>" +
        (hasSecondary ? "<td" + cellStyle + ">" + (point.secondary === null ? "—" :
          html(format.format(point.secondary) + (secondaryUnit || (kind === "grouped" ? unit : "%")))) + "</td>" : "") +
        (appendRatio ? "<td" + cellStyle + ">" + (total ? html(format.format(Math.max(point.value, 0) / total * 100) + "%") :
          ratioKind ? "0%" : "—") + "</td>" : "") + "</tr>").join("") + "</tbody></table></div></details>";
  }

  function render({ title = "统计", kind = "distribution", points, unit = "", primaryLabel = "", secondaryLabel = "", secondaryUnit = "", order } = {}) {
    const selected = Object.hasOwn(labels, kind) ? kind : "distribution";
    const source = normalizedPoints(points);
    const rankOrder = order || (/拉低|低位|末位|后\s*\d+\s*名/.test(title) ? "asc" : "desc");
    const values = ["trend", "grouped", "combo"].includes(selected) ? chronological(source) :
      selected === "ranking" && rankOrder !== "input" ? source.sort((a, b) =>
        rankOrder === "asc" ? a.value - b.value : b.value - a.value
      ) : source;
    const renderers = { trend: plot, distribution: plot, grouped: plot, combo: plot, ranking, share, pie: share, progress: share, funnel, geography };
    const content = values.length ? renderers[selected]({
      title, kind: selected, points: values, unit, primaryLabel, secondaryLabel, secondaryUnit
    }) + dataTable(values, unit, primaryLabel, secondaryLabel, secondaryUnit, selected) :
      '<p class="muted" role="status">当前条件下没有数据。</p>';
    return '<section class="chart-card statistics-chart" data-chart-kind="' + selected + '">' +
      "<h2>" + html(title) + "<span>" + html(unit || labels[selected]) + "</span></h2>" + content + "</section>";
  }

  function geography({ title, points, unit }) {
    const amounts = new Map(points.map(({ label, value }) => [label, value]));
    const maximum = Math.max(1, ...amounts.values());
    const map = (window.workbenchRegionMap || []).map(([region, path]) => {
      const count = amounts.get(region) || 0;
      const level = count ? Math.max(1, Math.ceil(count * 5 / maximum)) : 0;
      const palette = ["#edf2ef", "#cee5dc", "#9dccbc", "#68ad99", "#3e8b78", "#166d61"];
      return '<path fill="' + palette[level] + '" stroke="#fff" stroke-width=".7" fill-rule="evenodd" d="' + html(path) +
        '"><title>' + html(region + " " + format.format(count) + (unit || "人")) + '</title></path>';
    }).join("");
    return '<svg class="customer-map" viewBox="0 0 600 536" role="img" aria-label="' + html(title + " 地区地图") + '">' +
      map + '</svg><p class="footer-note">颜色越深，演示客户数越多。行政区划底图来自阿里云 DataV GeoAtlas。</p>';
  }

  window.workbenchStatisticsCharts = { render, kindFor };
})();
