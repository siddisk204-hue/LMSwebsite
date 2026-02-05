"use client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter, Gamepad2, Sparkles, Brain, Palette, Shield, Code2 } from "lucide-react"

interface CourseFiltersProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
  searchQuery: string
  onSearchChange: (query: string) => void
}

const categories = [
  { id: "all", label: "All Quests", icon: Gamepad2 },
  { id: "Programming", label: "Programming", icon: Code2 },
  { id: "Data Science", label: "Data Science", icon: Brain },
  { id: "Design", label: "Design", icon: Palette },
  { id: "AI & ML", label: "AI & ML", icon: Sparkles },
  { id: "Security", label: "Security", icon: Shield },
]

export function CourseFilters({ selectedCategory, onCategoryChange, searchQuery, onSearchChange }: CourseFiltersProps) {
  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          placeholder="Search quests..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-12 h-12 bg-card/50 border-border/50 focus:border-primary/50 focus:ring-primary/20"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const Icon = category.icon
          const isSelected = selectedCategory === category.id
          return (
            <Button
              key={category.id}
              variant={isSelected ? "default" : "outline"}
              onClick={() => onCategoryChange(category.id)}
              className={`gap-2 transition-all duration-300 ${
                isSelected
                  ? "bg-gradient-to-r from-primary to-accent border-0 shadow-lg shadow-primary/30"
                  : "border-border/50 hover:border-primary/50 hover:bg-primary/10"
              }`}
            >
              <Icon className="h-4 w-4" />
              {category.label}
            </Button>
          )
        })}
      </div>
    </div>
  )
}
