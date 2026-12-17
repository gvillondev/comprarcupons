import logoAsset from "@/assets/logo.png.asset.json";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <img
      src={logoAsset.url}
      alt="Logo"
      width={256}
      height={256}
      className={cn("size-9 shrink-0 object-contain", className)}
    />
  );
}
