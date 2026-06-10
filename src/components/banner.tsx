import { cn } from '@/lib/utils'

export default function Banner({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        'py-3 w-full gap-2 flex items-center font-secondary font-bold justify-center bg-warning-2 border rounded-xl border-warning-1',
        className,
      )}
    >
      <svg
        width={20}
        height={20}
        viewBox="0 0 16 16"
        fill="none"
        className="text-warning-4"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M6.60548 2.47921C7.21748 1.39121 8.78308 1.39121 9.39428 2.47921L13.8583 10.4152C14.4583 11.4824 13.6879 12.7992 12.4647 12.7992H3.53588C2.31188 12.7992 1.54148 11.4824 2.14148 10.4152L6.60548 2.47921ZM8.79988 10.4C8.79988 10.8415 8.44141 11.2 7.99988 11.2C7.55835 11.2 7.19988 10.8415 7.19988 10.4C7.19988 9.95848 7.55835 9.60001 7.99988 9.60001C8.44141 9.60001 8.79988 9.95848 8.79988 10.4ZM7.99988 4.00001C7.55835 4.00001 7.19988 4.35848 7.19988 4.80001V7.20001C7.19988 7.64154 7.55835 8.00001 7.99988 8.00001C8.44141 8.00001 8.79988 7.64154 8.79988 7.20001V4.80001C8.79988 4.35848 8.44141 4.00001 7.99988 4.00001Z"
          fill="#CA8A04"
        />
      </svg>
      <span className="text-warning-3 uppercase text-xs">
        Test Transaction - Do not send real crypto
      </span>
    </div>
  )
}
