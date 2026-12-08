import { useId, useState } from "react";
import iconDelete from "../assets/icon-delete.svg";
import iconEdit from "../assets/icon-edit.svg";
import iconMinus from "../assets/icon-minus.svg";
import iconPlus from "../assets/icon-plus.svg";
import iconReply from "../assets/icon-reply.svg";
import { formatTimeAgo } from "../utils/formatTimeAgo";
import { CommentForm } from "./CommentForm";

export function CommentCard({
  comment,
  parentCommentId,
  currentUser,
  now,
  onVote,
  onReply,
  onUpdate,
  onRequestDelete,
}) {
  const [isReplying, setIsReplying] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState("");
  const editTextareaId = useId();

  const isCurrentUser = comment.user.username === currentUser.username;
  const formattedTime = formatTimeAgo(comment.createdAtTimestamp, now);

  function handleStartEdit() {
    const prefix = comment.replyingTo ? `@${comment.replyingTo} ` : "";
    setEditContent(`${prefix}${comment.content}`);
    setIsEditing(true);
    setIsReplying(false);
  }

  function handleUpdateSubmit(event) {
    event.preventDefault();
    const succeeded = onUpdate(comment.id, editContent);
    if (succeeded) {
      setIsEditing(false);
    }
  }

  function handleReplySubmit(replyText) {
    const succeeded = onReply(parentCommentId, comment.user.username, replyText);
    if (succeeded) {
      setIsReplying(false);
    }
    return succeeded;
  }

  return (
    <div className="ics-comment-unit">
      <article className="ics-card">
        <header className="ics-card__header">
          <picture className="ics-card__avatar">
            <source srcSet={comment.user.image.webp} type="image/webp" />
            <img
              src={comment.user.image.png}
              alt={comment.user.username}
              width="32"
              height="32"
            />
          </picture>

          <span className="ics-card__username">{comment.user.username}</span>

          {isCurrentUser && <span className="ics-badge">you</span>}

          <time
            className="ics-card__time"
            dateTime={new Date(comment.createdAtTimestamp).toISOString()}
          >
            {formattedTime}
          </time>
        </header>

        <div className="ics-card__body">
          {isEditing ? (
            <form className="ics-edit-form" onSubmit={handleUpdateSubmit}>
              <label htmlFor={editTextareaId} className="ics-sr-only">
                Edit comment
              </label>
              <textarea
                id={editTextareaId}
                className="ics-textarea"
                rows={3}
                value={editContent}
                onChange={(event) => setEditContent(event.target.value)}
                autoFocus
              />
              <div className="ics-edit-form__actions">
                <button
                  type="button"
                  className="ics-btn ics-btn--ghost"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="ics-btn ics-btn--primary"
                  disabled={!editContent.trim()}
                >
                  UPDATE
                </button>
              </div>
            </form>
          ) : (
            <p className="ics-card__content">
              {comment.replyingTo && (
                <span className="ics-mention">@{comment.replyingTo} </span>
              )}
              {comment.content}
            </p>
          )}
        </div>

        <div className="ics-vote" role="group" aria-label="Comment score">
          <button
            type="button"
            className={`ics-vote__btn ${
              comment.userVote === 1 ? "ics-vote__btn--active" : ""
            }`}
            aria-label={`Upvote comment by ${comment.user.username}`}
            aria-pressed={comment.userVote === 1}
            onClick={() => onVote(comment.id, 1)}
          >
            <img src={iconPlus} alt="" aria-hidden="true" />
          </button>

          <span className="ics-vote__score" aria-live="polite">
            {comment.score}
          </span>

          <button
            type="button"
            className={`ics-vote__btn ${
              comment.userVote === -1 ? "ics-vote__btn--active" : ""
            }`}
            aria-label={`Downvote comment by ${comment.user.username}`}
            aria-pressed={comment.userVote === -1}
            onClick={() => onVote(comment.id, -1)}
          >
            <img src={iconMinus} alt="" aria-hidden="true" />
          </button>
        </div>

        <div className="ics-card__actions">
          {isCurrentUser ? (
            <>
              <button
                type="button"
                className="ics-action-btn ics-action-btn--danger"
                onClick={() => onRequestDelete(comment.id)}
              >
                <img src={iconDelete} alt="" aria-hidden="true" />
                <span>Delete</span>
              </button>
              <button
                type="button"
                className="ics-action-btn ics-action-btn--primary"
                onClick={handleStartEdit}
              >
                <img src={iconEdit} alt="" aria-hidden="true" />
                <span>Edit</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              className="ics-action-btn ics-action-btn--primary"
              onClick={() => setIsReplying((prev) => !prev)}
            >
              <img src={iconReply} alt="" aria-hidden="true" />
              <span>Reply</span>
            </button>
          )}
        </div>
      </article>

      {isReplying && (
        <CommentForm
          currentUser={currentUser}
          onSubmit={handleReplySubmit}
          submitLabel="REPLY"
          placeholder={`Reply to @${comment.user.username}...`}
          initialValue={`@${comment.user.username} `}
          autoFocus
          onCancel={() => setIsReplying(false)}
        />
      )}
    </div>
  );
}
