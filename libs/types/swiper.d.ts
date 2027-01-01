// swiper@8 omits its root types from package.json "exports", so TypeScript
// cannot resolve them with moduleResolution "bundler". Not needed in swiper 9+.
declare module "swiper" {
    import type { SwiperModule } from "swiper/types";

    export const Navigation: SwiperModule;
    export const Pagination: SwiperModule;
}
