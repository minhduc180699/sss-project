package com.sss.post.infrastructure.mapper;

import com.sss.post.domain.model.PollOption;
import com.sss.post.domain.model.Post;
import com.sss.post.domain.model.PostId;
import com.sss.post.infrastructure.dto.PostResponseDto;
import com.sss.post.infrastructure.persistence.PostDocument;
import java.util.ArrayList;
import java.util.List;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2025-08-10T11:46:10+0700",
    comments = "version: 1.5.5.Final, compiler: IncrementalProcessingEnvironment from gradle-language-java-8.7.jar, environment: Java 21.0.5 (Amazon.com Inc.)"
)
@Component
public class PostMapperImpl implements PostMapper {

    @Override
    public Post toDomain(PostDocument postDocument) {
        if ( postDocument == null ) {
            return null;
        }

        Post.PostBuilder post = Post.builder();

        post.id( postDocumentToPostId( postDocument ) );
        post.authorId( postDocument.getAuthorId() );
        post.authorName( postDocument.getAuthorName() );
        post.authorAvatar( postDocument.getAuthorAvatar() );
        post.title( postDocument.getTitle() );
        post.content( postDocument.getContent() );
        post.postType( postDocument.getPostType() );
        post.status( postDocument.getStatus() );
        List<String> list = postDocument.getImageUrls();
        if ( list != null ) {
            post.imageUrls( new ArrayList<String>( list ) );
        }
        List<String> list1 = postDocument.getVideoUrls();
        if ( list1 != null ) {
            post.videoUrls( new ArrayList<String>( list1 ) );
        }
        post.thumbnailUrl( postDocument.getThumbnailUrl() );
        post.likeCount( postDocument.getLikeCount() );
        post.commentCount( postDocument.getCommentCount() );
        post.shareCount( postDocument.getShareCount() );
        post.viewCount( postDocument.getViewCount() );
        List<PollOption> list2 = postDocument.getPollOptions();
        if ( list2 != null ) {
            post.pollOptions( new ArrayList<PollOption>( list2 ) );
        }
        post.pollEndTime( postDocument.getPollEndTime() );
        post.eventStartTime( postDocument.getEventStartTime() );
        post.eventEndTime( postDocument.getEventEndTime() );
        post.eventLocation( postDocument.getEventLocation() );
        List<String> list3 = postDocument.getAllowedViewers();
        if ( list3 != null ) {
            post.allowedViewers( new ArrayList<String>( list3 ) );
        }
        List<String> list4 = postDocument.getTags();
        if ( list4 != null ) {
            post.tags( new ArrayList<String>( list4 ) );
        }
        post.createdAt( postDocument.getCreatedAt() );
        post.updatedAt( postDocument.getUpdatedAt() );
        post.publishedAt( postDocument.getPublishedAt() );
        post.createdBy( postDocument.getCreatedBy() );
        post.updatedBy( postDocument.getUpdatedBy() );
        post.moderatorId( postDocument.getModeratorId() );
        post.moderationNote( postDocument.getModerationNote() );
        post.moderatedAt( postDocument.getModeratedAt() );

        return post.build();
    }

    @Override
    public PostDocument toDocument(Post post) {
        if ( post == null ) {
            return null;
        }

        PostDocument.PostDocumentBuilder postDocument = PostDocument.builder();

        postDocument.id( postIdValue( post ) );
        postDocument.authorId( post.getAuthorId() );
        postDocument.authorName( post.getAuthorName() );
        postDocument.authorAvatar( post.getAuthorAvatar() );
        postDocument.title( post.getTitle() );
        postDocument.content( post.getContent() );
        postDocument.postType( post.getPostType() );
        postDocument.status( post.getStatus() );
        List<String> list = post.getImageUrls();
        if ( list != null ) {
            postDocument.imageUrls( new ArrayList<String>( list ) );
        }
        List<String> list1 = post.getVideoUrls();
        if ( list1 != null ) {
            postDocument.videoUrls( new ArrayList<String>( list1 ) );
        }
        postDocument.thumbnailUrl( post.getThumbnailUrl() );
        postDocument.likeCount( post.getLikeCount() );
        postDocument.commentCount( post.getCommentCount() );
        postDocument.shareCount( post.getShareCount() );
        postDocument.viewCount( post.getViewCount() );
        List<PollOption> list2 = post.getPollOptions();
        if ( list2 != null ) {
            postDocument.pollOptions( new ArrayList<PollOption>( list2 ) );
        }
        postDocument.pollEndTime( post.getPollEndTime() );
        postDocument.eventStartTime( post.getEventStartTime() );
        postDocument.eventEndTime( post.getEventEndTime() );
        postDocument.eventLocation( post.getEventLocation() );
        List<String> list3 = post.getAllowedViewers();
        if ( list3 != null ) {
            postDocument.allowedViewers( new ArrayList<String>( list3 ) );
        }
        List<String> list4 = post.getTags();
        if ( list4 != null ) {
            postDocument.tags( new ArrayList<String>( list4 ) );
        }
        postDocument.createdAt( post.getCreatedAt() );
        postDocument.updatedAt( post.getUpdatedAt() );
        postDocument.publishedAt( post.getPublishedAt() );
        postDocument.createdBy( post.getCreatedBy() );
        postDocument.updatedBy( post.getUpdatedBy() );
        postDocument.moderatorId( post.getModeratorId() );
        postDocument.moderationNote( post.getModerationNote() );
        postDocument.moderatedAt( post.getModeratedAt() );

        return postDocument.build();
    }

    @Override
    public PostResponseDto toResponseDto(Post post) {
        if ( post == null ) {
            return null;
        }

        PostResponseDto.PostResponseDtoBuilder postResponseDto = PostResponseDto.builder();

        postResponseDto.id( postIdValue( post ) );
        postResponseDto.authorId( post.getAuthorId() );
        postResponseDto.authorName( post.getAuthorName() );
        postResponseDto.authorAvatar( post.getAuthorAvatar() );
        postResponseDto.title( post.getTitle() );
        postResponseDto.content( post.getContent() );
        postResponseDto.postType( post.getPostType() );
        postResponseDto.status( post.getStatus() );
        List<String> list = post.getImageUrls();
        if ( list != null ) {
            postResponseDto.imageUrls( new ArrayList<String>( list ) );
        }
        List<String> list1 = post.getVideoUrls();
        if ( list1 != null ) {
            postResponseDto.videoUrls( new ArrayList<String>( list1 ) );
        }
        postResponseDto.thumbnailUrl( post.getThumbnailUrl() );
        postResponseDto.likeCount( post.getLikeCount() );
        postResponseDto.commentCount( post.getCommentCount() );
        postResponseDto.shareCount( post.getShareCount() );
        postResponseDto.viewCount( post.getViewCount() );
        List<PollOption> list2 = post.getPollOptions();
        if ( list2 != null ) {
            postResponseDto.pollOptions( new ArrayList<PollOption>( list2 ) );
        }
        postResponseDto.pollEndTime( post.getPollEndTime() );
        postResponseDto.eventStartTime( post.getEventStartTime() );
        postResponseDto.eventEndTime( post.getEventEndTime() );
        postResponseDto.eventLocation( post.getEventLocation() );
        List<String> list3 = post.getAllowedViewers();
        if ( list3 != null ) {
            postResponseDto.allowedViewers( new ArrayList<String>( list3 ) );
        }
        List<String> list4 = post.getTags();
        if ( list4 != null ) {
            postResponseDto.tags( new ArrayList<String>( list4 ) );
        }
        postResponseDto.createdAt( post.getCreatedAt() );
        postResponseDto.updatedAt( post.getUpdatedAt() );
        postResponseDto.publishedAt( post.getPublishedAt() );
        postResponseDto.createdBy( post.getCreatedBy() );
        postResponseDto.updatedBy( post.getUpdatedBy() );
        postResponseDto.moderatorId( post.getModeratorId() );
        postResponseDto.moderationNote( post.getModerationNote() );
        postResponseDto.moderatedAt( post.getModeratedAt() );

        return postResponseDto.build();
    }

    protected PostId postDocumentToPostId(PostDocument postDocument) {
        if ( postDocument == null ) {
            return null;
        }

        PostId postId = new PostId();

        postId.setValue( postDocument.getId() );

        return postId;
    }

    private String postIdValue(Post post) {
        if ( post == null ) {
            return null;
        }
        PostId id = post.getId();
        if ( id == null ) {
            return null;
        }
        String value = id.getValue();
        if ( value == null ) {
            return null;
        }
        return value;
    }
}
