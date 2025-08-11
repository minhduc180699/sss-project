# Post Service Demo

## Tổng quan

Post Service là một microservice quản lý bài đăng với GraphQL API, được xây dựng bằng Spring Boot, MongoDB và Netflix DGS Framework.

## Cách chạy

### 1. Yêu cầu hệ thống
- Java 21
- MongoDB (chạy trên localhost:27017)
- Keycloak Server (chạy trên localhost:8080)

### 2. Cấu hình MongoDB
```bash
# Tạo database cho post service
mongosh
use sss_post_db
db.createUser({
  user: "admin",
  pwd: "password123",
  roles: ["readWrite"]
})
```

### 3. Chạy ứng dụng
```bash
cd post
./gradlew bootRun
```

Ứng dụng sẽ chạy trên port 8083.

## GraphQL Playground

Truy cập GraphQL Playground tại: http://localhost:8083/graphiql

## Demo Queries

### 1. Lấy tất cả bài đăng
```graphql
query {
  posts(limit: 10, offset: 0) {
    posts {
      id
      title
      content
      authorName
      postType
      status
      likeCount
      commentCount
      createdAt
    }
    totalCount
    hasNextPage
  }
}
```

### 2. Lấy bài đăng theo ID
```graphql
query {
  post(id: "POST_ID_HERE") {
    id
    title
    content
    authorName
    authorAvatar
    postType
    status
    likeCount
    commentCount
    shareCount
    viewCount
    tags
    createdAt
    updatedAt
  }
}
```

### 3. Lấy bài đăng đã xuất bản
```graphql
query {
  publishedPosts(limit: 10, offset: 0) {
    posts {
      id
      title
      content
      authorName
      postType
      likeCount
      createdAt
    }
    totalCount
  }
}
```

### 4. Tìm kiếm bài đăng
```graphql
query {
  searchPosts(keyword: "chào mừng", limit: 10) {
    posts {
      id
      title
      content
      authorName
    }
    totalCount
  }
}
```

### 5. Lấy bài đăng theo tags
```graphql
query {
  postsByTags(tags: ["chào mừng", "giới thiệu"], limit: 10) {
    posts {
      id
      title
      content
      tags
    }
    totalCount
  }
}
```

### 6. Đếm số bài đăng
```graphql
query {
  postCount(authorId: "user-1")
}
```

## Demo Mutations

### 1. Tạo bài đăng mới
```graphql
mutation {
  createPost(input: {
    authorId: "user-1"
    authorName: "Nguyễn Văn A"
    authorAvatar: "https://example.com/avatar.jpg"
    title: "Bài đăng test mới"
    content: "Đây là nội dung bài đăng test"
    postType: TEXT
    isPublic: true
    tags: ["test", "demo"]
  }) {
    id
    title
    content
    status
    createdAt
  }
}
```

### 2. Tạo bài đăng thăm dò
```graphql
mutation {
  createPost(input: {
    authorId: "user-2"
    authorName: "Trần Thị B"
    title: "Thăm dò: Bạn thích mùa nào nhất?"
    content: "Hãy cho biết bạn thích mùa nào nhất trong năm"
    postType: POLL
    pollOptions: [
      { text: "Mùa xuân" },
      { text: "Mùa hạ" },
      { text: "Mùa thu" },
      { text: "Mùa đông" }
    ]
    pollEndTime: "2025-12-31T23:59:59"
    isPublic: true
    tags: ["thăm dò", "mùa"]
  }) {
    id
    title
    postType
    pollOptions {
      id
      text
      voteCount
    }
  }
}
```

### 3. Tạo bài đăng sự kiện
```graphql
mutation {
  createPost(input: {
    authorId: "user-3"
    authorName: "Lê Văn C"
    title: "Sự kiện: Workshop Spring Boot"
    content: "Tham gia workshop Spring Boot vào cuối tuần"
    postType: EVENT
    eventStartTime: "2025-08-15T14:00:00"
    eventEndTime: "2025-08-15T17:00:00"
    eventLocation: "Café ABC, 123 Đường XYZ, TP.HCM"
    isPublic: true
    tags: ["workshop", "spring boot", "sự kiện"]
  }) {
    id
    title
    postType
    eventStartTime
    eventEndTime
    eventLocation
  }
}
```

### 4. Cập nhật bài đăng
```graphql
mutation {
  updatePost(id: "POST_ID_HERE", input: {
    title: "Tiêu đề đã cập nhật"
    content: "Nội dung đã được cập nhật"
    tags: ["đã cập nhật", "demo"]
  }) {
    id
    title
    content
    tags
    updatedAt
  }
}
```

### 5. Xuất bản bài đăng
```graphql
mutation {
  publishPost(id: "POST_ID_HERE") {
    id
    title
    status
    publishedAt
  }
}
```

### 6. Like/Unlike bài đăng
```graphql
# Like bài đăng
mutation {
  likePost(id: "POST_ID_HERE") {
    id
    likeCount
  }
}

# Unlike bài đăng
mutation {
  unlikePost(id: "POST_ID_HERE") {
    id
    likeCount
  }
}
```

### 7. Tăng lượt xem
```graphql
mutation {
  incrementViewCount(id: "POST_ID_HERE") {
    id
    viewCount
  }
}
```

### 8. Lưu trữ bài đăng
```graphql
mutation {
  archivePost(id: "POST_ID_HERE") {
    id
    title
    status
  }
}
```

### 9. Xóa bài đăng
```graphql
mutation {
  deletePost(id: "POST_ID_HERE") {
    id
    title
    status
  }
}
```

## Các loại bài đăng

### 1. TEXT
Bài đăng văn bản đơn giản.

### 2. IMAGE
Bài đăng có hình ảnh, hỗ trợ nhiều ảnh.

### 3. VIDEO
Bài đăng có video.

### 4. POLL
Bài đăng thăm dò ý kiến với các lựa chọn.

### 5. STORY
Bài đăng dạng câu chuyện.

### 6. ANNOUNCEMENT
Bài đăng thông báo.

### 7. EVENT
Bài đăng sự kiện với thời gian và địa điểm.

## Trạng thái bài đăng

- **DRAFT**: Bản nháp
- **PUBLISHED**: Đã xuất bản
- **ARCHIVED**: Đã lưu trữ
- **DELETED**: Đã xóa
- **PENDING**: Chờ duyệt
- **REJECTED**: Bị từ chối

## Tích hợp với Frontend

### Apollo Client (React)
```javascript
import { ApolloClient, InMemoryCache, gql } from '@apollo/client';

const client = new ApolloClient({
  uri: 'http://localhost:8083/graphql',
  cache: new InMemoryCache(),
});

// Query để lấy bài đăng
const GET_POSTS = gql`
  query GetPosts($limit: Int, $offset: Int) {
    posts(limit: $limit, offset: $offset) {
      posts {
        id
        title
        content
        authorName
        likeCount
        createdAt
      }
      totalCount
    }
  }
`;

// Mutation để tạo bài đăng
const CREATE_POST = gql`
  mutation CreatePost($input: CreatePostInput!) {
    createPost(input: $input) {
      id
      title
      status
      createdAt
    }
  }
`;

// Sử dụng trong component
const { loading, error, data } = useQuery(GET_POSTS, {
  variables: { limit: 10, offset: 0 }
});

const [createPost] = useMutation(CREATE_POST);

const handleCreatePost = async (postData) => {
  try {
    const result = await createPost({
      variables: { input: postData }
    });
    console.log('Post created:', result.data.createPost);
  } catch (error) {
    console.error('Error creating post:', error);
  }
};
```

### Vue Apollo
```javascript
import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client/core';
import { DefaultApolloClient } from '@vue/apollo-composable';

const httpLink = createHttpLink({
  uri: 'http://localhost:8083/graphql',
});

const apolloClient = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});

// Trong main.js
app.provide(DefaultApolloClient, apolloClient);

// Trong component
import { useQuery, useMutation } from '@vue/apollo-composable';
import gql from 'graphql-tag';

const GET_POSTS = gql`
  query GetPosts {
    posts(limit: 10) {
      posts {
        id
        title
        content
      }
    }
  }
`;

const CREATE_POST = gql`
  mutation CreatePost($input: CreatePostInput!) {
    createPost(input: $input) {
      id
      title
    }
  }
`;

export default {
  setup() {
    const { result, loading, error } = useQuery(GET_POSTS);
    const { mutate: createPost } = useMutation(CREATE_POST);

    const handleCreatePost = async (postData) => {
      try {
        const result = await createPost({ input: postData });
        console.log('Post created:', result.data.createPost);
      } catch (error) {
        console.error('Error creating post:', error);
      }
    };

    return {
      posts: computed(() => result.value?.posts?.posts || []),
      loading,
      error,
      handleCreatePost
    };
  }
};
```

## Monitoring và Debug

### Logs
Service sẽ log tất cả các GraphQL queries và mutations:
```
2025-08-10 12:00:00 - GraphQL Query: Fetching posts with filters - authorId: null, status: null, postType: null, tags: null, keyword: null
2025-08-10 12:00:01 - GraphQL Mutation: Creating post - title: Bài đăng test, authorId: user-1
```

### Health Check
```bash
curl http://localhost:8083/actuator/health
```

### Metrics
```bash
curl http://localhost:8083/actuator/metrics
```

## Troubleshooting

### Lỗi kết nối MongoDB
- Kiểm tra MongoDB service đang chạy
- Kiểm tra connection string trong application.yml
- Kiểm tra credentials và permissions

### Lỗi GraphQL
- Kiểm tra schema syntax
- Xem logs để debug
- Kiểm tra data fetcher implementation

### Lỗi Keycloak
- Kiểm tra Keycloak server đang chạy
- Kiểm tra realm và client configuration
- Kiểm tra JWT token format

## Kết luận

Post Service cung cấp một GraphQL API hoàn chỉnh để quản lý bài đăng với nhiều tính năng:

- ✅ CRUD operations cho bài đăng
- ✅ Nhiều loại bài đăng (Text, Image, Video, Poll, Story, Event)
- ✅ Tương tác (Like, Unlike, View count)
- ✅ Tìm kiếm và lọc
- ✅ Phân trang
- ✅ Bảo mật với Keycloak OAuth2
- ✅ GraphQL API với Netflix DGS
- ✅ MongoDB persistence
- ✅ Sample data initialization

Service này có thể tích hợp dễ dàng với frontend applications và các microservices khác trong hệ thống SSS.
