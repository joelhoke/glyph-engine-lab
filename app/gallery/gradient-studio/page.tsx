import type { Metadata } from 'next';
import GradientPlayground from '../../../components/gallery/gradient-studio/GradientPlayground';

export const metadata: Metadata = {
  title: 'Gradient Studio — interactive playground',
  description: 'Stir a field of color and create living gradients.',
  alternates: { canonical: '/gallery/gradient-studio' },
  openGraph: { url: '/gallery/gradient-studio' },
};

export default function Page() { return <GradientPlayground /> }
