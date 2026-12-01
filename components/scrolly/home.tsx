"use client";

import ScrollyShell from "./shell";
import Story from "./story";

export default function ScrollyHome() {
  return <ScrollyShell>{(reduced) => <Story reduced={reduced} />}</ScrollyShell>;
}
