import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@shared/components/ui/sheet'
import { UserForm } from './UserForm'
import type { User } from '../types/user.types'

interface UserSheetProps {
    user: User | null
    onClose: () => void
}

export function UserSheet({ user, onClose }: UserSheetProps) {
    const isEditing = !!user?.id

    return (
        <Sheet open={!!user} onOpenChange={(open) => !open && onClose()}>
            <SheetContent className="sm:max-w-lg">
                <SheetHeader>
                    <SheetTitle>
                        {isEditing ? 'Chỉnh sửa người dùng' : 'Thêm người dùng mới'}
                    </SheetTitle>
                </SheetHeader>
                <div className="py-6">
                    <UserForm
                        user={user}
                        onSuccess={onClose}
                    />
                </div>
            </SheetContent>
        </Sheet>
    )
}
