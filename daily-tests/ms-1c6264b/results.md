|类别|输入|long|预期|实际|结果|
|---|---|---|---|---|---|
功能 | "1.5h" | false | 5400000 | 5400000 | 通过
功能 | "2 DAYS" | false | 172800000 | 172800000 | 通过
功能 | "-.5s" | false | -500 | -500 | 通过
功能 | "250" | false | 250 | 250 | 通过
边界 | 0 | false | "0ms" | "0ms" | 通过
边界 | 999 | false | "999ms" | "999ms" | 通过
边界 | 1000 | false | "1s" | "1s" | 通过
边界 | 1499 | true | "1 second" | "1 second" | 通过
边界 | 1500 | true | "2 seconds" | "2 seconds" | 通过
边界 | -1499 | true | "-1 second" | "-1 second" | 通过
边界 | -1500 | true | "-1 second" | "-1 seconds" | 失败
边界 | -1501 | true | "-2 seconds" | "-2 seconds" | 通过
边界 | -90000 | true | "-1 minute" | "-1 minutes" | 失败
异常 | "2x" | false | undefined | undefined | 通过
异常 | "" | false | Error | Error | 通过
异常 | null | false | Error | Error | 通过

共 16 条，通过 14 条，失败 2 条。
