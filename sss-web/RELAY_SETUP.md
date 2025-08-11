# Relay Setup Guide

## Tổng quan

Dự án đã được cấu hình để sử dụng Relay cho GraphQL. Relay cung cấp:

- **Type Safety**: Tự động generate TypeScript types từ GraphQL schema
- **Optimistic Updates**: Cập nhật UI ngay lập tức trước khi server phản hồi
- **Caching**: Cache thông minh với normalization
- **Pagination**: Hỗ trợ pagination với cursor-based pagination
- **Real-time Updates**: Hỗ trợ subscriptions

## Cấu trúc thư mục

```
src/features/post/
├── graphql/
│   ├── PostFragment.ts      # GraphQL fragments
│   ├── PostQueries.ts       # GraphQL queries
│   ├── PostMutations.ts     # GraphQL mutations
│   └── index.ts            # Export tất cả
├── hooks/
│   ├── useRelayPosts.ts    # Relay hooks
│   └── usePosts.ts         # Legacy hook (đã cập nhật)
└── services/
    └── postService.ts      # Legacy service (đã cập nhật)
```

## Cách sử dụng

### 1. Sử dụng Relay Hooks

```typescript
import { useGetPosts, useCreatePost } from '../hooks/useRelayPosts';

const MyComponent = () => {
  const { posts, hasNextPage, error, isLoading, refetch } = useGetPosts({
    page: 0,
    size: 20
  });
  
  const { createPost, isInFlight } = useCreatePost();
  
  const handleCreate = async (data) => {
    try {
      await createPost(data);
      refetch(); // Refresh data
    } catch (error) {
      console.error('Error:', error);
    }
  };
  
  // ...
};
```

### 2. Sử dụng Fragments

```typescript
import { useFragment } from 'react-relay';
import { PostFragment } from '../graphql/PostFragment';

const PostCard = ({ postRef }) => {
  const post = useFragment(PostFragment, postRef);
  
  return (
    <div>
      <h3>{post.content}</h3>
      <p>By: {post.author.name}</p>
    </div>
  );
};
```

### 3. Sử dụng Mutations với Optimistic Updates

```typescript
import { useLikePost } from '../hooks/useRelayPosts';

const LikeButton = ({ postId }) => {
  const { likePost, isInFlight } = useLikePost();
  
  const handleLike = async () => {
    try {
      await likePost(postId);
      // UI sẽ được cập nhật ngay lập tức
    } catch (error) {
      // Rollback nếu có lỗi
    }
  };
  
  return (
    <button onClick={handleLike} disabled={isInFlight}>
      Like
    </button>
  );
};
```

## Commands

### Generate Relay Types

```bash
# Generate types từ GraphQL schema
npm run relay

# Watch mode để tự động generate khi có thay đổi
npm run relay:watch
```

### Build

```bash
# Build với Relay
npm run build
```

## Migration từ Apollo Client

### Trước (Apollo Client)

```typescript
import { useQuery, useMutation } from '@apollo/client';

const { data, loading, error } = useQuery(GET_POSTS);
const [createPost] = useMutation(CREATE_POST);
```

### Sau (Relay)

```typescript
import { useGetPosts, useCreatePost } from '../hooks/useRelayPosts';

const { posts, isLoading, error, refetch } = useGetPosts();
const { createPost, isInFlight } = useCreatePost();
```

## Lợi ích của Relay

1. **Performance**: Cache thông minh và normalization
2. **Type Safety**: Tự động generate TypeScript types
3. **Developer Experience**: Better tooling và debugging
4. **Optimistic Updates**: UI responsive hơn
5. **Data Consistency**: Đảm bảo tính nhất quán của data

## Troubleshooting

### Lỗi thường gặp

1. **"Fragment not found"**: Chạy `npm run relay` để generate types
2. **"Network error"**: Kiểm tra Relay environment configuration
3. **"Type error"**: Đảm bảo GraphQL schema đã được cập nhật

### Debug

```typescript
// Enable Relay debug mode
import { __DEV__ } from 'relay-runtime';

if (__DEV__) {
  console.log('Relay debug mode enabled');
}
```

## Next Steps

1. Cập nhật các components khác để sử dụng Relay hooks
2. Thêm optimistic updates cho mutations
3. Implement real-time updates với subscriptions
4. Thêm error boundaries cho Relay errors
