import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ArrowUpDown, Search, SlidersHorizontal } from 'lucide-react'
import { memo, useCallback } from 'react'
import type { SortDirection } from './projects.types'

const SELECT_ITEM_CLASS =
  'data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary dark:data-[state=checked]:text-primary-foreground focus:data-[state=checked]:bg-primary focus:data-[state=checked]:text-primary-foreground dark:focus:data-[state=checked]:bg-primary dark:focus:data-[state=checked]:text-primary-foreground data-[state=checked]:[&_*]:!text-primary-foreground focus:data-[state=checked]:[&_*]:!text-primary-foreground dark:data-[state=checked]:[&_*]:!text-primary-foreground dark:focus:data-[state=checked]:[&_*]:!text-primary-foreground data-[state=checked]:font-medium pr-2 [&_svg]:hidden [&>span:first-of-type]:hidden'

export interface ProjectsToolbarProps {
  readonly search: string
  readonly onSearchChange: (value: string) => void
  readonly selectedType: string
  readonly onTypeChange: (value: string) => void
  readonly availableTypes: readonly string[]
  readonly sortDirection: SortDirection
  readonly onSortDirectionChange: (sortDirection: SortDirection) => void
}

export const ProjectsToolbar = memo(function ProjectsToolbar({
  search,
  onSearchChange,
  selectedType,
  onTypeChange,
  availableTypes,
  sortDirection,
  onSortDirectionChange,
}: ProjectsToolbarProps) {
  const toggleSort = useCallback(() => {
    onSortDirectionChange(sortDirection === 'desc' ? 'asc' : 'desc')
  }, [sortDirection, onSortDirectionChange])

  const sortLabel = `Sort: Year (${sortDirection})`

  return (
    <div className="flex flex-1 items-center justify-end gap-2.5 sm:flex-initial">
      {/* Search Input */}
      <div className="relative w-full sm:w-44">
        <Search
          className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
          aria-hidden="true"
        />
        <Input
          id="projects-search"
          type="search"
          placeholder="Search..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
          aria-label="Search projects"
        />
      </div>

      {/* Mobile filter button via Popover (< md) */}
      <div className="md:hidden">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="icon" aria-label="Open filter options">
              <SlidersHorizontal className="size-4" aria-hidden="true" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-64 p-4">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <span className="text-muted-foreground text-xs font-medium">Type</span>
                <Select value={selectedType} onValueChange={onTypeChange}>
                  <SelectTrigger className="w-full" aria-label="Filter by type">
                    <SelectValue placeholder="All Types" />
                  </SelectTrigger>
                  <SelectContent position="popper" className="max-h-60">
                    {availableTypes.map((type) => (
                      <SelectItem key={type} value={type} className={SELECT_ITEM_CLASS}>
                        {type === 'all' ? 'All Types' : type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-muted-foreground text-xs font-medium">Ordering</span>
                <Button variant="outline" size="sm" onClick={toggleSort} className="justify-start">
                  <ArrowUpDown className="mr-2 size-3.5" aria-hidden="true" />
                  <span>{sortLabel}</span>
                </Button>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>

      {/* Desktop inline controls (md and above) */}
      <div className="hidden items-center gap-2.5 md:flex">
        <Select value={selectedType} onValueChange={onTypeChange}>
          <SelectTrigger className="w-44" aria-label="Filter by type">
            <SelectValue placeholder="All Types" />
          </SelectTrigger>
          <SelectContent position="popper" className="max-h-60">
            {availableTypes.map((type) => (
              <SelectItem key={type} value={type} className={SELECT_ITEM_CLASS}>
                {type === 'all' ? 'All Types' : type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button
          variant="outline"
          className="hover:border-primary hover:bg-primary hover:text-primary-foreground dark:hover:border-primary dark:hover:bg-primary dark:hover:text-primary-foreground w-44 justify-center transition-colors"
          onClick={toggleSort}
          aria-label={`Toggle sort order. Current ${sortLabel}`}
        >
          <ArrowUpDown className="mr-2 size-4" aria-hidden="true" />
          <span>{sortLabel}</span>
        </Button>
      </div>
    </div>
  )
})
