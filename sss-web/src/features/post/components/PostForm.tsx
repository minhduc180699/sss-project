import React, { useState, useEffect } from 'react';
import { Post, CreatePostRequest, UpdatePostRequest } from '../types/post.types';
import { postService } from '../services/postService';
import RichTextEditor from './RichTextEditor';
import { Button } from '../../../shared/components/ui/Button';
import { Input } from '../../../shared/components/ui/Input';
import { Card } from '../../../shared/components/ui/Card';
import { 
  Plus, 
  X, 
  Image as ImageIcon, 
  Save,
  Send
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import './PostForm.css';

interface PostFormProps {
  post?: Post;
  onSave?: (post: Post) => void;
  onSubmit?: (postData: CreatePostRequest) => Promise<void>;
  onCancel?: () => void;
  mode?: 'create' | 'edit';
  className?: string;
}

const PostForm: React.FC<PostFormProps> = ({
  post,
  onSave,
  onCancel,
  mode = 'create',
  className = ''
}) => {

  const [formData, setFormData] = useState<CreatePostRequest>({
    content: '',
    images: [],
    type: 'TEXT',
    pollOptions: []
  });

  const [isLoading, setIsLoading] = useState(false);
  const [showPollSection, setShowPollSection] = useState(false);
  const [newPollOption, setNewPollOption] = useState('');

  useEffect(() => {
    if (post && mode === 'edit') {
      setFormData({
        content: post.content,
        images: post.images || [],
        type: post.type,
        pollOptions: post.pollOptions?.map(option => ({
          text: option.text
        })) || []
      });
      setShowPollSection(post.type === 'POLL');
    }
  }, [post, mode]);

  const handleInputChange = (field: keyof CreatePostRequest, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePostTypeChange = (postType: 'TEXT' | 'IMAGE' | 'POLL') => {
    setFormData(prev => ({
      ...prev,
      type: postType,
      pollOptions: postType === 'POLL' ? prev.pollOptions : []
    }));
    setShowPollSection(postType === 'POLL');
  };

  const handleAddPollOption = () => {
    if (newPollOption.trim() && formData.pollOptions && formData.pollOptions.length < 10) {
      setFormData(prev => ({
        ...prev,
        pollOptions: [...(prev.pollOptions || []), { text: newPollOption.trim() }]
      }));
      setNewPollOption('');
    }
  };

  const handleRemovePollOption = (index: number) => {
    setFormData(prev => ({
      ...prev,
      pollOptions: prev.pollOptions?.filter((_, i) => i !== index) || []
    }));
  };

  const handleAddImage = () => {
    const url = window.prompt('Nhập URL hình ảnh:');
    if (url) {
      setFormData(prev => ({
        ...prev,
        images: [...(prev.images || []), url]
      }));
    }
  };

  const handleRemoveImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images?.filter((_, i) => i !== index) || []
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.content.trim()) {
      toast.error('Vui lòng nhập nội dung bài viết');
      return;
    }

    if (formData.type === 'POLL' && (!formData.pollOptions || formData.pollOptions.length < 2)) {
      toast.error('Vui lòng thêm ít nhất 2 lựa chọn cho cuộc thăm dò');
      return;
    }

    setIsLoading(true);
    try {
      let savedPost: Post | undefined;
      
      if (mode === 'edit' && post) {
        const updateData: UpdatePostRequest = {
          content: formData.content,
          images: formData.images,
          pollOptions: formData.pollOptions
        };
        
        savedPost = await postService.updatePost(post.id, updateData);
        toast.success('Cập nhật bài viết thành công!');
      } else {
        savedPost = await postService.createPost(formData);
        toast.success('Tạo bài viết thành công!');
      }
      
      if (savedPost) {
        onSave?.(savedPost);
      }
    } catch (error) {
      console.error('Error saving post:', error);
      toast.error('Có lỗi xảy ra khi lưu bài viết');
    } finally {
      setIsLoading(false);
    }
  };

  const handlePublish = async () => {
    if (!formData.content.trim()) {
      toast.error('Vui lòng nhập nội dung bài viết');
      return;
    }

    setIsLoading(true);
    try {
      let savedPost: Post | undefined;
      
      savedPost = await postService.createPost(formData);
      
      toast.success('Đăng bài viết thành công!');
      if (savedPost) {
        onSave?.(savedPost);
      }
    } catch (error) {
      console.error('Error publishing post:', error);
      toast.error('Có lỗi xảy ra khi đăng bài viết');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className={`post-form ${className}`}>
      <form onSubmit={handleSubmit} className="post-form-content">
        <div className="post-form-header">
          <h2>{mode === 'edit' ? 'Chỉnh sửa bài viết' : 'Tạo bài viết mới'}</h2>
          <div className="post-form-actions">
            <Button
              type="button"
              variant="secondary"
              onClick={onCancel}
              disabled={isLoading}
            >
              Hủy
            </Button>
            <Button
              type="submit"
              loading={isLoading}
            >
              <Save size={16} />
              Lưu
            </Button>
            {mode === 'create' && (
              <Button
                type="button"
                variant="primary"
                onClick={handlePublish}
                loading={isLoading}
              >
                <Send size={16} />
                Đăng bài
              </Button>
            )}
          </div>
        </div>

        <div className="post-form-body">
          <div className="form-group">
            <label>Loại bài viết</label>
            <div className="post-type-selector">
              {(['TEXT', 'IMAGE', 'POLL'] as const).map(type => (
                <Button
                  key={type}
                  type="button"
                  variant={formData.type === type ? 'primary' : 'secondary'}
                  onClick={() => handlePostTypeChange(type)}
                  className="post-type-button"
                >
                  {type === 'TEXT' && 'Văn bản'}
                  {type === 'IMAGE' && 'Hình ảnh'}
                  {type === 'POLL' && 'Thăm dò'}
                </Button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Nội dung</label>
            <RichTextEditor
              value={formData.content}
              onChange={(value) => handleInputChange('content', value)}
              placeholder="Nhập nội dung bài viết..."
            />
          </div>

          {formData.type === 'IMAGE' && (
            <div className="form-group">
              <label>Thêm hình ảnh</label>
              <Button
                type="button"
                variant="secondary"
                onClick={handleAddImage}
              >
                <ImageIcon size={16} />
                Thêm hình ảnh
              </Button>
              
              {formData.images && formData.images.length > 0 && (
                <div className="media-list">
                  {formData.images.map((url, index) => (
                    <div key={index} className="media-item">
                      <img src={url} alt={`Post image ${index + 1}`} />
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() => handleRemoveImage(index)}
                      >
                        <X size={14} />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {showPollSection && (
            <div className="form-group">
              <label>Tùy chọn thăm dò</label>
              <div className="poll-options">
                {formData.pollOptions?.map((option, index) => (
                  <div key={index} className="poll-option">
                    <Input
                      value={option.text}
                      onChange={(e) => {
                        const newOptions = [...(formData.pollOptions || [])];
                        newOptions[index].text = e.target.value;
                        handleInputChange('pollOptions', newOptions);
                      }}
                      placeholder={`Tùy chọn ${index + 1}`}
                    />
                    <Button
                      type="button"
                      variant="secondary"
                      size="sm"
                      onClick={() => handleRemovePollOption(index)}
                    >
                      <X size={14} />
                    </Button>
                  </div>
                ))}
                {(!formData.pollOptions || formData.pollOptions.length < 10) && (
                  <div className="add-poll-option">
                    <Input
                      value={newPollOption}
                      onChange={(e) => setNewPollOption(e.target.value)}
                      placeholder="Thêm tùy chọn mới"
                      onKeyPress={(e) => e.key === 'Enter' && handleAddPollOption()}
                    />
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={handleAddPollOption}
                    >
                      <Plus size={16} />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </form>
    </Card>
  );
};

export default PostForm;
