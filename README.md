# KCMC - HMT Website

This repository contains the source code for the KCMC - HMT Website, a project built with Next.js for the frontend and PocketBase for the backend.

**Copyright © 2024 Tạ Thành Lộc.**

---

## 🇻🇳 Hướng dẫn Cài đặt & Sử dụng (Tiếng Việt)

### Yêu cầu
- [Node.js](https://nodejs.org/) (phiên bản 18.x trở lên)
- [pnpm](https://pnpm.io/installation) (khuyến khích) hoặc `npm`/`yarn`.

### 1. Cài đặt Backend (PocketBase)

Backend của dự án được đặt trong thư mục `hmt-backend`.

1.  **Mở Terminal 1:** Di chuyển vào thư mục `hmt-backend`:
    ```bash
    cd hmt-backend
    ```
2.  **Chạy server PocketBase:**
    ```bash
    ./pocketbase serve
    ```
    Server backend sẽ khởi chạy tại địa chỉ `http://127.0.0.1:8090`. Giao diện Admin của PocketBase cũng có thể được truy cập tại `http://127.0.0.1:8090/_/`.

    Lần đầu chạy, PocketBase sẽ tự động áp dụng các *migrations* (cấu trúc database) cần thiết.

### 2. Cài đặt Frontend (Next.js)

Frontend được đặt trong thư mục `hmt-frontend`.

1.  **Mở Terminal 2:** Di chuyển vào thư mục `hmt-frontend`:
    ```bash
    cd hmt-frontend
    ```
2.  **Cài đặt các gói phụ thuộc:**
    ```bash
    pnpm install
    # Hoặc: npm install
    # Hoặc: yarn install
    ```
3.  **Chạy development server:**
    ```bash
    pnpm dev
    ```
    Trang web sẽ được khởi chạy tại địa chỉ `http://localhost:3000`.

Bây giờ bạn đã có thể truy cập trang web. Mọi thay đổi trong code sẽ được tự động cập nhật trên trình duyệt.

---

## 🇬🇧 Installation & Usage Guide (English)

### Prerequisites
- [Node.js](https://nodejs.org/) (version 18.x or later)
- [pnpm](https://pnpm.io/installation) (recommended) or `npm`/`yarn`.

### 1. Backend Setup (PocketBase)

The project's backend is located in the `hmt-backend` directory.

1.  **Open Terminal 1:** Navigate to the `hmt-backend` directory:
    ```bash
    cd hmt-backend
    ```
2.  **Run the PocketBase server:**
    ```bash
    ./pocketbase serve
    ```
    The backend server will start at `http://127.0.0.1:8090`. The PocketBase Admin UI can also be accessed at `http://127.0.0.1:8090/_/`.

    On the first run, PocketBase will automatically apply the necessary database migrations.

### 2. Frontend Setup (Next.js)

The frontend is located in the `hmt-frontend` directory.

1.  **Open Terminal 2:** Navigate to the `hmt-frontend` directory:
    ```bash
    cd hmt-frontend
    ```
2.  **Install dependencies:**
    ```bash
    pnpm install
    # Or: npm install
    # Or: yarn install
    ```
3.  **Run the development server:**
    ```bash
    pnpm dev
    ```
    The website will be available at `http://localhost:3000`.

You can now access the website. Any changes in the source code will be automatically reflected in the browser.
