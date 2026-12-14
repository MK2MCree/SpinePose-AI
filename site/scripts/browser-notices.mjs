import { readFile, writeFile } from "node:fs/promises";

const packages = [
  ["React", "react/LICENSE"],
  ["React DOM", "react-dom/LICENSE"],
  ["Scheduler", "scheduler/LICENSE"],
  ["Apache ECharts", "echarts/LICENSE"],
  ["Apache ECharts notice", "echarts/NOTICE"],
  ["ECharts d3 license", "echarts/licenses/LICENSE-d3"],
  ["ZRender", "zrender/LICENSE"],
  ["tslib", "echarts/node_modules/tslib/LICENSE.txt"],
];
const notices = await Promise.all(packages.map(async ([name, path]) =>
  `${name}\n${await readFile(new URL(`node_modules/${path}`, new URL("../", import.meta.url)), "utf8")}`,
));
await writeFile(new URL("../web/dashboard/THIRD_PARTY_LICENSES.txt", new URL("../", import.meta.url)),
  notices.join("\n\n----------------------------------------\n\n"), "utf8");
