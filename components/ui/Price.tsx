interface PriceProps {
  amount: number;
  currency?: "USD";
  period?: "night" | "stay" | "month";
  compact?: boolean;
  className?: string;
}

export const Price = ({
  amount,
  currency = "USD",
  period,
  compact = false,
  className = "",
}: PriceProps) => {
  const symbol = currency === "USD" ? "$" : "";

  return (
    <p className={`text-zinc-900 ${compact ? "text-sm" : "text-base"} ${className}`}>
      <span className="font-semibold">{symbol}{amount}</span>
      {period ? <span className="text-zinc-600"> {period}</span> : null}
    </p>
  );
};