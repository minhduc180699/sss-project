# Kiến trúc dự án SSS Web

## Tổng quan

Dự án đã được tổ chức lại theo mô hình **Feature-Based Architecture** hiện đại, giúp code dễ bảo trì, mở rộng và phát triển.

## Cấu trúc thư mục

```
src/
├── features/                 # Các tính năng chính
│   ├── auth/                # Tính năng xác thực
│   │   ├── components/      # Components của auth
│   │   ├── hooks/          # Custom hooks
│   │   ├── services/       # API services
│   │   ├── types/          # TypeScript types
│   │   └── index.ts        # Export tất cả
│   └── post/               # Tính năng bài viết
│       ├── components/     # Components của post
│       ├── hooks/          # Custom hooks
│       ├── services/       # API services
│       ├── types/          # TypeScript types
│       └── index.ts        # Export tất cả
├── shared/                 # Shared resources
│   ├── components/         # Shared UI components
│   │   ├── ui/            # Base UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Avatar.tsx
│   │   │   └── index.ts
│   │   ├── Navbar.tsx     # Navigation component
│   │   └── index.ts
│   ├── layouts/           # Layout components
│   │   ├── MainLayout.tsx
│   │   └── MainLayout.css
│   ├── hooks/             # Shared custom hooks
│   │   └── useLocalStorage.ts
│   ├── services/          # Shared services
│   │   └── api.ts
│   ├── utils/             # Utility functions
│   │   └── constants.ts
│   └── index.ts           # Export tất cả shared
├── pages/                 # Page components
│   ├── Dashboard.tsx
│   ├── Feed.tsx
│   ├── Profile.tsx
│   ├── EditProfile.tsx
│   ├── AdminUserManagement.tsx
│   └── *.css
├── contexts/              # React contexts
│   └── AuthContext.tsx
├── components/            # Legacy components (cần migrate)
├── services/              # Legacy services (cần migrate)
├── types/                 # Legacy types (cần migrate)
└── App.tsx               # Root component
```

## Nguyên tắc thiết kế

### 1. Feature-Based Organization
- Mỗi tính năng có thư mục riêng
- Bao gồm tất cả resources liên quan (components, hooks, services, types)
- Export thông qua index.ts

### 2. Shared Resources
- UI components có thể tái sử dụng
- Layouts, hooks, services dùng chung
- Constants và utilities

### 3. Separation of Concerns
- Components chỉ chứa logic UI
- Business logic trong hooks và services
- Types được định nghĩa rõ ràng

### 4. Consistent Naming
- PascalCase cho components
- camelCase cho functions và variables
- kebab-case cho CSS classes

## Cách sử dụng

### Import components
```typescript
// Import từ feature
import { Login } from './features/auth';
import { PostCard, usePosts } from './features/post';

// Import từ shared
import { Button, Input, Card } from './shared';
import { MainLayout } from './shared';
```

### Tạo feature mới
1. Tạo thư mục trong `features/`
2. Tạo cấu trúc: `components/`, `hooks/`, `services/`, `types/`
3. Tạo `index.ts` để export
4. Import trong `App.tsx` hoặc components khác

### Tạo shared component
1. Tạo trong `shared/components/ui/` hoặc `shared/components/`
2. Thêm CSS file tương ứng
3. Export trong `shared/components/index.ts`
4. Export trong `shared/index.ts`

## Migration Guide

### Từ cấu trúc cũ sang mới

1. **Components cũ** → **Features**
   ```
   components/Login.tsx → features/auth/components/Login.tsx
   components/PostCard.tsx → features/post/components/PostCard.tsx
   ```

2. **Services cũ** → **Feature services**
   ```
   services/postService.ts → features/post/services/postService.ts
   services/authService.ts → features/auth/services/authService.ts
   ```

3. **Types cũ** → **Feature types**
   ```
   types/post.ts → features/post/types/post.types.ts
   types/user.ts → features/auth/types/auth.types.ts
   ```

4. **Shared components** → **Shared UI**
   ```
   components/Button.tsx → shared/components/ui/Button.tsx
   components/Input.tsx → shared/components/ui/Input.tsx
   ```

## Best Practices

### 1. Component Structure
```typescript
// ✅ Good
export const MyComponent: React.FC<MyComponentProps> = ({ prop1, prop2 }) => {
  // Component logic
  return <div>...</div>;
};

// ❌ Avoid
const MyComponent = (props) => {
  return <div>...</div>;
};
```

### 2. Custom Hooks
```typescript
// ✅ Good
export const useMyFeature = () => {
  const [state, setState] = useState();
  
  useEffect(() => {
    // Side effects
  }, []);
  
  return { state, setState };
};
```

### 3. Service Layer
```typescript
// ✅ Good
export const myService = {
  async getData(): Promise<DataType> {
    const response = await api.get('/endpoint');
    return response.data;
  }
};
```

### 4. Type Definitions
```typescript
// ✅ Good
export interface MyType {
  id: string;
  name: string;
  optional?: string;
}

export type MyUnionType = 'option1' | 'option2';
```

## Lợi ích của cấu trúc mới

1. **Scalability**: Dễ dàng thêm tính năng mới
2. **Maintainability**: Code có tổ chức, dễ tìm và sửa
3. **Reusability**: Components có thể tái sử dụng
4. **Team Collaboration**: Mỗi developer có thể làm việc trên feature riêng
5. **Testing**: Dễ dàng test từng feature độc lập
6. **Performance**: Code splitting theo feature

## Next Steps

1. Migrate các components còn lại từ `components/` sang features
2. Migrate services từ `services/` sang feature services
3. Migrate types từ `types/` sang feature types
4. Thêm unit tests cho từng feature
5. Implement lazy loading cho features
6. Thêm error boundaries cho từng feature
