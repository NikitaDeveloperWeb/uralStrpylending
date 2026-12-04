"use client";

import { useEffect, useState } from "react";

const galleryImages = [
  "/images/gallery/001-k3ki1VxTyTyinS9pEev4y6zO78lJjl1C9iS6InALhrmtOtFggxOrU6op29erSeex0r6SgZu2z8oz.jpg",
  "/images/gallery/018-gVG56HM92RH9AJbPzBdPlrMUay0KAeQdtkf8sxBhe40ph9bfimqKhINNfXSy3Xcc0iJN8gRE5X8r.jpg",
  "/images/gallery/019-sHHWMCiL-5hsxleb1SUWNxCmeX-O9yVQPSiEd2CpSfd7Vbs6UDMopHNnRXCymSWw3C49oP5-1VV9.jpg",
  "/images/gallery/033-HI28ZMPTUAz_eAB85mmhPZ8ns4GNQGls1MVhS8rLAmmXiJvZKIrfJCxjVWInl_wGvASMAvR1cf47.jpg",
  "/images/gallery/036-P4wPEq1WXilJz9UFdKq40JYTtlTN_sleNnJGUNFJqvpsHxBjemC9VafrvWqdORFS4rQlx5zUvn1F.jpg",
  "/images/gallery/038-qcbYOkPClQuNAaUGsjDRWqv4ZS-s7MumMCB19YkceRpuNoU670kYJDtp2wjO2M794D16EA2gJEsg.jpg",
  "/images/gallery/040-vlLUhc-1p_g4QO3RRt4xKZ_P4GPP15eZHSRvu41x5CdqNnGCf4j9LXfvddsz2amQgRhobQza9Kjq.jpg",
  "/images/gallery/046-240QQmBHfzW8Nwj_dVV1W-yKHgw-cH0SgXokyMCODtrKoMJ8iCpGppcMpV93MHEpzzVIkp10g9D8.jpg",
  "/images/gallery/054-EYaOs0vIC2j_fxBECVqHtL_6YIyavDoNKnPv3Q7-IRB_q1pizCw5MPo7hXAC0GoM7OT8d0oghW-B.jpg",
  "/images/gallery/058-oIqx8ISILXR5WZ64otLOOnJo5X7DXSKn-0Jc4p5WgcQgiCyQChdsgfHovDR-2DILvc8zGo-dz5it.jpg",
  "/images/gallery/080-FpYd7sXnEmE3d4Zlhx_SvfQT8uUC1aD_H1I-2Bx4adLkrUpgWK8T6koLTKIjdtEf3JZj7FYkusXU.jpg",
  "/images/gallery/086-TrXuJdintkDGBtphKyimQKa2pgzQNis9uflF7WytuiYhthSyCvPPGpQ5eSdHCWBXIbgE4JsDIemd.jpg",
  "/images/gallery/094-nWfCZh3V9qzn0z_g2sWfc7kfeS9J3XZeyS-T9baeFAsRRgDFM8ZKaEyTb2n0bsVDhN21ghXwSt78.jpg",
  "/images/gallery/099-027qH28K4ewZdztx5nTn5F25pWwRnXvUYkXLWg20Vzgs5Ye1rsNfqFLFqr-8Ic3ypudjJE33H_ca.jpg",
  "/images/gallery/100-H1z-YBs2cvL8hCOLBof2C8-U3ETIjxm1C0-uKpE20S_O_7b7T5PTDA3AOEuQLVQmMxiMAgr9TPvK.jpg",
  "/images/gallery/101-iPApHqToo0HAeNC-bp-tDCwLjT5HWqJAJ-p8SeDr4gCfMOUV3xglYRUc56hVRaVEpbrcIo_gDqbA.jpg",
  "/images/gallery/107-fn8b8xYj03FzARxbZupBMGdEXGFT1bO7C4OkZKr6Qi9ygpFNUAe2lK5XAoaiXpK7cyvUU0TGEy99.jpg",
  "/images/gallery/2655e960-7bc5-4eb8-93cd-d774f756b83e.jpg",
  "/images/gallery/3b170b8b-ac86-4c4d-929c-e7bd906b5ed1.jpg",
  "/images/gallery/6332YOeCCDJ82M-i7k2JakaRcltlMI0KYjOpilZNkk1lmJGgwuoVE2iKPophDUjyVp9XkLyuzbtLT9ooAYpdbz3G.jpg",
  "/images/gallery/707bc1b7-5602-4aec-81e1-8ecbf7b4b5a9.jpg",
  "/images/gallery/73407df1-94b3-4987-9819-b8cdcbc352c2.jpg",
  "/images/gallery/a03136d8-be12-48f3-8036-f2a3d44944ff.jpg",
  "/images/gallery/c3e4b959-b0b4-4a66-8525-d4fb906bfbfb.jpg",
  "/images/gallery/c8ae834b-644e-4a1a-b99f-282bf2ede783.jpg",
  "/images/gallery/eebad53c-958d-495e-90ae-fc5c92f68722.jpg",
];

export default function GalleryCarousel() {
  const [itemWidth, setItemWidth] = useState(320);

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setItemWidth(240);
      else if (window.innerWidth < 1024) setItemWidth(280);
      else setItemWidth(320);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const gap = 24; // 6 * 4px
  const visibleCount = 5;
  const singleSetWidth = galleryImages.length * (itemWidth + gap / galleryImages.length);
  const totalWidth = singleSetWidth * 2;

  return (
    <section className="py-8 sm:py-12 bg-dark-surface border-y border-line overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-4 sm:mb-6">
        <p className="text-center text-text-muted text-xs uppercase tracking-widest">
          Наши работы
        </p>
      </div>

      <div className="overflow-hidden">
        <div
          className="flex gap-1.5"
          style={{
            width: `${totalWidth}px`,
            animation: "gallery-scroll 80s linear infinite",
          }}
        >
          {[...galleryImages, ...galleryImages].map((src, i) => (
            <div
              key={i}
              className="flex-shrink-0 rounded-lg overflow-hidden border border-line"
              style={{ width: `${itemWidth}px` }}
            >
              <img
                src={src}
                alt="Проект"
                className="w-full h-48 sm:h-56 object-cover hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes gallery-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-${singleSetWidth}px); }
        }
      `}</style>
    </section>
  );
}
