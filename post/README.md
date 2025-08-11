# Post Service

Post Service là một microservice quản lý bài đăng trong hệ thống SSS, được xây dựng bằng Spring Boot, MongoDB và GraphQL DGS.

## Tính năng

- **Quản lý bài đăng**: Tạo, cập nhật, xóa, xuất bản bài đăng
- **Nhiều loại bài đăng**: Text, Image, Video, Poll, Story, Announcement, Event
- **Tương tác**: Like, unlike, view count
- **Tìm kiếm**: Tìm kiếm theo từ khóa, tags
- **Phân trang**: Hỗ trợ phân trang cho danh sách bài đăng
- **Bảo mật**: Tích hợp với Keycloak OAuth2
- **GraphQL API**: Sử dụng Netflix DGS Framework

## Công nghệ sử dụng

- **Spring Boot 3.3.5**
- **Java 21**
- **MongoDB**
- **GraphQL DGS Framework**
- **Keycloak OAuth2**
- **Lombok**
- **MapStruct**

## Cấu trúc project

```
post/
├── src/main/java/com/sss/post/
│   ├── application/
│   │   └── PostService.java
│   ├── config/
│   │   ├── SecurityConfig.java
│   │   ├── CorsConfig.java
│   │   └── MongoDataInitializer.java
│   ├── domain/
│   │   ├── enumeration/
│   │   │   ├── PostType.java
│   │   │   └── PostStatus.java
│   │   ├── exception/
│   │   │   └── PostNotFoundException.java
│   │   ├── model/
│   │   │   ├── Post.java
│   │   │   ├── PostId.java
│   │   │   └── PollOption.java
│   │   └── repository/
│   │       └── PostRepository.java
│   ├── infrastructure/
│   │   ├── api/
│   │   ├── dto/
│   │   │   ├── CreatePostRequest.java
│   │   │   ├── UpdatePostRequest.java
│   │   │   └── PostResponseDto.java
│   │   ├── graphql/
│   │   │   ├── PostDataFetcher.java
│   │   │   └── dto/
│   │   │       ├── CreatePostInput.java
│   │   │       ├── UpdatePostInput.java
│   │   │       ├── PostDto.java
│   │   │       └── PollOptionDto.java
│   │   ├── mapper/
│   │   │   └── PostMapper.java
│   │   └── persistence/
│   │       ├── PostDocument.java
│   │       ├── SpringDataPostRepository.java
│   │       └── MongoPostRepository.java
│   └── PostApplication.java
├── src/main/resources/
│   ├── application.yml
│   └── schema/
│       └── post.graphqls
├── build.gradle
├── settings.gradle
└── README.md
```

## Cài đặt và chạy

### Yêu cầu hệ thống

- Java 21
- MongoDB
- Keycloak Server

### Cấu hình

1. **MongoDB**: Cập nhật connection string trong `application.yml`
2. **Keycloak**: Cấu hình realm và client trong `application.yml`

### Chạy ứng dụng

```bash
# Build project
./gradlew build

# Chạy ứng dụng
./gradlew bootRun
```

Ứng dụng sẽ chạy trên port 8083.

## GraphQL API

### Queries

#### Lấy bài đăng theo ID
```graphql
query {
  post(id: "post-id") {
    id
    title
    content
    authorName
    likeCount
    commentCount
  }
}
```

#### Lấy danh sách bài đăng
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
      createdAt
    }
    totalCount
    hasNextPage
  }
}
```

#### Tìm kiếm bài đăng
```graphql
query {
  searchPosts(keyword: "từ khóa", limit: 10) {
    posts {
      id
      title
      content
    }
    totalCount
  }
}
```

### Mutations

#### Tạo bài đăng
```graphql
mutation {
  createPost(input: {
    authorId: "user-1"
    title: "Tiêu đề bài đăng"
    content: "Nội dung bài đăng"
    postType: TEXT
    isPublic: true
    tags: ["tag1", "tag2"]
  }) {
    id
    title
    status
    createdAt
  }
}
```

#### Cập nhật bài đăng
```graphql
mutation {
  updatePost(id: "post-id", input: {
    title: "Tiêu đề mới"
    content: "Nội dung mới"
  }) {
    id
    title
    content
    updatedAt
  }
}
```

#### Like/Unlike bài đăng
```graphql
mutation {
  likePost(id: "post-id") {
    id
    likeCount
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

## Bảo mật

Service sử dụng Keycloak OAuth2 để xác thực và phân quyền. Tất cả các API đều yêu cầu JWT token hợp lệ.

## Monitoring và Logging

- Logging được cấu hình với SLF4J
- Các operation quan trọng đều có log
- GraphQL queries và mutations được log đầy đủ

## Tích hợp với Frontend

Frontend có thể sử dụng GraphQL client (như Apollo Client) để tương tác với Post Service:

```javascript
// Ví dụ với Apollo Client
const GET_POSTS = gql`
  query GetPosts($limit: Int, $offset: Int) {
    posts(limit: $limit, offset: $offset) {
      posts {
        id
        title
        content
        authorName
        likeCount
      }
      totalCount
    }
  }
`;

const CREATE_POST = gql`
  mutation CreatePost($input: CreatePostInput!) {
    createPost(input: $input) {
      id
      title
      status
    }
  }
`;
```

## Phát triển

### Thêm tính năng mới

1. Thêm domain model trong package `domain.model`
2. Cập nhật repository interface trong `domain.repository`
3. Implement repository trong `infrastructure.persistence`
4. Thêm business logic trong `application.PostService`
5. Tạo GraphQL schema trong `resources/schema/post.graphqls`
6. Implement data fetcher trong `infrastructure.graphql.PostDataFetcher`

### Testing

```bash
# Chạy tests
./gradlew test

# Chạy tests với coverage
./gradlew test jacocoTestReport
```

## Troubleshooting

### Lỗi kết nối MongoDB
- Kiểm tra MongoDB service đang chạy
- Kiểm tra connection string trong `application.yml`
- Kiểm tra credentials và permissions

### Lỗi Keycloak
- Kiểm tra Keycloak server đang chạy
- Kiểm tra realm và client configuration
- Kiểm tra JWT token format

### Lỗi GraphQL
- Kiểm tra schema syntax
- Kiểm tra data fetcher implementation
- Xem logs để debug

## Contributing

1. Fork project
2. Tạo feature branch
3. Commit changes
4. Push to branch
5. Tạo Pull Request

## License

MIT License
