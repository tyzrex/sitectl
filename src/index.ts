#! /usr/bin/env node
import { Command } from "commander";

const program = new Command();

program
  .name("sitectl")
  .description("A CLI tool for managing site configurations")
  .version("1.0.0");

program.parse();
