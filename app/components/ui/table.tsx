import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "~/lib/utils"

const tableVariants = cva(
  "w-full border-separate border-spacing-0 text-sm [&_tr:last-child]:border-0",
  {
    variants: {
      variant: {
        default: "[&_th]:bg-muted/30 [&_th]:font-medium [&_th]:text-muted-foreground [&_th]:backdrop-blur-sm",
        card: "rounded-xl border shadow-sm [&_th]:bg-card/80 [&_th]:font-semibold [&_th]:text-foreground [&_th]:backdrop-blur-sm [&_th]:shadow-sm",
        minimal: "[&_th]:border-b [&_th]:font-medium [&_th]:text-muted-foreground"
      },
      size: {
        default: "[&_th]:h-12 [&_td]:p-4 [&_th]:px-4 [&_th]:py-3",
        compact: "[&_th]:h-10 [&_td]:p-3 [&_th]:px-3 [&_th]:py-2 text-sm",
        relaxed: "[&_th]:h-14 [&_td]:p-5 [&_th]:px-5 [&_th]:py-4"
      },
      radius: {
        none: "rounded-none",
        sm: "[&.table-card]:rounded-sm",
        md: "[&.table-card]:rounded-md",
        lg: "[&.table-card]:rounded-lg",
        xl: "[&.table-card]:rounded-xl",
        full: "[&.table-card]:rounded-full"
      }
    },
    compoundVariants: [
      {
        variant: "card",
        className: "table-card"
      }
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
      radius: "lg"
    }
  }
)

interface TableProps
  extends React.HTMLAttributes<HTMLTableElement>,
    VariantProps<typeof tableVariants> {
  wrapperClass?: string
}

const Table = React.forwardRef<HTMLTableElement, TableProps>(
  ({ className, variant, size, radius, wrapperClass, ...props }, ref) => (
    <div 
      className={cn(
        "relative w-full overflow-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-border scrollbar-thumb-rounded-full",
        wrapperClass
      )}
    >
      <table
        ref={ref}
        className={cn(
          "relative w-full border-separate border-spacing-0 bg-background",
          tableVariants({ variant, size, radius, className })
        )}
        {...props}
      />
    </div>
  )
)
Table.displayName = "Table"

const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead
    ref={ref}
    className={cn(
      "sticky top-0 z-10 [&_tr]:border-b [&_tr]:hover:bg-transparent",
      "bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
      "transition-colors duration-200",
      className
    )}
    {...props}
  />
))
TableHeader.displayName = "TableHeader"

const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tbody
    ref={ref}
    className={cn(
      "[&_tr:last-child]:border-0 [&_tr]:border-b [&_tr]:border-border/50",
      "[&_tr]:transition-all [&_tr]:duration-200 [&_tr]:ease-in-out",
      "[&_tr:hover]:bg-muted/30 [&_tr:focus-within]:bg-muted/30",
      className
    )}
    {...props}
  />
))
TableBody.displayName = "TableBody"

const TableFooter = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tfoot
    ref={ref}
    className={cn(
      "sticky bottom-0 z-10 border-t bg-background/95 backdrop-blur",
      "[&>tr]:last:border-b-0 [&>tr]:border-t",
      "supports-[backdrop-filter]:bg-background/60",
      className
    )}
    {...props}
  />
))
TableFooter.displayName = "TableFooter"

const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement> & {
    clickable?: boolean
  }
>(({ className, clickable = false, ...props }, ref) => (
  <tr
    ref={ref}
    className={cn(
      "group/row relative border-border/20 transition-all duration-200",
      "hover:shadow-sm hover:shadow-muted-foreground/5",
      "data-[state=selected]:bg-muted/50",
      clickable && "cursor-pointer hover:bg-muted/20",
      "[&:has([role=checkbox])]:cursor-pointer",
      className
    )}
    {...props}
  />
))
TableRow.displayName = "TableRow"

const TableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement> & {
    sortable?: boolean
  }
>(({ className, sortable = false, ...props }, ref) => (
  <th
    ref={ref}
    className={cn(
      "text-muted-foreground relative whitespace-nowrap text-left align-middle text-sm font-medium",
      "transition-colors duration-200 hover:text-foreground/80",
      "[&:has([role=checkbox])]:pr-0 [&>button]:h-full [&>button]:w-full [&>button]:text-left",
      sortable && "cursor-pointer select-none",
      className
    )}
    scope="col"
    {...props}
  >
    <div className={cn("flex items-center space-x-2", sortable && "group")}>
      {props.children}
      {sortable && (
        <span className="opacity-0 transition-opacity group-hover:opacity-100">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="ml-1 h-3.5 w-3.5"
          >
            <path d="m7 15 5 5 5-5" />
            <path d="m7 9 5-5 5 5" />
          </svg>
        </span>
      )}
    </div>
  </th>
))
TableHead.displayName = "TableHead"

const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement> & {
    align?: 'left' | 'center' | 'right'
    truncate?: boolean
  }
>(({ className, align = 'left', truncate = false, ...props }, ref) => {
  const alignClass = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  }[align]

  return (
    <td
      ref={ref}
      className={cn(
        'relative py-3.5 align-middle transition-colors duration-200',
        '[&:has([role=checkbox])]:pr-0',
        'group-hover/row:bg-muted/10',
        alignClass,
        truncate && 'max-w-[200px] overflow-hidden text-ellipsis whitespace-nowrap',
        className
      )}
      {...props}
    />
  )
})
TableCell.displayName = "TableCell"

const TableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.HTMLAttributes<HTMLTableCaptionElement>
>(({ className, ...props }, ref) => (
  <caption
    ref={ref}
    className={cn("mt-4 text-sm text-muted-foreground", className)}
    {...props}
  />
))
TableCaption.displayName = "TableCaption"

// Skeleton components for loading states
export const TableSkeleton = ({
  rows = 5,
  cols = 4,
  className,
  variant = 'default',
}: {
  rows?: number
  cols?: number
  className?: string
  variant?: 'default' | 'card'
}) => {
  const isCard = variant === 'card'
  
  return (
    <div className={cn("w-full overflow-hidden", isCard && "rounded-xl border shadow-sm", className)}>
      <div className="space-y-4 p-4">
        {[...Array(rows)].map((_, i) => (
          <div 
            key={i} 
            className={cn(
              "grid gap-4",
              `grid-cols-${cols}`,
              "animate-pulse"
            )}
            style={{
              gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
              animationDelay: `${i * 0.05}s`,
              animationDuration: '1.5s',
              animationIterationCount: 'infinite',
              animationTimingFunction: 'cubic-bezier(0.4, 0, 0.6, 1)'
            }}
          >
            {[...Array(cols)].map((_, j) => (
              <div
                key={j}
                className={cn(
                  "h-4 rounded-md bg-muted",
                  i % 2 === 0 ? 'bg-muted' : 'bg-muted/50',
                  j === 0 && 'ml-2',
                  j === cols - 1 && 'mr-2'
                )}
                style={{
                  width: `${70 + Math.random() * 30}%`,
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
