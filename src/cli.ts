#!/usr/bin/env node

import pkg from "../package.json" with { type: "json" };

const command = process.argv[2] ?? "--help";

switch (command) {
  case "--version":
    console.log(pkg.version);
    break;

  case "--help":
    console.log("Usage: agentic-assessment [--help | --version]");
    break;

  default:
    console.error(`Unknown command: ${command}`);
    process.exitCode = 1;
}
