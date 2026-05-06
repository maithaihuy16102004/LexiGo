# UI & Styling Standards

## Libraries
- **shadcn/ui**: Component library chính.
- **Tailwind CSS**: Utility-first styling.
- **Lucide React**: Icons.

## Guidelines
- LUÔN dùng hàm `cn()` để merge Tailwind classes.
- LUÔN dùng CSS variables của shadcn (`bg-background`, `text-foreground`, `border`, etc.).
- **Responsive**: Mobile-first (sm:, md:, lg:, xl:).
- KHÔNG dùng inline style (trừ giá trị dynamic từ JS).
- KHÔNG hardcode màu hex/rgb — dùng Tailwind tokens.
- KHÔNG tạo CSS class tùy ý — chỉ dùng `@layer` nếu thực sự cần.

## Components
- Đặt shadcn components trong `src/shared/components/ui/`.
- Extend shadcn components khi cần thiết thay vì sửa trực tiếp code gốc nếu có thể.
