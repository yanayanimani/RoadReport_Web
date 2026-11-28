
/**
 * Shared modal dialog for Road Report.
 *
 * Uses Bootstrap's existing modal classes without Bootstrap JavaScript.
 * Renders through a React portal to prevent dashboard/sidebar
 * stacking contexts from interfering with the dialog.
 */
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useEscape } from '../hooks/useAsync.js'

export default function Modal({
  open,
  title,
  onClose,
  children,
  footer,
  size,
}) {
  const dialogRef = useRef(null)
  const previousFocusRef = useRef(null)

  useEscape(onClose, open)

  
useEffect(() => {
  if (!open) return undefined

  const root = document.documentElement
  const previousOverflow = root.style.overflowY

  previousFocusRef.current = document.activeElement

  // Lock the viewport instead of the body.
  // This preserves the sticky admin sidebar.
  root.style.overflowY = 'hidden'

  dialogRef.current?.focus({ preventScroll: true })

  return () => {
    root.style.overflowY = previousOverflow

    const previousFocus = previousFocusRef.current

    if (previousFocus?.isConnected) {
      previousFocus.focus({ preventScroll: true })
    }
  }
}, [open])


  if (!open) return null

  return createPortal(
    <>
      <div
        className="modal-backdrop show"
        style={{ zIndex: 1050 }}
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className="modal show d-block"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        ref={dialogRef}
        style={{ zIndex: 1055 }}
        onClick={onClose}
      >
        <div
          className={`modal-dialog${size ? ` modal-${size}` : ''}`}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">{title}</h5>

              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={onClose}
              />
            </div>

            <div className="modal-body">
              {children}
            </div>

            {footer ? (
              <div className="modal-footer">
                {footer}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </>,
    document.body,
  )
}
