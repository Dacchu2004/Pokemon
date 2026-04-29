import { Badge } from "@/components/ui/badge";
import { TYPE_COLORS } from "@/lib/constants";
import { capitalize } from "@/lib/helpers";
import { cn } from "@/lib/utils";

export default function TypeFilter({ types, selectedType, onTypeSelect }) {
  const handleClick = (typeName) => {
    if (selectedType === typeName) {
      onTypeSelect(null);
    } else {
      onTypeSelect(typeName);
    }
  };

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-muted scrollbar-track-transparent">
      <button
        onClick={() => onTypeSelect(null)}
        className={cn(
          "shrink-0 inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer border",
          !selectedType
            ? "bg-primary text-primary-foreground border-primary shadow-sm scale-105"
            : "bg-transparent text-foreground border-border hover:bg-accent"
        )}
      >
        All
      </button>

      {types.map((type) => {
        const color = TYPE_COLORS[type];
        const isSelected = selectedType === type;

        return (
          <button
            key={type}
            onClick={() => handleClick(type)}
            className={cn(
              "shrink-0 inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer border",
              isSelected
                ? cn(color?.bg, color?.text, "border-transparent shadow-sm scale-105")
                : "bg-transparent text-foreground border-border hover:bg-accent"
            )}
          >
            {capitalize(type)}
          </button>
        );
      })}
    </div>
  );
}
