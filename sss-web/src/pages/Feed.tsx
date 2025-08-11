import React, { useState, useEffect } from 'react';
import { Post, PostFilters } from '../features/post/types/post.types';
import { postService } from '../features/post/services/postService';
import { PostCard, PostForm } from '../features/post';
import { Button } from '../shared/components/ui/Button';
import { Input } from '../shared/components/ui/Input';
import { Card } from '../shared/components/ui/Card';
import { 
  Plus, 
  Search, 
  Filter, 
  Grid, 
  List,
  RefreshCw,
  FileText,
  Image,
  Video,
  BarChart3,
  Calendar,
  BookOpen,
  Megaphone
} from 'lucide-react';
import toast from 'react-hot-toast';
import './Feed.css';

interface FeedProps {
  className?: string;
}

const Feed: React.FC<FeedProps> = ({ className = '' }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | undefined>(undefined);
  const [filters, setFilters] = useState<PostFilters>({
    page: 1,
    size: 20
  });
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedPostType, setSelectedPostType] = useState<string | undefined>(undefined);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('list');
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    loadPosts();
  }, [filters]);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const result = await postService.getPosts(filters);
      setPosts(result.posts);
      setHasMore(result.hasNextPage);
    } catch (error) {
      console.error('Load posts error:', error);
      toast.error('Có lỗi xảy ra khi tải bài đăng');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (searchKeyword.trim()) {
      try {
        setLoading(true);
        const result = await postService.searchPosts({ size: filters.size || 20, page: 0 });
        setPosts(result.posts);
        setHasMore(result.hasNextPage);
      } catch (error) {
        console.error('Search error:', error);
        toast.error('Có lỗi xảy ra khi tìm kiếm');
      } finally {
        setLoading(false);
      }
    } else {
      loadPosts();
    }
  };

  const handleFilterChange = () => {
    const newFilters: PostFilters = {
      ...filters,
      type: selectedPostType,
      page: 1
    };
    setFilters(newFilters);
  };

  const handleLoadMore = async () => {
    if (!hasMore || loading) return;
    
    const newFilters = {
      ...filters,
      page: (filters.page || 1) + 1
    };
    setFilters(newFilters);
  };

  const handleCreatePost = async (post: Post) => {
    setPosts(prev => [post, ...prev]);
    setShowCreateForm(false);
    toast.success('Tạo bài đăng thành công');
  };

  const handleUpdatePost = async (post: Post) => {
    setPosts(prev => prev.map(p => p.id === post.id ? post : p));
    setEditingPost(undefined);
    toast.success('Cập nhật bài đăng thành công');
  };

  const handleDeletePost = async (postId: string) => {
    try {
      await postService.deletePost(postId);
      setPosts(prev => prev.filter(p => p.id !== postId));
      toast.success('Xóa bài đăng thành công');
    } catch (error) {
      console.error('Delete error:', error);
      toast.error('Có lỗi xảy ra khi xóa bài đăng');
    }
  };

  const handleLikePost = (postId: string) => {
    setPosts(prev => prev.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          likesCount: post.likesCount + 1
        };
      }
      return post;
    }));
  };

  const getPostTypeIcon = (type: string) => {
    switch (type) {
      case 'TEXT': return <FileText size={16} />;
      case 'IMAGE': return <Image size={16} />;
      case 'POLL': return <BarChart3 size={16} />;
      default: return <FileText size={16} />;
    }
  };

  return (
    <div className={`feed ${className}`}>
      {/* Header */}
      <div className="feed-header">
        <div className="feed-title">
          <h1>Bài đăng</h1>
          <p>Quản lý và xem các bài đăng của bạn</p>
        </div>
        <Button
          onClick={() => setShowCreateForm(true)}
          variant="primary"
        >
          <Plus size={16} />
          Tạo bài đăng
        </Button>
      </div>

      {/* Filters and Search */}
      <div className="feed-filters">
        <div className="search-section">
          <div className="search-input">
            <Search size={20} />
            <Input
              type="text"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              placeholder="Tìm kiếm bài đăng..."
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <Button onClick={handleSearch} variant="secondary" className="search-btn">
              Tìm kiếm
            </Button>
          </div>
        </div>

        <div className="filter-section">
          <div className="filter-group">
            <label>Loại bài đăng:</label>
            <select
              value={selectedPostType || ''}
                             onChange={(e) => {
                 setSelectedPostType(e.target.value || undefined);
                 handleFilterChange();
               }}
               className="form-select"
             >
               <option value="">Tất cả</option>
               {['TEXT', 'IMAGE', 'POLL'].map(type => (
                 <option key={type} value={type}>
                   {type}
                 </option>
               ))}
            </select>
          </div>



          <div className="view-controls">
            <Button
              onClick={() => setViewMode('list')}
              variant={viewMode === 'list' ? 'primary' : 'secondary'}
              className="view-btn"
            >
              <List size={16} />
            </Button>
            <Button
              onClick={() => setViewMode('grid')}
              variant={viewMode === 'grid' ? 'primary' : 'secondary'}
              className="view-btn"
            >
              <Grid size={16} />
            </Button>
          </div>

          <Button onClick={loadPosts} variant="secondary" className="refresh-btn">
            <RefreshCw size={16} />
          </Button>
        </div>
      </div>

      {/* Create/Edit Form Modal */}
      {(showCreateForm || editingPost) && (
        <div className="modal-overlay">
          <div className="modal-content">
            <PostForm
              post={editingPost}
              mode={editingPost ? 'edit' : 'create'}
              onSave={editingPost ? handleUpdatePost : handleCreatePost}
              onCancel={() => {
                setShowCreateForm(false);
                setEditingPost(undefined);
              }}
            />
          </div>
        </div>
      )}

      {/* Posts List */}
      <div className={`posts-container ${viewMode}`}>
        {loading && posts.length === 0 ? (
          <div className="loading-state">
            <RefreshCw size={32} className="spinning" />
            <p>Đang tải bài đăng...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="empty-state">
            <FileText size={48} />
            <h3>Chưa có bài đăng nào</h3>
            <p>Bắt đầu tạo bài đăng đầu tiên của bạn</p>
            <Button
              onClick={() => setShowCreateForm(true)}
              variant="primary"
            >
              <Plus size={16} />
              Tạo bài đăng
            </Button>
          </div>
        ) : (
          <>
            <div className="posts-grid">
              {posts.map(post => (
                <PostCard
                  key={post.id}
                  post={post}
                  onLike={handleLikePost}
                  onEdit={setEditingPost}
                  onDelete={handleDeletePost}
                />
              ))}
            </div>

            {hasMore && (
              <div className="load-more">
                                 <Button
                   onClick={handleLoadMore}
                   disabled={loading}
                   variant="secondary"
                 >
                  {loading ? (
                    <>
                      <RefreshCw size={16} className="spinning" />
                      Đang tải...
                    </>
                  ) : (
                    'Tải thêm bài đăng'
                  )}
                </Button>
              </div>
            )}
          </>
        )}
      </div>

             {/* Statistics */}
       <div className="feed-stats">
         <div className="stat-item">
           <span className="stat-label">Tổng bài đăng:</span>
           <span className="stat-value">{posts.length}</span>
         </div>
       </div>
    </div>
  );
};

export default Feed;
