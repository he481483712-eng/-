# ms 2.1.3 时间转换测试

[vercel/ms 源码](https://github.com/vercel/ms/tree/1c6264b795492e8fdecbc82cb8802fcfbfc08d26) · [MIT 许可](LICENSE.md) · [逐项结果](results.md) · [测试脚本](test.cjs)

Codex 使用 Node.js 22.21.0 自动执行 16 条用例，14 条通过，2 条失败。小数、大小写、无单位输入、秒与毫秒切换及非法输入均符合预期。两条失败指向同一个英文单位显示问题。

## 负数取整后单位仍为复数

调用 `ms(-1500, {long: true})`，实际得到 `-1 seconds`。把输入换成 -1499 和 -1501，分别得到 `-1 second` 和 `-2 seconds`。分钟也能复现，-90000 输出 `-1 minutes`。

判定依据是沿用 JavaScript 的 Math.round 取整，显示值绝对值为 1 时用单数。按此规则，两条预期为 `-1 second` 和 `-1 minute`。这是对英文格式一致性的判断。源码的 plural 函数按取整前的绝对值判断复数，而 Math.round(-1.5) 为 -1。建议按取整后的数值选择单位。影响限于长格式文案，结论仅针对所测版本。

## 复现

在本目录用 Node.js 22.21.0 运行以下命令。ms-source.cjs 是上述提交的 index.js 原件，仅修改了文件名。脚本只需读取当前目录，无需安装依赖。

```sh
node --permission --allow-fs-read=. test.cjs
```

输出每条输入、预期和实际值。存在失败时退出码为 1。
