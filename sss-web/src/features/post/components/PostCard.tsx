import React from 'react';
import { Post } from '../types/post.types';
import { Button } from '../../../shared/components/ui/Button';
import { Card } from '../../../shared/components/ui/Card';
import { Avatar } from '../../../shared/components/ui/Avatar';
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';
import { Heart, MessageCircle, Share, MoreVertical } from 'lucide-react';
import './PostCard.css';

interface PostCardProps {
  post: Post;
  onLike?: (postId: string) => void;
  onUnlike?: (postId: string) => void;
  onComment?: (postId: string) => void;
  onShare?: (postId: string) => void;
  onEdit?: (post: Post) => void;
  onDelete?: (postId: string) => void;
  isLiked?: boolean;
}

const PostCard: React.FC<PostCardProps> = ({
  post,
  onLike,
  onUnlike,
  onComment,
  onShare,
  onEdit,
  onDelete,
  isLiked = false
}) => {
  const handleLike = () => {
    if (isLiked) {
      onUnlike?.(post.id);
    } else {
      onLike?.(post.id);
    }
  };

  const handleComment = () => {
    onComment?.(post.id);
  };

  const handleShare = () => {
    onShare?.(post.id);
  };

  return (
    <Card className="post-card">
      <div className="post-header">
        <div className="post-author">
          <Avatar 
            src={post.author.avatar} 
            alt={post.author.name || 'User avatar'}
            size="md"
          />
          <div className="author-info">
            <h4 className="author-name">{post.author.name}</h4>
            <span className="post-time">
              {formatDistanceToNow(new Date(post.createdAt), { 
                addSuffix: true, 
                locale: vi 
              })}
            </span>
          </div>
        </div>
        <div className="post-actions">
          <Button variant="ghost" size="sm">
            <MoreVertical size={16} />
          </Button>
        </div>
      </div>

      <div className="post-content">
        <p className="post-text">{post.content}</p>
        {post.images && post.images.length > 0 && (
          <div className="post-images">
            {post.images.map((image, index) => (
              <img 
                key={index} 
                src={image} 
                alt={`Post image ${index + 1}`}
                className="post-image"
              />
            ))}
          </div>
        )}
      </div>

      <div className="post-stats">
        <span className="likes-count">{post.likesCount} lượt thích</span>
        <span className="comments-count">{post.commentsCount} bình luận</span>
      </div>

      <div className="post-actions-bar">
        <Button 
          variant="ghost" 
          onClick={handleLike}
          className={isLiked ? 'liked' : ''}
        >
          <Heart size={20} />
          <span>Thích</span>
        </Button>
        <Button variant="ghost" onClick={handleComment}>
          <MessageCircle size={20} />
          <span>Bình luận</span>
        </Button>
        <Button variant="ghost" onClick={handleShare}>
          <Share size={20} />
          <span>Chia sẻ</span>
        </Button>
      </div>
    </Card>
  );
};

export default PostCard;
