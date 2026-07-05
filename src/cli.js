function run(argv) {
  const args = argv.slice(2);

  if (args.includes("--help") || args.includes("-h")) {
    console.log("Usage: learning-hub [options]");
    console.log("");
    console.log("Options:");
    console.log("  -h, --help    Show help");
    return;
  }

  console.log("learning-hub CLI");
}

module.exports = { run };
