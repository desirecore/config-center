# 计价策略

[原厂单价、促销和分时取价](../../pricing.md)使用独立目录。本页维护换算策略。

自预设批次 166 起，配置中心按项目确认的固定换算值将每美元折算从 7.2 元调整为 7.3 元。加价系数 markupRatio 保持 1.5。usdToCny 仅用于美元换算，人民币原价不参与换算。此值由项目指定，不随市场汇率自动浮动。

变更前确认结算负责人给出的系数、币种、是否追踪市场、取值来源/日期及生效范围；核对上下游舍入与单位，评估旧客户端影响并更新 manifest。每次计价变更和全供应商刷新时复查，本次未从汇率网站自动替换。

<!-- data-source:start -->
```json
{
  "kind": "policy",
  "config": "compute/pricing.json",
  "checkedAt": "2026-12-28",
  "status": "policy",
  "claims": {
    "markupRatio": 1.5,
    "usdToCny": 7.3
  }
}
```
<!-- data-source:end -->
