import { useState } from "react";
import { CommentCard } from "./components/CommentCard";
import { CommentForm } from "./components/CommentForm";
import { DeleteModal } from "./components/DeleteModal";
import { useComments } from "./hooks/useComments";
import "./interactive-comments-section.css";

export default function InteractiveCommentsSection() {
  const {
    currentUser,
    comments,
    now,
    addComment,
    addReply,
    updateComment,
    deleteComment,
    voteComment,
  } = useComments();

  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  function handleConfirmDelete() {
    if (pendingDeleteId !== null) {
      deleteComment(pendingDeleteId);
      setPendingDeleteId(null);
    }
  }

  return (
    <div className="ics-wrapper">
      <main className="ics-main">
        <h1 className="ics-sr-only">Interactive Comments Section</h1>

        <section className="ics-thread-list" aria-label="Comments">
          {comments.map((comment) => (
            <div key={comment.id} className="ics-thread">
              <CommentCard
                comment={comment}
                parentCommentId={comment.id}
                currentUser={currentUser}
                now={now}
                onVote={voteComment}
                onReply={addReply}
                onUpdate={updateComment}
                onRequestDelete={setPendingDeleteId}
              />

              {comment.replies.length > 0 && (
                <div className="ics-replies">
                  {comment.replies.map((reply) => (
                    <CommentCard
                      key={reply.id}
                      comment={reply}
                      parentCommentId={comment.id}
                      currentUser={currentUser}
                      now={now}
                      onVote={voteComment}
                      onReply={addReply}
                      onUpdate={updateComment}
                      onRequestDelete={setPendingDeleteId}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </section>

        <CommentForm
          currentUser={currentUser}
          onSubmit={addComment}
          submitLabel="SEND"
          placeholder="Add a comment..."
        />
      </main>

      <DeleteModal
        isOpen={pendingDeleteId !== null}
        onCancel={() => setPendingDeleteId(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
