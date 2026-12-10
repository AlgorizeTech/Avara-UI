"use client";

import { useEffect, useRef, useState } from "react";
import {
  AndroidTabletMockup,
  GooglePixel10Mockup,
  GooglePixel8Mockup,
  Iphone12ProMaxMockup,
  Iphone14ProMaxMockup,
  Iphone16ProMockup,
  Iphone17ProMaxMockup,
  Iphone18ProMaxMockup,
  Iphone5Mockup,
  IpadProMockup,
  SamsungS24UltraMockup,
  SamsungS26UltraMockup,
  MockupFit,
} from "@/components/custom/blocks/MobileMockupBlock";
import { MockupPicker } from "@/components/custom/ui/mockup-picker";
import {
  DashboardScreen,
  HealthScreen,
  WalletScreen,
} from "@/components/custom/ui/mockup-screens";

const GROUPS = {
  iphone: {
    stage: "sm:min-h-[740px]",
    models: [
      { id: "iphone-18-pro-max", name: "iPhone 18 Pro Max", note: "Slim Dynamic Island and Camera Control", Device: Iphone18ProMaxMockup, Screen: WalletScreen },
      { id: "iphone-17-pro-max", name: "iPhone 17 Pro Max", note: "Near-uniform bezel and a compact island", Device: Iphone17ProMaxMockup, Screen: WalletScreen },
      { id: "iphone-16-pro", name: "iPhone 16 Pro", note: "Uniform bezel and a flush perimeter", Device: Iphone16ProMockup, Screen: WalletScreen },
      { id: "iphone-14-pro-max", name: "iPhone 14 Pro Max", note: "Wider island and a chunkier bezel", Device: Iphone14ProMaxMockup, Screen: WalletScreen },
      { id: "iphone-12-pro-max", name: "iPhone 12 Pro Max", note: "Flat edges and a notch", Device: Iphone12ProMaxMockup, Screen: WalletScreen },
      { id: "iphone-5", name: "iPhone 5", note: "Home button and a 16:9 screen", Device: Iphone5Mockup, Screen: WalletScreen },
    ],
  },
  android: {
    stage: "sm:min-h-[740px]",
    models: [
      { id: "galaxy-s26-ultra", name: "Galaxy S26 Ultra", note: "Slim bezel and a punch-hole camera", Device: SamsungS26UltraMockup, Screen: HealthScreen },
      { id: "galaxy-s24-ultra", name: "Galaxy S24 Ultra", note: "Squared-off corners", Device: SamsungS24UltraMockup, Screen: HealthScreen },
      { id: "pixel-10", name: "Pixel 10", note: "Rounded corners and a centred camera", Device: GooglePixel10Mockup, Screen: HealthScreen },
      { id: "pixel-8", name: "Pixel 8", note: "Heavily rounded corners, 20:9", Device: GooglePixel8Mockup, Screen: HealthScreen },
    ],
  },
  tablet: {
    stage: "sm:min-h-[660px]",
    models: [
      { id: "ipad-pro", name: "iPad Pro", note: "Even bezel and a top camera", Device: IpadProMockup, Screen: DashboardScreen },
      { id: "android-tablet", name: "Android tablet", note: "Rounded body and a punch-hole camera", Device: AndroidTabletMockup, Screen: DashboardScreen },
    ],
  },
};

export default function MobileMockupDemo({
  group = "iphone",
}: {
  group?: keyof typeof GROUPS;
}) {
  const { models, stage } = GROUPS[group];
  const [value, setValue] = useState(models[0].id);
  const model = models.find((m) => m.id === value) ?? models[0];
  const deviceRef = useRef<HTMLDivElement>(null);

  // The new device blurs in from 14px below.
  useEffect(() => {
    const el = deviceRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animation = el.animate(
      [
        { opacity: 0, transform: "translateY(14px)", filter: "blur(10px)" },
        { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
      ],
      { duration: 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" },
    );
    return () => animation.cancel();
  }, [value]);

  return (
    <div className="relative w-full">
      <MockupPicker
        className="absolute right-4 top-4 sm:right-6 sm:top-6"
        value={value}
        onChange={setValue}
        options={models.map((m) => ({ value: m.id, label: m.name, note: m.note }))}
      />
      <div className="mx-auto w-full max-w-xl p-4 pt-24 sm:p-6 sm:pt-24 md:p-8 md:pt-24">
        <div className={`flex justify-center ${stage}`}>
          <div ref={deviceRef} className="w-full">
            <MockupFit>
              <model.Device>
                <model.Screen />
              </model.Device>
            </MockupFit>
          </div>
        </div>
      </div>
    </div>
  );
}
