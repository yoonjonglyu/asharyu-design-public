/** Browser-only modal interaction shared by the Web Component and React adapter. */
const stack: Array<{ dialog: HTMLElement; owner: Document; previous: HTMLElement | null }> = [];
const overflow = new WeakMap<Document, string>();
const focusable = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function controls(dialog: HTMLElement) {
  return Array.from(dialog.querySelectorAll<HTMLElement>(focusable)).filter(
    node => !node.hidden && !node.closest('[inert], [hidden]') && node.getClientRects().length > 0
  );
}

export function activateDialog(dialog: HTMLElement, onClose: () => void, closeOnEsc: () => boolean = () => true) {
  const owner = dialog.ownerDocument;
  const previous = owner.activeElement instanceof HTMLElement ? owner.activeElement : null;
  const item = { dialog, owner, previous };
  if (!stack.some(entry => entry.owner === owner)) {
    overflow.set(owner, owner.body.style.overflow);
    owner.body.style.overflow = 'hidden';
  }
  stack.push(item);
  const isTop = () => stack.filter(entry => entry.owner === owner).at(-1) === item;
  const focusFirst = () => (controls(dialog)[0] || dialog).focus({ preventScroll: true });
  const onKeyDown = (event: KeyboardEvent) => {
    if (!isTop()) return;
    if (event.key === 'Escape' && closeOnEsc()) {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key !== 'Tab') return;
    const nodes = controls(dialog);
    if (!nodes.length) {
      event.preventDefault();
      dialog.focus();
      return;
    }
    const active = owner.activeElement;
    const index = active instanceof HTMLElement ? nodes.indexOf(active) : -1;
    if (index < 0 || (!event.shiftKey && index === nodes.length - 1) || (event.shiftKey && index === 0)) {
      event.preventDefault();
      (event.shiftKey ? nodes[nodes.length - 1] : nodes[0])?.focus({ preventScroll: true });
    }
  };
  const onFocus = (event: FocusEvent) => {
    if (isTop() && event.target instanceof Node && !dialog.contains(event.target)) focusFirst();
  };
  owner.addEventListener('keydown', onKeyDown);
  owner.addEventListener('focusin', onFocus);
  focusFirst();
  return () => {
    const top = isTop();
    owner.removeEventListener('keydown', onKeyDown);
    owner.removeEventListener('focusin', onFocus);
    const index = stack.indexOf(item);
    if (index >= 0) stack.splice(index, 1);
    if (!stack.some(entry => entry.owner === owner)) {
      owner.body.style.overflow = overflow.get(owner) ?? '';
      overflow.delete(owner);
    }
    if (top && previous?.isConnected) previous.focus({ preventScroll: true });
  };
}
