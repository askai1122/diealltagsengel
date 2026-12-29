import { describe, expect, it } from "vitest";

import { img } from "@/lib/images";

describe("site media", () => {
  it("uses deployable URLs for authored images and video", () => {
    const authoredMedia = [
      img.hero,
      img.heroLoop,
      img.meal,
      img.hands,
      img.garden,
      img.room,
      img.reading,
      img.walk,
      img.handyman,
      img.park,
    ];

    for (const url of authoredMedia) {
      expect(url).not.toContain("/__l5e/assets-v1/");
    }
  });
});
