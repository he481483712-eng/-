const ms = require('./ms-source.cjs');
const error = Symbol('Error');
const cases = [
  ['功能', '1.5h', false, 5400000],
  ['功能', '2 DAYS', false, 172800000],
  ['功能', '-.5s', false, -500],
  ['功能', '250', false, 250],
  ['边界', 0, false, '0ms'],
  ['边界', 999, false, '999ms'],
  ['边界', 1000, false, '1s'],
  ['边界', 1499, true, '1 second'],
  ['边界', 1500, true, '2 seconds'],
  ['边界', -1499, true, '-1 second'],
  ['边界', -1500, true, '-1 second'],
  ['边界', -1501, true, '-2 seconds'],
  ['边界', -90000, true, '-1 minute'],
  ['异常', '2x', false, undefined],
  ['异常', '', false, error],
  ['异常', null, false, error]
];
const show = x => x === error ? 'Error' : String(JSON.stringify(x) ?? 'undefined');
let failures = 0;
console.log('|类别|输入|long|预期|实际|结果|\n|---|---|---|---|---|---|');
for (const [type, input, long, expected] of cases) {
  let actual;
  try {
    actual = ms(input, {long});
  } catch (e) {
    if (e.constructor !== Error) throw e;
    actual = error;
  }
  const passed = Object.is(actual, expected);
  if (!passed) failures++;
  console.log([type, show(input), long, show(expected), show(actual), passed ? '通过' : '失败'].join(' | '));
}
console.log('\n共 ' + cases.length + ' 条，通过 ' + (cases.length - failures) + ' 条，失败 ' + failures + ' 条。');
process.exitCode = failures ? 1 : 0;
