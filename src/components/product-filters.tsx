"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ProductFilters {
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  sortOrder: "asc" | "desc";
  onSortOrderChange: (value: "asc" | "desc") => void;
  loadingCategories?: boolean;
}

export default function ProductFilters({
  categories,
  selectedCategory,
  onCategoryChange,
  sortOrder,
  onSortOrderChange,
  loadingCategories,
}: ProductFilters) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-3">
        <label
          htmlFor="category-select"
          className="text-sm text-muted-foreground"
        >
          Category
        </label>
        <Select value={selectedCategory} onValueChange={onCategoryChange}>
          <SelectTrigger id="category-select" className="w-56">
            <SelectValue placeholder="Select category" />
          </SelectTrigger>
          <SelectContent>
            {(loadingCategories ? ["all"] : categories)?.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat === "all" ? "All" : cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Select
        value={sortOrder}
        onValueChange={(v) => onSortOrderChange(v as "asc" | "desc")}
      >
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Select order" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="asc">Lowest first</SelectItem>
          <SelectItem value="desc">Highest first</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
