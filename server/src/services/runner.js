import { VM } from 'vm2';

export function runUserCode({ code, testCases = [], timeoutMs = 1000 }) {
  const vm = new VM({
    timeout: timeoutMs,
    sandbox: {},
    eval: false,
    wasm: false,
  });

  const results = [];
  let passedAll = true;
  let errorOnCompile = null;

  try {
    vm.run(code);
  } catch (err) {
    errorOnCompile = String(err?.message || err);
    return { passed: false, error: errorOnCompile, results };
  }

  for (const tc of testCases) {
    try {
      const fn = vm.run('(typeof solution !== "undefined" ? solution : undefined)');
      if (typeof fn !== 'function') {
        throw new Error('Define function named solution(...) in your code');
      }
      const received = fn(...(tc.args || []));
      const passed = deepEqual(received, tc.expected);
      if (!passed) passedAll = false;
      results.push({ passed, received, expected: tc.expected });
    } catch (err) {
      passedAll = false;
      results.push({ passed: false, error: String(err?.message || err) });
    }
  }

  return { passed: passedAll, results };
}

function deepEqual(a, b) {
  try {
    return JSON.stringify(a) === JSON.stringify(b);
  } catch {
    return a === b;
  }
}
