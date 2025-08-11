# VS Code Configuration for Relay Project

## 🚀 Quick Start

### Launch Configurations (F5)
- **🚀 Start Development Server**: Chạy `npm start`
- **🔧 Generate Relay Types**: Chạy `npm run relay`
- **👀 Relay Watch Mode**: Chạy `npm run relay:watch`
- **🏗️ Build Production**: Chạy `npm run build`
- **🧪 Run Tests**: Chạy `npm test`

### Tasks (Ctrl+Shift+P > Tasks: Run Task)
- **🚀 Start Development Server**: Khởi động dev server
- **🔧 Generate Relay Types**: Generate TypeScript types từ GraphQL schema
- **👀 Relay Watch Mode**: Watch mode cho Relay compiler
- **🏗️ Build Production**: Build production bundle
- **🧪 Run Tests**: Chạy test suite
- **🔍 Relay + Dev Server**: Generate types rồi start dev server

## 📋 Cách sử dụng

### 1. Sử dụng Launch Configurations
1. Mở VS Code
2. Nhấn `F5` hoặc vào `Run and Debug` panel
3. Chọn configuration muốn chạy từ dropdown
4. Nhấn nút play hoặc `F5`

### 2. Sử dụng Tasks
1. Mở Command Palette (`Ctrl+Shift+P`)
2. Gõ `Tasks: Run Task`
3. Chọn task muốn chạy

### 3. Keyboard Shortcuts
- `F5`: Chạy launch configuration đang chọn
- `Ctrl+Shift+P`: Mở Command Palette
- `Ctrl+Shift+P` > `Tasks: Run Task`: Chạy task

## ⚙️ Settings

### Auto-formatting
- Format on save được bật
- Prettier được cấu hình làm default formatter
- ESLint auto-fix được bật

### TypeScript
- Auto-imports được bật
- Relative imports được ưu tiên
- Import organization được bật

### GraphQL
- `.graphql` và `.graphqls` files được associate với GraphQL syntax
- GraphQL extensions được recommend

## 🔧 Extensions

Các extension sau được recommend:
- **TypeScript**: TypeScript support
- **Prettier**: Code formatting
- **ESLint**: Code linting
- **GraphQL**: GraphQL syntax highlighting
- **Tailwind CSS**: Tailwind CSS support
- **Path Intellisense**: Auto-complete cho file paths
- **Auto Rename Tag**: Auto rename HTML/JSX tags

## 🎯 Workflow

### Development Workflow
1. Chạy **🔧 Generate Relay Types** để generate types
2. Chạy **🚀 Start Development Server** để start dev server
3. Code và save - auto-formatting sẽ chạy
4. Nếu thay đổi GraphQL schema, chạy lại **🔧 Generate Relay Types**

### Production Workflow
1. Chạy **🔧 Generate Relay Types**
2. Chạy **🏗️ Build Production**
3. Deploy build folder

## 🐛 Troubleshooting

### Lỗi thường gặp
1. **"Task not found"**: Đảm bảo đang ở trong workspace root
2. **"Command not found"**: Chạy `npm install` trước
3. **"Permission denied"**: Chạy VS Code với quyền admin

### Reset Configuration
1. Xóa thư mục `.vscode`
2. Restart VS Code
3. Recreate configuration files
