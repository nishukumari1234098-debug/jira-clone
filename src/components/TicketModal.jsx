import React, { useRef, useImperativeHandle, forwardRef } from 'react';
import '../styles/modal.css';

export const TicketModal = forwardRef(({ title, children }, ref) => {
  const dialogRef = useRef(null);

  // Parent components can call openModal() and closeModal() via ref
  useImperativeHandle(ref, () => ({
    openModal: () => {
      if (dialogRef.current) {
        dialogRef.current.showModal();
      }
    },
    closeModal: () => {
      if (dialogRef.current) {
        dialogRef.current.close();
      }
    },
  }));

  return (
    <dialog ref={dialogRef} className="dialog-modal dialog-overlay">
      <div className="modal-header">
        <h3 className="modal-title">{title}</h3>
        <button className="close-btn" onClick={() => dialogRef.current?.close()}>
          ✕
        </button>
      </div>
      <div className="modal-body">
        {children}
      </div>
    </dialog>
  );
});

export default TicketModal;