import { useId, useState } from "react";

export function CommentForm({
  currentUser,
  onSubmit,
  submitLabel = "SEND",
  placeholder = "Add a comment...",
  initialValue = "",
  autoFocus = false,
  onCancel,
}) {
  const [content, setContent] = useState(initialValue);
  const textareaId = useId();

  function handleSubmit(event) {
    event.preventDefault();
    const succeeded = onSubmit(content);
    if (succeeded) {
      setContent("");
    }
  }

  return (
    <form className="ics-form" onSubmit={handleSubmit}>
      <picture className="ics-form__avatar">
        <source srcSet={currentUser.image.webp} type="image/webp" />
        <img
          src={currentUser.image.png}
          alt={currentUser.username}
          width="32"
          height="32"
        />
      </picture>

      <div className="ics-form__field">
        <label htmlFor={textareaId} className="ics-sr-only">
          {placeholder}
        </label>
        <textarea
          id={textareaId}
          className="ics-textarea"
          rows={3}
          placeholder={placeholder}
          value={content}
          onChange={(event) => setContent(event.target.value)}
          autoFocus={autoFocus}
        />
      </div>

      <div className="ics-form__actions">
        <button
          type="submit"
          className="ics-btn ics-btn--primary"
          disabled={!content.trim()}
        >
          {submitLabel}
        </button>
        {onCancel && (
          <button
            type="button"
            className="ics-btn ics-btn--ghost"
            onClick={onCancel}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
