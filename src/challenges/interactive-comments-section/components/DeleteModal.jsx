import { useEffect, useId, useRef } from "react";

export function DeleteModal({ isOpen, onCancel, onConfirm }) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  function handleDialogCancel(event) {
    event.preventDefault();
    onCancel();
  }

  function handleBackdropClick(event) {
    if (event.target === dialogRef.current) {
      onCancel();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="ics-modal"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onCancel={handleDialogCancel}
      onClick={handleBackdropClick}
    >
      <div className="ics-modal__content">
        <h2 id={titleId} className="ics-modal__title">
          Delete comment
        </h2>
        <p id={descriptionId} className="ics-modal__description">
          Are you sure you want to delete this comment? This will remove the
          comment and can&apos;t be undone.
        </p>
        <div className="ics-modal__actions">
          <button
            type="button"
            className="ics-btn ics-btn--neutral"
            onClick={onCancel}
          >
            NO, CANCEL
          </button>
          <button
            type="button"
            className="ics-btn ics-btn--danger"
            onClick={onConfirm}
          >
            YES, DELETE
          </button>
        </div>
      </div>
    </dialog>
  );
}
