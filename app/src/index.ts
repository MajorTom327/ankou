import { join } from "node:path";
import { add } from "@ankou/pm/add";
import { init } from "@ankou/pm/init";
import { install } from "@ankou/pm/install";
import { publish } from "@ankou/pm/publish";

import yargs from "yargs";
import { hideBin } from "yargs/helpers";

async function main() {
  return yargs(hideBin(Bun.argv))
    .command(
      "pm <command>",
      "Package manager commands",
      (yargs) => {
        return yargs
          .command({
            command: "init",
            describe: "Initialize ankou",
            handler: () => init(),
          })
          .command({
            command: "install",
            describe: "Install all the skill dependencies",
            handler: () => install(),
          })
          .command({
            command: "publish <skill>",
            describe: "Publish a skill to the store",
            handler: (args) => publish(join(".claude/skills", args.skill)),
          })
          .command({
            command: "add <skill>",
            describe: "Publish a skill to the store",
            handler: (args) => add(args.skill),
          })
          .demandCommand(1)
          .strict();
      },

      () => {},
    )
    .demandCommand(1)
    .strict()
    .parse();
}

await main();
