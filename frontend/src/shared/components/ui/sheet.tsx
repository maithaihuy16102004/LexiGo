import { type HTMLAttributes } from 'react'
import * as SheetPrimitive from '@radix-ui/react-dialog'
import { cn } from '@shared/lib/utils'

export const Sheet = SheetPrimitive.Root
export const SheetTrigger = SheetPrimitive.Trigger
export const SheetContent = ({ className, ...props }: SheetPrimitive.DialogContentProps) => (
    <SheetPrimitive.Portal>
        <SheetPrimitive.Overlay className="fixed inset-0 z-50 bg-black/80" />
        <SheetPrimitive.Content
            className={cn(
                'fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:duration-500',
                'right-0 top-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm',
                className
            )}
            {...props}
        />
    </SheetPrimitive.Portal>
)
export const SheetHeader = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
    <div className={cn('flex flex-col space-y-2 text-center sm:text-left', className)} {...props} />
)
export const SheetTitle = ({ className, ...props }: SheetPrimitive.DialogTitleProps) => (
    <SheetPrimitive.Title className={cn('text-lg font-semibold text-foreground', className)} {...props} />
)
