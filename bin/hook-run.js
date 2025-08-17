#!/usr/bin/env node
import { runOnFile } from "../src/run.js";

// Git passes: <path> [source] [sha]
// We only need the path
const [, , file] = process.argv;
runOnFile(file);
