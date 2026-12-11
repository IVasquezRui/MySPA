import React from "react";
import { Cpu, Database, Layout, Server, ShieldCheck } from "lucide-react";
import { StackIconName } from "@/data/stack";

export function StackIcon({
  name,
  className = "h-5 w-5",
}: {
  name: StackIconName;
  className?: string;
}) {
  switch (name) {
    case "layout":
      return <Layout className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "server":
      return <Server className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "cpu":
      return <Cpu className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "database":
      return <Database className={className} strokeWidth={1.75} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
}
