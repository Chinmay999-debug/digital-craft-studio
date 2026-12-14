/*
 * Healvo's name set as on healvo.in: Poppins Bold, "Heal" in navy and "vo" in teal.
 * On dark surfaces the navy would disappear, so "Heal" switches to the light ink colour.
 */
export function HealvoWordmark({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <span className="font-healvo font-bold tracking-[-0.045em]">
      <span className={tone === "dark" ? "text-ink-fg" : "text-healvo-navy"}>Heal</span>
      <span className="text-healvo-teal">vo</span>
    </span>
  );
}
