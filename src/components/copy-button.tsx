import { cn } from '@/lib/utils'
import { toast } from 'sonner'
import { Button } from './ui/button'

function copyToClipboard(text: string | number) {
  const content = typeof text === 'number' ? text.toLocaleString() : text
  navigator.clipboard.writeText(content)
  toast.success('Copied to clipboard')
}

export function CopyButton({
  className,
  value,
}: {
  className?: string
  value: string | number
}) {
  return (
    <Button
      variant="link"
      size="icon"
      className={cn(
        'active:scale-90 transition-transform duration-75 ease-out',
        className,
      )}
      onClick={() => copyToClipboard(value)}
    >
      <svg
        className="size-5 shrink-0"
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M6.66732 5.83333V12.5C6.66732 13.4205 7.41351 14.1667 8.33398 14.1667H13.334M6.66732 5.83333V4.16667C6.66732 3.24619 7.41351 2.5 8.33398 2.5H12.1557C12.3766 2.50005 12.5886 2.58788 12.7448 2.74417L16.4232 6.4225C16.5794 6.57874 16.6673 6.79067 16.6673 7.01167V12.5C16.6673 13.4205 15.9211 14.1667 15.0007 14.1667H13.334M6.66732 5.83333H5.00065C4.08018 5.83333 3.33398 6.57953 3.33398 7.5V15.8333C3.33398 16.7538 4.08018 17.5 5.00065 17.5H11.6673C12.5878 17.5 13.334 16.7538 13.334 15.8333V14.1667"
          stroke="#2D1087"
          strokeWidth="1.66667"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="sr-only">Copy to clipboard</span>
    </Button>
  )
}
