import { walletAssets } from '#/lib/constants'
import { cn } from '#/lib/utils'
import type { CryptoCurrency } from '#/types'
import { useState } from 'react'
import { Button } from './ui/button'

interface CryptoListProps {
  onContinue: (currency: CryptoCurrency) => void
}

export default function CryptoList({ onContinue }: CryptoListProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const selectedAsset = walletAssets.find((a) => a.id === selectedId)

  return (
    <>
      <p className="uppercase text-sm text-center text-text-muted font-semibold">
        Select the a coin to pay with
      </p>

      <div className="overflow-y-auto flex flex-col max-h-94.5 pb-px gap-y-5 w-full">
        {walletAssets.map(({ Icon, id, name, symbol, blockchain, standard }) => (
          <button
            key={id}
            onClick={() => setSelectedId(id)}
            className={cn(
              'p-4 flex items-center gap-4 border-[1.5px] border-black/20 rounded-[12px] w-full disabled:cursor-not-allowed disabled:opacity-50 hover:border-brand-primary/20 hover:bg-brand-primary/2',
              {
                'border-brand-primary bg-brand-primary/2': selectedId === id,
              },
            )}
          >
            <div><Icon size={40} /></div>
            <div className="flex items-center justify-between w-full">
              <div>
                <p className="font-semibold font-inter text-lg text-start text-text-heading">
                  {name}
                </p>
                <p className="text-xs text-start text-text-muted">
                  {symbol} · {blockchain} {standard}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <Button
        disabled={!selectedAsset}
        onClick={() =>
          selectedAsset && onContinue(selectedAsset.symbol as CryptoCurrency)
        }
        className="bg-brand-primary w-full shadow-xs capitalize py-7 font-secondary rounded-xl text-lg font-semibold mt-6"
      >
        Pay Now
      </Button>
    </>
  )
}
