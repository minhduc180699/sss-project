# 🎭 SSS - Social Story System
## Mạng xã hội tương tác với nhân vật truyện, anime

---

## 📋 Tổng quan dự án

### 🎯 Mục tiêu
Xây dựng một nền tảng mạng xã hội như sau: 
- Có đặc điểm của một mạng xã hội cơ bản như: user, post, group, media ...
- Có các account nhân vật như user
- Cho phép người dùng: 
    -  đăng tải vào file phương tiện của nhân vật
    -  post bài về nhân vật, like nhân vật, bình luận về nhân vật
    -  tặng vật phẩm ảo cho nhân vật 
    - Tham gia cộng đồng fan nhân vật
- Giao diện Mô phỏng quy mô lượng fan nhân vật
- Giao diện mô phỏng vật phẩm mà nhân vật được tặng
- Stream pk giữa 2 nhân vật xem nhân vật nào được nhiều lượt thích hơn
- HIển thị lên trang chủ: top nhân vật hot nhất tuần, tháng, năm
- Liên kết nhân vật và bộ truyện
- Thiết kế hệ thống hashtag cho nhân vật: #thoongminh, #ngầu, #hài, #báđạo, #giấu nghề, .... 
  Người dùng sẽ gán hashtag cho nhân vật
- Thiết kế hệ thống hashtag cho truyện: #tu tiên,...
- Cho phép người dùng có thể xem mối quan hệ của nhân vật như: người yêu là ai, cha mẹ là ai, ...
(dùng nebula graphl để làm database phụ để lưu trữ quan hệ)
- ... Sau này sẽ thêm nhiều tính năng nữa, tạm thời tôi thiết kế những tính năng này trước

### 🌟 Điểm khác biệt
- **Nhân vật như user**: Nhân vật có profile, có thể post, like, comment
- **Tương tác đa chiều**: User ↔ User, User ↔ Character, Character ↔ Character
- **Hệ thống vật phẩm ảo**: Tặng quà, thu thập vật phẩm
- **PK Stream**: Đấu đá giữa các nhân vật
- **Graph Database**: Lưu trữ mối quan hệ phức tạp giữa nhân vật
- **Hashtag System**: Phân loại nhân vật và truyện theo tính cách

---

## 🏗️ Kiến trúc hệ thống

### 📱 Frontend (React + TypeScript)
```
sss-web/
├── src/
│   ├── features/
│   │   ├── auth/           # Xác thực user/character
│   │   ├── user/           # Quản lý profile user/nhân vật
│   │   ├── post/           # Post, like, comment
│   │   ├── media/          # Upload media cho nhân vật
│   │   ├── virtual-goods/  # Vật phẩm ảo, tặng quà
│   │   ├── fan-community/  # Cộng đồng fan
│   │   ├── ranking/        # Top nhân vật, PK stream
│   │   ├── story/          # Liên kết truyện
│   │   ├── hashtag/        # Hệ thống hashtag
│   │   ├── relationship/   # Mối quan hệ nhân vật
│   │   └── admin/          # Quản trị hệ thống
│   ├── shared/
│   │   ├── components/     # UI components
│   │   ├── services/       # API services
│   │   └── utils/          # Utilities
│   └── pages/              # Route pages
```

### 🔧 Backend (Spring Boot + GraphQL)
```
├── user-service/           # Quản lý user + nhân vật
├── post-service/           # Post, like, comment
├── media-service/          # Upload media
├── virtual-goods-service/  # Vật phẩm ảo
├── group-service/          # Hội + Cộng đồng fan
├── ranking-service/        # Ranking, PK
├── story-service/          # Quản lý truyện
├── hashtag-service/        # Hệ thống hashtag
├── relationship-service/   # Mối quan hệ (Ne bula Graph)
└── notification-service/   # Thông báo
```

### 🗄️ Database
- **PostgreSQL**: Dữ liệu chính (user, character, post, media)
- **Nebula Graph**: Mối quan hệ nhân vật
- **MongoDB**: Chat logs, analytics
- **Redis**: Cache, session, ranking
- **MinIO/S3**: File storage
- **Elasticsearch**: Tìm kiếm

---

## 🎭 Tính năng chi tiết

### 1. 👤 Quản lý User & Character
- **User Registration/Login**: OAuth2, JWT
- **Character Registration**: Tạo nhân vật mới
- **Profile Management**: Avatar, bio, preferences
- **Privacy Settings**: Kiểm soát quyền riêng tư
- **Friend System**: Kết bạn, follow
- **Character Verification**: Xác minh nhân vật chính thức

### 2. 📝 Hệ thống Post & Tương tác
- **Post Creation**: User/Character tạo post
- **Media Upload**: Upload ảnh/video cho nhân vật
- **Like System**: Like post, like nhân vật
- **Comment System**: Bình luận đa cấp
- **Share System**: Chia sẻ post
- **Feed Algorithm**: Thuật toán hiển thị feed

### 3. 🎁 Hệ thống Vật phẩm ảo
- **Virtual Goods**: Vật phẩm ảo (quà, trang phục, vũ khí)
- **Gift System**: Tặng quà cho nhân vật
- **Inventory**: Kho đồ của nhân vật
- **Shop System**: Mua bán vật phẩm
- **Gift History**: Lịch sử tặng quà
- **Gift Display**: Hiển thị vật phẩm được tặng

### 4. 🌟 Cộng đồng Fan
- **Fan Groups**: Nhóm fan nhân vật
- **Fan Events**: Sự kiện fan
- **Fan Art**: Chia sẻ fan art
- **Discussion Forums**: Diễn đàn thảo luận
- **Fan Rankings**: Xếp hạng fan
- **Fan Activities**: Hoạt động fan

### 5. 🏆 Hệ thống Ranking & PK
- **Character Rankings**: Top nhân vật hot
- **Weekly/Monthly/Yearly**: Xếp hạng theo thời gian
- **PK Stream**: Đấu đá giữa 2 nhân vật
- **Voting System**: Hệ thống bình chọn
- **Live Streaming**: Stream PK real-time
- **PK History**: Lịch sử đấu đá

### 6. 📚 Liên kết Truyện
- **Story Database**: Cơ sở dữ liệu truyện
- **Character-Story Link**: Liên kết nhân vật với truyện
- **Story Categories**: Phân loại truyện
- **Story Search**: Tìm kiếm truyện
- **Story Recommendations**: Gợi ý truyện
- **Story Analytics**: Thống kê truyện

### 7. 🏷️ Hệ thống Hashtag
- **Character Hashtags**: #thoongminh, #ngầu, #hài, #báđạo, #giấu nghề
- **Story Hashtags**: #tu tiên, #kiếm hiệp, #ngôn tình
- **Hashtag Management**: Quản lý hashtag
- **Hashtag Analytics**: Thống kê hashtag
- **Trending Hashtags**: Hashtag hot
- **Hashtag Search**: Tìm kiếm theo hashtag

### 8. 🔗 Mối quan hệ nhân vật (Nebula Graph)
- **Relationship Types**: Người yêu, cha mẹ, bạn bè, kẻ thù
- **Relationship Graph**: Đồ thị mối quan hệ
- **Relationship Search**: Tìm kiếm mối quan hệ
- **Relationship Visualization**: Hiển thị mối quan hệ
- **Relationship Analytics**: Phân tích mối quan hệ
- **Relationship History**: Lịch sử mối quan hệ

### 9. 📊 Analytics & Insights
- **User Analytics**: Phân tích người dùng
- **Character Analytics**: Phân tích nhân vật
- **Post Analytics**: Phân tích bài đăng
- **Engagement Metrics**: Chỉ số tương tác
- **Revenue Analytics**: Phân tích doanh thu
- **Trend Analysis**: Phân tích xu hướng

---

## 🗄️ Database Schema

### PostgreSQL Tables
```sql
-- Users
users (id, username, email, password, avatar, bio, created_at, updated_at)

-- Characters
characters (id, name, avatar, bio, story_id, is_verified, created_at, updated_at)

-- Posts
posts (id, user_id, character_id, content, media_urls, created_at, updated_at)

-- Likes
likes (id, user_id, target_type, target_id, created_at)

-- Comments
comments (id, post_id, user_id, content, parent_id, created_at)

-- Virtual Goods
virtual_goods (id, name, type, price, image_url, description)

-- Gifts
gifts (id, from_user_id, to_character_id, good_id, quantity, created_at)

-- Hashtags
hashtags (id, name, type, usage_count)

-- Post Hashtags
post_hashtags (post_id, hashtag_id)

-- Character Hashtags
character_hashtags (character_id, hashtag_id)

-- Stories
stories (id, title, description, category, created_at)

-- Fan Groups
fan_groups (id, character_id, name, description, member_count)

-- Rankings
rankings (id, character_id, type, period, score, rank, created_at)
```

### Nebula Graph Schema
```cypher
// Character nodes
CREATE TAG character (name string, avatar string, bio string)

// Relationship types
CREATE EDGE loves (from character, to character)
CREATE EDGE hates (from character, to character)
CREATE EDGE parent_of (from character, to character)
CREATE EDGE child_of (from character, to character)
CREATE EDGE friend_of (from character, to character)
CREATE EDGE enemy_of (from character, to character)
CREATE EDGE mentor_of (from character, to character)
CREATE EDGE student_of (from character, to character)
```

---

## 🎨 UI/UX Design

### 📱 Main Pages
1. **Homepage**: Feed, top nhân vật, trending hashtags
2. **Character Profile**: Thông tin nhân vật, posts, vật phẩm
3. **User Profile**: Thông tin user, posts, following
4. **Post Detail**: Chi tiết post, comments, likes
5. **PK Stream**: Giao diện đấu đá
6. **Fan Community**: Cộng đồng fan
7. **Relationship Graph**: Đồ thị mối quan hệ
8. **Virtual Shop**: Cửa hàng vật phẩm ảo

### 🎯 Key UI Components
- **Character Card**: Hiển thị nhân vật với fan count
- **Gift Display**: Hiển thị vật phẩm được tặng
- **PK Battle**: Giao diện đấu đá
- **Ranking Board**: Bảng xếp hạng
- **Hashtag Cloud**: Đám mây hashtag
- **Relationship Graph**: Đồ thị mối quan hệ
- **Fan Counter**: Đếm số fan real-time

---

## 🚀 Roadmap phát triển

### Phase 1: Core Features (3-6 tháng)
- [x] User authentication
- [x] Basic post system
- [ ] Character registration
- [ ] Basic like/comment
- [ ] Media upload
- [ ] Basic ranking

### Phase 2: Social Features (6-9 tháng)
- [ ] Virtual goods system
- [ ] Gift system
- [ ] Fan communities
- [ ] Hashtag system
- [ ] Story linking
- [ ] Basic PK system

### Phase 3: Advanced Features (9-12 tháng)
- [ ] Nebula Graph integration
- [ ] Relationship visualization
- [ ] Advanced PK streaming
- [ ] Advanced analytics
- [ ] Mobile app
- [ ] Payment integration

### Phase 4: Scale & Optimize (12-18 tháng)
- [ ] Performance optimization
- [ ] Advanced algorithms
- [ ] AI integration
- [ ] International expansion
- [ ] Advanced monetization
- [ ] API for developers

---

## 🛠️ Technology Stack

### Frontend
- **React 19** + **TypeScript**
- **Relay** cho GraphQL
- **Tailwind CSS** cho styling
- **React Router** cho routing
- **Socket.io** cho real-time
- **D3.js** cho relationship graph

### Backend
- **Spring Boot 3** + **Java 21**
- **GraphQL** với **Apollo Server**
- **Spring Security** + **JWT**
- **Spring Data JPA** + **Hibernate**
- **WebSocket** cho real-time
- **Micrometer** cho monitoring

### Database
- **PostgreSQL**: Dữ liệu chính
- **Nebula Graph**: Mối quan hệ nhân vật
- **Redis**: Cache, session, ranking
- **MongoDB**: Analytics
- **MinIO/S3**: File storage
- **Elasticsearch**: Tìm kiếm

### Infrastructure
- **Docker** + **Kubernetes**
- **AWS/GCP/Azure** cloud
- **Terraform** cho IaC
- **Prometheus** + **Grafana**
- **ELK Stack** cho logging
- **Jenkins/GitHub Actions** cho CI/CD

---

## 💰 Mô hình kinh doanh

### 🆓 Freemium Model
- **Free tier**: Tính năng cơ bản
- **Premium tier**: Tính năng nâng cao
- **Creator tier**: Dành cho content creator
- **Enterprise tier**: Dành cho doanh nghiệp

### 💎 Monetization
- **Virtual Goods**: Bán vật phẩm ảo
- **Premium Characters**: Nhân vật premium
- **PK Events**: Sự kiện đấu đá có phí
- **Advertising**: Quảng cáo
- **Fan Events**: Sự kiện fan có phí
- **API Access**: Truy cập API

---

## 📈 Metrics & KPIs

### User Metrics
- **Daily Active Users (DAU)**
- **Monthly Active Users (MAU)**
- **User Retention Rate**
- **Character Creation Rate**
- **Post Engagement Rate**

### Content Metrics
- **Posts Created**
- **Characters Registered**
- **Virtual Goods Sold**
- **PK Events Hosted**
- **Fan Communities Created**

### Business Metrics
- **Monthly Recurring Revenue (MRR)**
- **Virtual Goods Revenue**
- **PK Event Revenue**
- **User Acquisition Cost (CAC)**
- **Lifetime Value (LTV)**

---

## 🎯 Success Criteria

### Short-term (6 months)
- 10,000 registered users
- 1,000 registered characters
- 50,000 posts created
- 100,000 virtual goods sold
- $5,000 MRR

### Medium-term (12 months)
- 100,000 registered users
- 10,000 registered characters
- 500,000 posts created
- 1M virtual goods sold
- $50,000 MRR

### Long-term (18 months)
- 1M registered users
- 100,000 registered characters
- 5M posts created
- 10M virtual goods sold
- $500,000 MRR

---

*Bản thiết kế này sẽ được cập nhật liên tục theo quá trình phát triển và phản hồi từ người dùng.*

