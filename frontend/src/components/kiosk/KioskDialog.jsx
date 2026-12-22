import { Dialog } from 'radix-ui'

export function KioskDialog({ title, description, children, onClose, returnFocus }) {
  return (
    <Dialog.Root open onOpenChange={open => { if (!open) onClose() }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-slate-950/55" />
        <Dialog.Content onCloseAutoFocus={event => {
          event.preventDefault()
          returnFocus?.current?.focus()
        }} className="kiosk fixed top-1/2 left-1/2 grid max-h-[90dvh] w-[min(92vw,620px)] -translate-1/2 gap-5 overflow-auto rounded-[20px] bg-white p-8 text-center text-foreground shadow-xl">
          <Dialog.Title className="text-3xl font-bold">{title}</Dialog.Title>
          <Dialog.Description className="text-xl text-muted-foreground">{description}</Dialog.Description>
          {children}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
