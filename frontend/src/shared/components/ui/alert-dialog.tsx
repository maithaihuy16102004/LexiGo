import { type HTMLAttributes } from 'react'
import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog'
import { cn } from '@shared/lib/utils'

export const AlertDialog = AlertDialogPrimitive.Root
export const AlertDialogTrigger = AlertDialogPrimitive.Trigger

export function AlertDialogContent({
    className,
    ...props
}: AlertDialogPrimitive.AlertDialogContentProps) {
    return (
        <AlertDialogPrimitive.Portal>
            <div className="fixed inset-0 z-50 bg-black/80" />
            <AlertDialogPrimitive.Content
                className={cn(
                    'fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 sm:rounded-lg',
                    className
                )}
                {...props}
            />
        </AlertDialogPrimitive.Portal>
    )
}

export function AlertDialogHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return (
        <div className={cn('flex flex-col space-y-2 text-center sm:text-left', className)} {...props} />
    )
}

export function AlertDialogFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
    return (
        <div className={cn('flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2', className)} {...props} />
    )
}

export function AlertDialogTitle({ className, ...props }: AlertDialogPrimitive.AlertDialogTitleProps) {
    return (
        <AlertDialogPrimitive.Title className={cn('text-lg font-semibold', className)} {...props} />
    )
}

export function AlertDialogDescription({ className, ...props }: AlertDialogPrimitive.AlertDialogDescriptionProps) {
    return (
        <AlertDialogPrimitive.Description className={cn('text-sm text-muted-foreground', className)} {...props} />
    )
}

export const AlertDialogCancel = AlertDialogPrimitive.Cancel
export const AlertDialogAction = AlertDialogPrimitive.Action
