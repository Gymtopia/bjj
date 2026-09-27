import { Config } from "@remotion/cli/config";

// Optional override for environments with a preinstalled Chrome headless shell.
if (process.env.REMOTION_CHROME) Config.setBrowserExecutable(process.env.REMOTION_CHROME);
