import type { Metadata } from 'next';
import CinematicFilm from '@/components/sections/CinematicFilm';
import CoreServices from '@/components/sections/CoreServices';
import GroupEcosystem from '@/components/sections/GroupEcosystem';
import { SelectedProjects, TestimonialBand, TrustedBrands } from '@/components/sections/HomeSections';
export const metadata: Metadata = { alternates: { canonical: '/' } };
export default function Home() {
  return <><CinematicFilm /><GroupEcosystem /><TrustedBrands /><CoreServices /><SelectedProjects /><TestimonialBand /></>;
}
