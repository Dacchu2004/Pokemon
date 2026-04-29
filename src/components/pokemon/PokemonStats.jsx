import { STAT_LABELS, STAT_COLORS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function PokemonStats({ stats }) {
  if (!stats || stats.length === 0) return null;

  const maxStat = 255;

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Base Stats
      </h3>
      <div className="space-y-2.5">
        {stats.map((stat, index) => {
          const percentage = (stat.value / maxStat) * 100;
          const label = STAT_LABELS[stat.name] || stat.name;
          const barColor = STAT_COLORS[stat.name] || "bg-gray-400";

          return (
            <div key={stat.name} className="flex items-center gap-3">
              <span className="w-16 text-xs font-medium text-muted-foreground text-right shrink-0">
                {label}
              </span>
              <span className="w-8 text-sm font-bold tabular-nums text-right shrink-0">
                {stat.value}
              </span>

              <div className="flex-1 h-2.5 rounded-full bg-muted overflow-hidden">
                <div
                  className={cn(barColor, "h-full rounded-full transition-all duration-700 ease-out")}
                  style={{
                    width: `${percentage}%`,
                    transitionDelay: `${index * 80}ms`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex items-center gap-3 pt-2 border-t">
        <span className="w-16 text-xs font-semibold text-muted-foreground text-right">
          Total
        </span>
        <span className="w-8 text-sm font-bold tabular-nums text-right">
          {stats.reduce((sum, s) => sum + s.value, 0)}
        </span>
        <div className="flex-1" />
      </div>
    </div>
  );
}
