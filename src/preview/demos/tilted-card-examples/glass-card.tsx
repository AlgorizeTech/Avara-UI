import { TiltedCard } from "@/components/custom/blocks/TiltedCardBlock";
import { SmartphoneNfcIcon } from "@/components/custom/ui/animated-icons";

export default function GlassBankCard() {
  return (
    <div className="relative flex min-h-[560px] w-full items-center justify-center overflow-hidden p-6 sm:p-10">
      {/* The photo fills the whole width and height of the stage. */}
      <img
        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80"
        alt=""
        className="absolute inset-0 size-full object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-black/10" />

      <div className="relative aspect-[1.586/1] w-full max-w-[400px]">
        <TiltedCard tiltIntensity={12} glareOpacity={0.35} innerClassName="rounded-[1.75rem]" glareClassName="mix-blend-soft-light">
          <div
            data-icon-host
            className="flex h-full w-full flex-col justify-between rounded-[1.75rem] bg-black/20 p-6 text-white [text-shadow:0_1px_10px_rgb(0_0_0/0.4)] shadow-[inset_0_1px_0_rgb(255_255_255/0.45),inset_0_0_0_1px_rgb(255_255_255/0.12)] backdrop-blur-xl sm:p-7"
          >
            <div className="flex items-start justify-between">
              <span className="h-8 w-11 rounded-md bg-gradient-to-br from-amber-200 via-amber-300 to-amber-500 shadow-[inset_0_1px_1px_rgb(255_255_255/0.6)]" />
              <SmartphoneNfcIcon className="size-6 text-white/80" />
            </div>
            <div>
              <p className="font-mono text-lg tracking-[0.22em] sm:text-xl">•••• •••• •••• 4242</p>
              <div className="mt-4 flex items-end justify-between text-xs">
                <div>
                  <p className="text-white/70">Card holder</p>
                  <p className="mt-0.5 text-sm font-medium tracking-wide">Ada Lovelace</p>
                </div>
                <div className="text-right">
                  <p className="text-white/70">Expires</p>
                  <p className="mt-0.5 text-sm font-medium">09/29</p>
                </div>
              </div>
            </div>
          </div>
        </TiltedCard>
      </div>
    </div>
  );
}
