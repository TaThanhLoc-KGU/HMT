# HMT — Humada Media Team · Website Spec

> Tài liệu này mô tả đầy đủ yêu cầu kỹ thuật, giao diện, tính năng và hành vi của website CLB Humada Media Team (CLB Nhiếp ảnh & Truyền thông THPT). Dùng làm input trực tiếp cho Claude Code.
>
> **Phạm vi:** Môi trường development trên máy local. Deploy lên server là bước riêng, không nằm trong spec này.

---

## 1. Tổng quan dự án

| Thuộc tính | Giá trị |
|---|---|
| Tên dự án | HMT Website |
| Tên CLB | Humada Media Team |
| Viết tắt | HMT |
| Loại | Website giới thiệu CLB + thư viện ảnh |
| Đối tượng dùng | Khách vãng lai (public), Thành viên CLB, Admin |
| Frontend | Next.js 14 (App Router) |
| Backend / DB | PocketBase (self-hosted, chạy local) |
| Lưu trữ ảnh | PocketBase built-in Storage |
| Ngôn ngữ UI | Tiếng Việt |

---

## 2. Kiến trúc hệ thống (Development)

```
[Browser: localhost:3000]
        │
        ▼
[Next.js Dev Server :3000]          ← npm run dev
        │
        │  HTTP (fetch / PocketBase SDK)
        ▼
[PocketBase :8090]                  ← ./pocketbase serve
        └── pb_data/
              ├── data.db           (SQLite — toàn bộ dữ liệu)
              └── storage/          (ảnh upload)
              
[PocketBase Admin UI]               ← localhost:8090/_/
        └── Quản lý collections, records, rules trực tiếp trên trình duyệt
```

### 2.1 Cài đặt PocketBase (backend)

**Bước 1 — Tải PocketBase:**
```bash
# Tạo thư mục backend riêng cạnh project Next.js
mkdir hmt-backend && cd hmt-backend

# macOS (Apple Silicon)
curl -L https://github.com/pocketbase/pocketbase/releases/latest/download/pocketbase_*_darwin_arm64.zip -o pb.zip

# macOS (Intel)
curl -L https://github.com/pocketbase/pocketbase/releases/latest/download/pocketbase_*_darwin_amd64.zip -o pb.zip

# Linux (Ubuntu/Debian)
curl -L https://github.com/pocketbase/pocketbase/releases/latest/download/pocketbase_*_linux_amd64.zip -o pb.zip

# Windows: tải tay tại https://github.com/pocketbase/pocketbase/releases/latest
# Giải nén, chạy pocketbase.exe

unzip pb.zip
chmod +x pocketbase      # macOS/Linux
```

**Bước 2 — Chạy PocketBase:**
```bash
./pocketbase serve
# → Chạy tại http://127.0.0.1:8090
# → Admin UI tại http://127.0.0.1:8090/_/
```

**Bước 3 — Tạo tài khoản admin lần đầu:**
- Mở `http://127.0.0.1:8090/_/`
- Điền email + password để tạo superuser
- Ghi nhớ thông tin này

**Bước 4 — Tạo Collections theo schema (mục 3)**

Có 2 cách:
- **Cách 1 (khuyên dùng):** Import file `pb_schema.json` (xem mục 3.0)
- **Cách 2:** Tạo tay từng collection trong Admin UI tại `/_/`

### 2.2 Cài đặt Next.js (frontend)

```bash
# Tạo project Next.js
npx create-next-app@latest hmt-frontend \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*"

cd hmt-frontend

# Cài dependencies
npm install pocketbase @dnd-kit/core @dnd-kit/sortable @dnd-kit/utilities \
  react-masonry-css yet-another-react-lightbox \
  clsx tailwind-merge lucide-react

# Cài shadcn/ui
npx shadcn-ui@latest init
# Chọn: Default style, Zinc base color, CSS variables: yes

# Cài shadcn components cần dùng
npx shadcn-ui@latest add button input textarea select switch badge \
  tabs dialog form table skeleton toast dropdown-menu separator
```

**Tạo file `.env.local`:**
```env
# .env.local
NEXT_PUBLIC_PB_URL=http://127.0.0.1:8090
```

**Cấu trúc thư mục project:**
```
hmt-backend/
├── pocketbase              ← binary
├── pb_data/
│   ├── data.db
│   └── storage/
└── pb_schema.json          ← export schema để import lại

hmt-frontend/
├── src/
│   ├── app/               ← routes
│   ├── components/        ← UI components
│   ├── lib/               ← utilities, pb client
│   └── hooks/             ← custom hooks
├── .env.local
└── next.config.js
```

### 2.3 Chạy development

```bash
# Terminal 1 — Backend
cd hmt-backend
./pocketbase serve

# Terminal 2 — Frontend  
cd hmt-frontend
npm run dev

# Truy cập:
# Website:    http://localhost:3000
# Admin UI:   http://localhost:8090/_/
```

### 2.4 Next.js src/ folder structure chi tiết

```
src/
├── app/
│   ├── layout.tsx                  # Root layout, fonts, metadata
│   ├── page.tsx                    # Trang chủ (/)
│   ├── stations/
│   │   ├── page.tsx                # Danh sách trạm ảnh (/stations)
│   │   └── [id]/page.tsx           # Chi tiết trạm (/stations/[id])
│   ├── albums/
│   │   ├── page.tsx                # Danh sách album (/albums)
│   │   └── [id]/page.tsx           # Chi tiết album + lightbox (/albums/[id])
│   ├── members/
│   │   └── page.tsx                # Trang nhân sự (/members)
│   ├── about/
│   │   └── page.tsx                # Trang giới thiệu (/about)
│   └── admin/
│       ├── layout.tsx              # Admin layout (auth guard)
│       ├── page.tsx                # Admin dashboard
│       ├── slides/page.tsx         # Quản lý hero slides
│       ├── members/page.tsx        # Quản lý nhân sự
│       ├── stations/page.tsx       # Quản lý trạm ảnh
│       ├── albums/
│       │   ├── page.tsx            # Danh sách album
│       │   └── [id]/page.tsx       # Sửa album + upload ảnh
│       └── settings/page.tsx       # Cài đặt club_info
├── components/
│   ├── ui/                         # shadcn/ui components
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── home/
│   │   ├── HeroSlider.tsx
│   │   ├── AboutSection.tsx
│   │   ├── MembersSlider.tsx
│   │   ├── StationsSection.tsx
│   │   └── AlbumsSection.tsx
│   ├── gallery/
│   │   ├── AlbumGrid.tsx
│   │   ├── PhotoGrid.tsx
│   │   └── Lightbox.tsx
│   └── admin/
│       ├── ImageUpload.tsx
│       ├── SortableList.tsx
│       └── MemberForm.tsx
├── lib/
│   ├── pocketbase.ts               # PocketBase client singleton
│   ├── types.ts                    # TypeScript types từ PocketBase schema
│   └── utils.ts
└── hooks/
    ├── usePocketBase.ts
    └── useAuth.ts
```

---

## 3. PocketBase Schema

### 3.0 Import schema nhanh (pb_schema.json)

Thay vì tạo tay từng collection, export file này và import vào Admin UI tại `/_/` → Settings → Import collections:

```json
[
  {
    "name": "club_info",
    "type": "base",
    "fields": [
      { "name": "key",   "type": "text", "required": true },
      { "name": "value", "type": "text" }
    ],
    "indexes": ["CREATE UNIQUE INDEX idx_club_info_key ON club_info (key)"]
  },
  {
    "name": "members",
    "type": "base",
    "fields": [
      { "name": "name",          "type": "text",   "required": true },
      { "name": "class_name",    "type": "text" },
      { "name": "school_year",   "type": "text" },
      { "name": "role",          "type": "text",   "required": true },
      { "name": "specialty",     "type": "text" },
      { "name": "quote",         "type": "text" },
      { "name": "photo",         "type": "file",   "maxSelect": 1, "maxSize": 5242880, "mimeTypes": ["image/png","image/jpeg","image/webp"] },
      { "name": "display_order", "type": "number", "required": true, "default": 0 },
      { "name": "is_active",     "type": "bool",   "required": true, "default": true }
    ]
  },
  {
    "name": "stations",
    "type": "base",
    "fields": [
      { "name": "name",          "type": "text",   "required": true },
      { "name": "type",          "type": "select", "required": true, "values": ["portrait","landscape","documentary","event","other"] },
      { "name": "description",   "type": "text" },
      { "name": "cover",         "type": "file",   "maxSelect": 1, "maxSize": 10485760 },
      { "name": "display_order", "type": "number", "required": true, "default": 0 },
      { "name": "is_active",     "type": "bool",   "required": true, "default": true }
    ]
  },
  {
    "name": "albums",
    "type": "base",
    "fields": [
      { "name": "title",         "type": "text",     "required": true },
      { "name": "description",   "type": "text" },
      { "name": "station",       "type": "relation", "collectionId": "@stations", "maxSelect": 1 },
      { "name": "photographer",  "type": "relation", "collectionId": "@members",  "maxSelect": 1 },
      { "name": "cover",         "type": "file",     "maxSelect": 1, "maxSize": 10485760 },
      { "name": "event_date",    "type": "text" },
      { "name": "is_published",  "type": "bool",     "required": true, "default": false }
    ]
  },
  {
    "name": "photos",
    "type": "base",
    "fields": [
      { "name": "album",         "type": "relation", "collectionId": "@albums", "maxSelect": 1, "required": true },
      { "name": "image",         "type": "file",     "maxSelect": 1, "maxSize": 20971520, "required": true },
      { "name": "caption",       "type": "text" },
      { "name": "display_order", "type": "number",   "required": true, "default": 0 }
    ]
  },
  {
    "name": "hero_slides",
    "type": "base",
    "fields": [
      { "name": "title",         "type": "text",     "required": true },
      { "name": "description",   "type": "text" },
      { "name": "tag",           "type": "text" },
      { "name": "image",         "type": "file",     "maxSelect": 1, "maxSize": 20971520, "required": true },
      { "name": "album",         "type": "relation", "collectionId": "@albums", "maxSelect": 1 },
      { "name": "display_order", "type": "number",   "required": true, "default": 0 },
      { "name": "is_active",     "type": "bool",     "required": true, "default": true }
    ]
  }
]
```

**API Rules cho từng collection (set trong Admin UI → Collection → API Rules):**

| Collection | List/View | Create | Update | Delete |
|---|---|---|---|---|
| club_info | `` (public) | `@request.auth.id != ""` | `@request.auth.id != ""` | `@request.auth.id != ""` |
| members | `is_active = true` | `@request.auth.id != ""` | `@request.auth.id != ""` | `@request.auth.id != ""` |
| stations | `is_active = true` | `@request.auth.id != ""` | `@request.auth.id != ""` | `@request.auth.id != ""` |
| albums | `is_published = true` | `@request.auth.id != ""` | `@request.auth.id != ""` | `@request.auth.id != ""` |
| photos | `album.is_published = true` | `@request.auth.id != ""` | `@request.auth.id != ""` | `@request.auth.id != ""` |
| hero_slides | `is_active = true` | `@request.auth.id != ""` | `@request.auth.id != ""` | `@request.auth.id != ""` |

**Seed data mặc định cho `club_info` (tạo thủ công trong Admin UI):**
```
key: club_name       value: "Humada Media Team"
key: school_name     value: "THPT ___"
key: founded_year    value: "2022"
key: vision_text     value: "HMT là nơi những bạn trẻ đam mê nhiếp ảnh và truyền thông có thể học hỏi, sáng tạo và lưu giữ khoảnh khắc đẹp nhất của tuổi học trò."
key: group_photo_url value: ""
key: stat_years      value: "3+"
key: stat_members    value: "24"
key: stat_photos     value: "1200"
```

### 3.1 Lưu ý quan trọng về PocketBase Auth

PocketBase dùng collection `_superusers` (built-in) cho admin dashboard. Để quản lý user của website (login `/admin`), tạo thêm collection `users` kiểu **Auth collection**:

```
Collection name: users
Type: Auth (không phải Base)
Fields thêm vào:
  - role: text, default "member" (values: "admin" | "member")
```

Tạo user đầu tiên qua Admin UI `/_/` → Collections → users → New record.

---

## 4. TypeScript Types

```typescript
// lib/types.ts

export interface ClubInfo {
  id: string;
  key: string;
  value: string;
}

export interface Member {
  id: string;
  name: string;
  class_name: string;
  school_year: string;
  role: string;
  specialty: string;
  quote: string;
  photo: string;        // filename → dùng pb.files.getUrl(record, filename)
  display_order: number;
  is_active: boolean;
}

export interface Station {
  id: string;
  name: string;
  type: 'portrait' | 'landscape' | 'documentary' | 'event' | 'other';
  description: string;
  cover: string;
  display_order: number;
  is_active: boolean;
  expand?: {
    albums?: Album[];
  };
}

export interface Album {
  id: string;
  title: string;
  description: string;
  station: string;
  photographer: string;
  cover: string;
  event_date: string;
  is_published: boolean;
  created: string;
  expand?: {
    station?: Station;
    photographer?: Member;
    'photos(album)'?: Photo[];
  };
}

export interface Photo {
  id: string;
  album: string;
  image: string;
  caption: string;
  display_order: number;
}

export interface HeroSlide {
  id: string;
  title: string;
  description: string;
  tag: string;
  image: string;
  album: string;
  display_order: number;
  is_active: boolean;
}
```

---

## 5. PocketBase Client

```typescript
// lib/pocketbase.ts
import PocketBase from 'pocketbase';

const pb = new PocketBase(process.env.NEXT_PUBLIC_PB_URL);

// Tắt auto-cancel để dùng trong Server Components
pb.autoCancellation(false);

export default pb;
```

**Environment variables (`.env.local`):**
```env
# Development — trỏ về PocketBase local
NEXT_PUBLIC_PB_URL=http://127.0.0.1:8090
```

---

## 6. Trang chủ (/)

### 6.1 Navbar

- **Logo:** Badge đen `HMT` + tên CLB + tên trường
- **Links:** Trang chủ · Trạm ảnh · Album · Nhân sự
- **Hành vi:** Sticky top, background blur khi scroll xuống
- **Mobile:** Hamburger menu, drawer từ phải

**Data fetch:** Không cần (static)

---

### 6.2 Hero Slider

**Layout:**
- Full width, height `100vh` hoặc tối thiểu `560px`
- Ảnh nền fill toàn bộ (`object-fit: cover`)
- Overlay gradient từ dưới lên: `rgba(0,0,0,0) → rgba(0,0,0,0.7)`
- Nội dung text nằm bottom-left

**Nội dung mỗi slide (bottom-left):**
```
[Tag badge]          ← VD: "Sự kiện nổi bật"
[Tiêu đề lớn]        ← 2 dòng, font-size lớn
[Mô tả nhỏ]         ← photographer, số ảnh
```

**Điều hướng:**
- Mũi tên ↑ / ↓ bên phải giữa slide → cuộn **dọc** (translateY)
- Dots dọc bên phải dưới: chấm tròn, active = pill dọc
- Hiển thị số: `01 / 03`
- Auto-play: 4 giây/slide

**Animation chuyển slide:** `translateY` transition `0.6s cubic-bezier(0.4, 0, 0.2, 1)`

**Data fetch (Server Component):**
```typescript
const slides = await pb.collection('hero_slides').getFullList({
  filter: 'is_active = true',
  sort: 'display_order',
  expand: 'album',
});
```

---

### 6.3 Section Giới thiệu

**Layout:** 2 cột ngang, padding `80px 0`

- **Cột trái (45%):** Ảnh nhóm HMT, border-radius `16px`, object-fit cover, height `~280px`
- **Cột phải (55%):** Text content

**Nội dung cột phải:**
```
[Label nhỏ uppercase]  "VỀ CHÚNG TÔI"
[Heading]              "Tầm nhìn & Sứ mệnh"
[Paragraph]            vision_text từ club_info
[Stats row]
  ├── stat_years   + "Năm hoạt động"
  ├── stat_members + "Thành viên"
  └── stat_photos  + "Ảnh lưu trữ"
```

**Data fetch (Server Component):**
```typescript
const info = await pb.collection('club_info').getFullList();
// Convert array → object: { club_name: '...', vision_text: '...' }
const clubInfo = Object.fromEntries(info.map(i => [i.key, i.value]));
```

---

### 6.4 Section Nhân sự HMT

**Layout:** Full width, background trắng, padding `60px 0`

**Header:**
```
[Label]   "ĐỘI NGŨ"
[Title]   "Nhân sự HMT"
          [hint: "← → để xem thêm"]
```

**Member Card (slider ngang, 1 người/lần):**

```
┌─────────────────────────────────────────────────────┐
│  [Ảnh xoá nền]  │  [Thông tin]                     │
│  220px wide     │  Nguyễn Văn A          (name)     │
│  260px tall     │  Chủ nhiệm CLB         (role)     │
│  nền màu pastel │  Lớp 12A1 · 2022–2025  (class)   │
│  bo góc 12px    │  ─────────────────────            │
│                 │  "Quote cá nhân..."    (italic)   │
│                 │  [Badge chuyên môn]               │
└─────────────────────────────────────────────────────┘
```

- Ảnh: `position: absolute; bottom: 0` trên nền màu pastel. Màu nền xoay vòng: xanh lá / xanh dương / cam / tím
- Đường kẻ dọc ngăn cách ảnh và thông tin: `border-left: 0.5px solid`
- Controls: dots ngang + nút ← → + counter "1 / 4"
- Swipe gesture trên mobile

**Data fetch (Server Component):**
```typescript
const members = await pb.collection('members').getFullList({
  filter: 'is_active = true',
  sort: 'display_order',
});
```

---

### 6.5 Section Trạm ảnh HMT

**Layout:** 3 cột grid, gap `12px`

**Station Card:**
```
┌─────────────────────┐
│  [Cover ảnh]        │ ← height 120px, object-fit cover
│  [Badge type]       │ ← top-left, "Chân dung"
├─────────────────────┤
│  Tên trạm           │ ← 13px medium
│  128 ảnh · 2 ngày   │ ← 11px secondary
└─────────────────────┘
```

- Hover: `border-color` chuyển đậm hơn, `transform: translateY(-2px)`
- Click → navigate đến `/stations/[id]`

**Data fetch (Server Component):**
```typescript
const stations = await pb.collection('stations').getFullList({
  filter: 'is_active = true',
  sort: 'display_order',
});
```

---

### 6.6 Section Album mới nhất

**Layout:** Danh sách dọc, mỗi row 1 album

**Album Row:**
```
[Thumbnail 70×48px]  [Tên album · Người chụp]  [Số ảnh]
```

- Hiển thị 4 album gần nhất (is_published = true, sort: -event_date)
- Link "Xem tất cả ↗" → `/albums`
- Hover row: border đậm hơn

**Data fetch (Server Component):**
```typescript
const albums = await pb.collection('albums').getList(1, 4, {
  filter: 'is_published = true',
  sort: '-event_date',
  expand: 'photographer',
});
```

---

### 6.7 Footer

```
© 2024 Humada Media Team          THPT ___
```

Background `#111`, text `rgba(255,255,255,0.4)`

---

## 7. Trang Trạm ảnh (/stations)

- Grid 3 cột, tất cả stations active
- Mỗi card lớn hơn trang chủ: cover cao `200px`, có description
- Click → `/stations/[id]`

### 7.1 Trang chi tiết trạm (/stations/[id])

- Header: tên trạm, description, số album, số ảnh tổng
- Grid album của trạm đó: 3 cột
- Mỗi album card: cover + title + event_date + photo_count

---

## 8. Trang Album (/albums)

- Filter bar: theo trạm (tabs hoặc pills)
- Grid 3 cột
- Mỗi card: cover, title, tên người chụp, ngày, số ảnh
- Lazy load / pagination: 12 album/trang

### 8.1 Trang chi tiết album (/albums/[id])

**Header:**
```
[Tên album]
[Trạm · Người chụp · Ngày · Số ảnh]
```

**Photo Grid:**
- Masonry layout (CSS columns: 3, gap: 8px)
- Ảnh load lazy, placeholder blur
- Click ảnh → mở Lightbox

**Lightbox:**
- Full screen overlay
- Hiển thị ảnh + caption
- Nút ← → để chuyển
- Phím keyboard: ← → Esc
- Swipe trên mobile

**Data fetch:**
```typescript
// Server Component
const album = await pb.collection('albums').getOne(id, {
  expand: 'photographer,station',
});
const photos = await pb.collection('photos').getFullList({
  filter: `album = "${id}"`,
  sort: 'display_order',
});
```

---

## 9. Trang Nhân sự (/members)

- Grid 4 cột (desktop), 2 cột (mobile)
- Mỗi card: ảnh xoá nền trên nền pastel + tên + role + lớp
- Hover: hiện quote (tooltip hoặc overlay nhẹ)

---

## 10. Admin Panel (/admin/*)

### 10.1 Auth Guard

- Middleware kiểm tra `pb.authStore.isValid`
- Nếu chưa đăng nhập → redirect `/admin/login`
- Login form: email + password → `pb.collection('users').authWithPassword()`
- Chỉ user có role `admin` mới vào được

```typescript
// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('pb_auth')?.value;
  if (!token && request.nextUrl.pathname.startsWith('/admin')) {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }
}
```

### 10.2 Admin Layout

- Sidebar trái: logo + nav links
- Main content area bên phải
- Top bar: tên user + nút logout

### 10.3 Admin — Hero Slides (`/admin/slides`)

**Danh sách:**
- Bảng: thứ tự | ảnh thumbnail | tiêu đề | tag | trạng thái | actions
- Kéo thả để đổi thứ tự (dùng `@dnd-kit/sortable`)
- Toggle is_active inline

**Form thêm/sửa slide:**
```
[Upload ảnh nền]      ← preview ngay
[Tag]                 ← text input
[Tiêu đề]             ← text input
[Mô tả]               ← text input
[Liên kết album]      ← select dropdown
[Lưu]
```

### 10.4 Admin — Nhân sự (`/admin/members`)

**Danh sách:**
- Kéo thả để đổi thứ tự
- Toggle is_active
- Nút Thêm / Sửa / Xoá

**Form thêm/sửa thành viên:**
```
[Upload ảnh xoá nền]  ← PNG, preview với nền màu pastel
[Họ tên]
[Chức vụ]
[Lớp]
[Khoá học]
[Chuyên môn]
[Quote]               ← textarea
[Lưu]
```

### 10.5 Admin — Trạm ảnh (`/admin/stations`)

**Danh sách:** kéo thả thứ tự, toggle active

**Form:**
```
[Tên trạm]
[Loại]               ← select: Chân dung / Phong cảnh / Phóng sự / Sự kiện / Khác
[Mô tả]
[Upload ảnh cover]
[Lưu]
```

### 10.6 Admin — Album (`/admin/albums`)

**Danh sách:**
- Filter theo trạm
- Badge trạng thái: Nháp / Đã đăng
- Nút Thêm / Sửa / Xoá / Publish

**Form sửa album (`/admin/albums/[id]`):**

Tab 1 — Thông tin:
```
[Tên album]
[Trạm]               ← select
[Người chụp]         ← select (từ members)
[Ngày sự kiện]
[Mô tả]
[Upload ảnh cover]
[Trạng thái]         ← toggle Nháp / Đã đăng
```

Tab 2 — Upload ảnh:
```
[Khu vực kéo thả / click để upload nhiều ảnh]
[Grid ảnh đã upload với preview]
[Kéo thả để sắp xếp thứ tự]
[Thêm caption cho từng ảnh]
[Nút xoá từng ảnh]
```

**Upload flow:**
```typescript
// Upload nhiều ảnh
const formData = new FormData();
files.forEach(file => formData.append('image', file));
formData.append('album', albumId);
formData.append('display_order', String(order));
await pb.collection('photos').create(formData);
```

### 10.7 Admin — Cài đặt (`/admin/settings`)

Form đơn giản, các field từ `club_info`:
```
[Tên CLB]
[Tên trường]
[Năm thành lập]
[Nội dung tầm nhìn]  ← textarea
[Upload ảnh nhóm]
[Số liệu: Năm hoạt động / Thành viên / Ảnh]
[Lưu tất cả]
```

---

## 11. Thư viện & Dependencies

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.0.0",
    "react-dom": "^18.0.0",
    "pocketbase": "^0.21.0",
    "@dnd-kit/core": "latest",
    "@dnd-kit/sortable": "latest",
    "react-masonry-css": "latest",
    "yet-another-react-lightbox": "latest",
    "clsx": "latest",
    "tailwind-merge": "latest"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "tailwindcss": "^3.0.0",
    "@types/react": "latest",
    "@types/node": "latest"
  }
}
```

**shadcn/ui components cần dùng:**
- Button, Input, Textarea, Select, Switch, Badge, Tabs, Dialog, Form, Table, Skeleton, Toast

---

## 12. Styling — Design Tokens

```css
/* globals.css */
:root {
  --font-display: 'Be Vietnam Pro', sans-serif;
  --font-body: 'Be Vietnam Pro', sans-serif;

  --color-bg: #f8f8f6;
  --color-surface: #ffffff;
  --color-border: rgba(0,0,0,0.08);
  --color-border-hover: rgba(0,0,0,0.18);
  --color-text-primary: #111111;
  --color-text-secondary: #666660;
  --color-text-hint: #999992;
  --color-accent: #111111;

  /* Pastel backgrounds cho member cards */
  --member-bg-1: #E8F4E0;
  --member-bg-2: #DDE8F4;
  --member-bg-3: #F4EAD8;
  --member-bg-4: #EBE0F4;

  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
}
```

**Font:** Import `Be Vietnam Pro` từ Google Fonts (weights: 400, 500)

**Tailwind config:**
```js
// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Be Vietnam Pro', 'sans-serif'],
      },
      colors: {
        bg: '#f8f8f6',
      },
    },
  },
};
```

---

## 13. Image Handling

**Lấy URL ảnh từ PocketBase:**
```typescript
// lib/utils.ts
import pb from './pocketbase';

export function getImageUrl(
  collectionId: string,
  recordId: string,
  filename: string,
  options?: { thumb?: string }
): string {
  return pb.files.getUrl(
    { collectionId, id: recordId },
    filename,
    options
  );
}

// Ví dụ dùng:
// getImageUrl(member.collectionId, member.id, member.photo, { thumb: '400x400' })
```

**Next.js Image config:**
```js
// next.config.js
module.exports = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: '127.0.0.1',
        port: '8090',
        pathname: '/api/files/**',
      },
    ],
  },
};
```

**Luôn dùng `<Image>` của Next.js thay `<img>` để có lazy load + optimization.**

---

## 14. Performance & SEO

- Tất cả trang public dùng **Server Components** (fetch trực tiếp trong component, không qua API route)
- Chỉ các component cần interactivity mới dùng `'use client'`: HeroSlider, MembersSlider, Lightbox, admin forms
- `generateMetadata()` cho mỗi trang động (album, station)
- `loading.tsx` skeleton cho mỗi route
- `error.tsx` error boundary cho mỗi route
- Ảnh dùng `priority` prop cho hero slider và above-the-fold content

---

## 15. Responsive Breakpoints

| Breakpoint | Width | Thay đổi chính |
|---|---|---|
| mobile | < 640px | Nav → hamburger, grid 1 cột, member slider full width |
| tablet | 640–1024px | Grid 2 cột, slider có controls |
| desktop | > 1024px | Grid 3–4 cột, layout 2 cột cho intro |

---

## 16. Thứ tự implement (đề xuất)

1. Setup Next.js + Tailwind + shadcn/ui + PocketBase client
2. PocketBase: tạo collections, seed data mẫu
3. Layout: Navbar + Footer
4. Trang chủ: HeroSlider → AboutSection → MembersSlider → StationsSection → AlbumsSection
5. Trang Albums + Lightbox
6. Trang Stations
7. Trang Members
8. Admin: Auth + layout
9. Admin: Settings
10. Admin: Members CRUD
11. Admin: Stations CRUD
12. Admin: Albums CRUD + upload ảnh
13. Admin: Hero Slides CRUD
14. Polish: animations, responsive, loading states, error states

---

## 17. Chạy Development

```bash
# Terminal 1 — PocketBase backend
cd hmt-backend
./pocketbase serve
# → API:      http://127.0.0.1:8090/api/
# → Admin UI: http://127.0.0.1:8090/_/

# Terminal 2 — Next.js frontend
cd hmt-frontend
npm run dev
# → http://localhost:3000
```

**Checklist trước khi bắt đầu code:**
- [ ] PocketBase đang chạy tại `:8090`
- [ ] Đã tạo superuser trong Admin UI
- [ ] Đã import hoặc tạo đủ 6 collections (mục 3.0)
- [ ] Đã set API Rules cho từng collection (mục 3.0)
- [ ] Đã tạo Auth collection `users` và thêm 1 admin user (mục 3.1)
- [ ] Đã seed `club_info` với dữ liệu mặc định (mục 3.0)
- [ ] File `.env.local` có `NEXT_PUBLIC_PB_URL=http://127.0.0.1:8090`
- [ ] `next.config.js` đã cấu hình `remotePatterns` cho `127.0.0.1:8090`

---

*Spec version 1.1 — Development scope — Humada Media Team Website*
