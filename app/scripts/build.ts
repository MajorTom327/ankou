const entrypoints = ["src/index.ts"];

// Standard Linux x64
await Bun.build({
  entrypoints: entrypoints,
  compile: {
    target: "bun-darwin-arm64",
    outfile: "./dist/ankou",
  },
});
