import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "等差数列";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "arithmetic_sum",
    description: "等差数列求和：首项 a、公差 d、项数 n。",
    parameters: {"a":{"type":"number","required":true,"description":"a"},"d":{"type":"number","required":true,"description":"d"},"n":{"type":"number","required":true,"description":"n"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: a.n * (2 * a.a + (a.n - 1) * a.d) / 2 }))(args),
  }));
}

export { apply, inject, name };
