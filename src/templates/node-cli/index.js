import { argv, stdout } from "node:process";

const name = argv.slice(2).join(" ").trim();
stdout.write(`Hello, ${name || "world"}!\n`);
