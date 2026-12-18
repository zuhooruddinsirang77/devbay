import type { Metadata } from 'next';
import HeroSlider from '@/components/sections/HeroSlider';
import CoreServices from '@/components/sections/CoreServices';
import GroupEcosystem from '@/components/sections/GroupEcosystem';
import { SelectedProjects, TestimonialBand, TrustedBrands } from '@/components/sections/HomeSections';
export const metadata: Metadata = { alternates: { canonical: '/' } };
export default function Home() {
  return <><HeroSlider /><GroupEcosystem /><TrustedBrands /><CoreServices /><SelectedProjects /><TestimonialBand /></>;
}
