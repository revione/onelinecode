import assert from "node:assert/strict";
import { formatToOneLine } from "./formatter";

const defaultOptions = {
  collapseWhitespace: true,
  trimSelection: true
};

assert.equal(
  formatToOneLine("const value = {\n  name: 'demo',\n  active: true\n};", defaultOptions),
  "const value = { name: 'demo', active: true };"
);

assert.equal(
  formatToOneLine("\tif (ok) {\r\n\t\treturn true;\r\n\t}", defaultOptions),
  "if (ok) { return true; }"
);

assert.equal(
  formatToOneLine("  a   b\n\tc  ", {
    collapseWhitespace: false,
    trimSelection: false
  }),
  "  a   b \tc  "
);

console.log("formatter tests passed");
