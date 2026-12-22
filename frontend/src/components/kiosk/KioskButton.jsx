import { cn } from '@/lib/utils'

export function KioskButton({ secondary = false, className, ...props }) {
  return (
    <button type="button" className={cn(
      'inline-flex min-h-14 min-w-14 items-center justify-center gap-3 rounded-2xl border-2 border-primary px-6 py-3 text-xl font-semibold transition-colors duration-100 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:opacity-60 cursor-pointer',
      secondary ? 'bg-white text-primary active:bg-secondary' : 'bg-primary text-white active:bg-secondary-foreground',
      className,
    )} {...props} />
  )
}
