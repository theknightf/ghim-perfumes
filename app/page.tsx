import type { Metadata } from 'next';
import Link from 'next/link';
import { getProducts } from '@/lib/products';
import { formatPrice } from '@/lib/format';
import ProductImage from '@/components/ProductImage';
import { BRAND } from '@/lib/mock-data';
import AnnouncementBar from '@/components/AnnouncementBar';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import Stardust from '@/components/Stardust';
import SocialProof from '@/components/SocialProof';
import AddToCartMini from '@/components/AddToCartMini';

// Cache the storefront home page for 5 minutes (ISR) for fast repeat loads.
export const revalidate = 300;

export const metadata: Metadata = {
  title: 'GHIM | High-End Middle Eastern Fragrance House',
  description:
    'Luxury Middle Eastern fragrances composed for the hours between dusk and dawn.',
};

export default async function HomePage() {
  const products = await getProducts();

  const featured =
    products.find((p) => p.slug === 'luna-aurea') ?? products[0];
  const secondary = products.filter((p) => p.slug !== featured?.slug).slice(0, 2);

  const toCartItem = (p: (typeof products)[number]) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    price: p.price,
    compareAtPrice: p.compareAtPrice,
    currency: p.currency,
    image: p.images[0]?.url ?? '',
    size: p.size,
  });

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-on-background">
      <AnnouncementBar />
      <Header />

      <main>
        {/* Hero */}
        <header className="relative flex min-h-[700px] flex-col items-center justify-center overflow-hidden px-margin-mobile pb-20 pt-12 nocturnal-gradient md:px-margin-desktop">
          <div
            className="absolute inset-0 z-0 opacity-40 mix-blend-screen bg-cover bg-center"
            style={{ backgroundImage: `url('${BRAND.heroBackground}')` }}
          />
          <Stardust />

          <div className="relative z-10 mx-auto flex w-full max-w-container-max flex-col items-center gap-8 text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BRAND.logo}
              alt="GHIM logo"
              className="h-28 object-contain opacity-90 drop-shadow-2xl md:h-32"
            />
            <h1 className="font-display-lg text-display-lg-mobile leading-tight text-on-background md:text-display-lg">
              Feel the Clouds.
              <br />
              <span className="italic text-secondary">
                Live the Essence.
              </span>
            </h1>

            <div className="mt-4 flex w-full flex-col justify-center gap-8 px-4 md:flex-row md:gap-gutter">
              <Link
                href="/products?cat=her"
                className="group relative block aspect-[3/4] w-full overflow-hidden rounded-lg border border-secondary/30 transition-all duration-500 hover:border-secondary/60 md:aspect-[3/5] md:w-72 md:rounded-full md:h-96"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={BRAND.herImage}
                  alt="For Her collection"
                  className="absolute inset-0 h-full w-full object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                />
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-background via-transparent to-transparent" />
                <div className="glass-panel absolute bottom-0 left-0 z-20 flex w-full translate-y-2 flex-col items-center p-6 text-center transition-transform duration-300 group-hover:translate-y-0">
                  <span className="mb-2 font-label-caps text-label-caps uppercase tracking-[0.2em] text-secondary">
                    Collection
                  </span>
                  <h2 className="font-headline-lg text-on-background">
                    For Her
                  </h2>
                </div>
              </Link>

              <Link
                href="/products?cat=him"
                className="group relative block aspect-[3/4] w-full overflow-hidden rounded-lg border border-secondary/30 transition-all duration-500 hover:border-secondary/60 md:aspect-[3/5] md:w-72 md:rounded-full md:h-96"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={BRAND.himImage}
                  alt="For Him collection"
                  className="absolute inset-0 h-full w-full object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                />
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-background via-transparent to-transparent" />
                <div className="glass-panel absolute bottom-0 left-0 z-20 flex w-full translate-y-2 flex-col items-center p-6 text-center transition-transform duration-300 group-hover:translate-y-0">
                  <span className="mb-2 font-label-caps text-label-caps uppercase tracking-[0.2em] text-secondary">
                    Collection
                  </span>
                  <h2 className="font-headline-lg text-on-background">
                    For Him
                  </h2>
                </div>
              </Link>
            </div>
          </div>
        </header>

        {/* Promo banner */}
        <section className="relative overflow-hidden py-16 md:py-24">
          <div className="relative z-10 mx-auto max-w-container-max px-margin-mobile md:px-margin-desktop">
            <div className="glass-panel relative flex flex-col items-center overflow-hidden rounded-xl p-8 text-center md:p-16">
              <span className="pointer-events-none absolute -right-8 -top-8 rotate-[-15deg] text-[120px] text-secondary/10">
                🌙
              </span>
              <h3 className="mb-4 font-headline-lg text-secondary">
                Every Mood. Every Moment.
              </h3>
              <p className="mb-8 max-w-2xl font-body-lg text-on-surface-variant">
                Discover the layers of the night. Intricate notes crafted for
                those who embrace the mystery of dusk till dawn.
              </p>
              <Link
                href="/products"
                className="gold-glow rounded px-8 py-3 font-label-caps text-label-caps uppercase tracking-widest bg-secondary text-on-secondary transition-all hover:opacity-90"
              >
                Shop All Collection
              </Link>
            </div>
          </div>
        </section>

        {/* Signatures */}
        {featured && (
          <section className="mx-auto max-w-container-max px-margin-mobile py-12 md:px-margin-desktop">
            <div className="mb-8 flex items-end justify-between">
              <h2 className="font-headline-lg text-secondary">Signatures</h2>
              <Link
                href="/products"
                className="border-b border-on-surface-variant pb-1 font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant transition-colors hover:border-secondary hover:text-secondary"
              >
                View All
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-gutter md:grid-cols-12">
              <div className="group relative h-[420px] overflow-hidden rounded-lg border border-outline-variant/30 glass-panel md:col-span-8 md:h-[500px]">
                <ProductImage
                  src={featured.images[0]?.url}
                  alt={featured.images[0]?.alt ?? featured.name}
                  className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
                <div className="absolute bottom-0 left-0 flex w-full items-end justify-between p-8">
                  <div>
                    <span className="mb-4 inline-block rounded border border-tertiary/30 bg-tertiary/20 px-3 py-1 font-label-caps text-[10px] text-tertiary-fixed backdrop-blur-md">
                      {featured.concentration.toUpperCase()}
                    </span>
                    <h3 className="mb-2 font-headline-md text-on-background">
                      {featured.name}
                    </h3>
                    <p className="font-body-lg text-secondary">
                      {formatPrice(featured.price, featured.currency)}
                    </p>
                  </div>
                  <Link href={`/products/${featured.slug}`} className="shrink-0">
                    <AddToCartMini
                      item={toCartItem(featured)}
                      className="gold-glow flex h-12 w-12 items-center justify-center rounded-full border border-secondary text-secondary transition-all duration-300 hover:bg-secondary hover:text-on-secondary group-hover:scale-110"
                    />
                  </Link>
                </div>
              </div>

              <div className="flex flex-col gap-gutter md:col-span-4">
                {secondary.map((p) => (
                  <div
                    key={p.id}
                    className="group relative min-h-[200px] flex-1 overflow-hidden rounded-lg border border-outline-variant/30 glass-panel"
                  >
                    <ProductImage
                      src={p.images[0]?.url}
                      alt={p.images[0]?.alt ?? p.name}
                      className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-1000 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 flex w-full items-end justify-between p-6">
                      <div>
                        <h3 className="mb-1 font-headline-md text-lg text-on-background">
                          {p.name}
                        </h3>
                        <p className="font-body-md text-secondary">
                          {formatPrice(p.price, p.currency)}
                        </p>
                      </div>
                      <Link href={`/products/${p.slug}`} className="shrink-0">
                        <AddToCartMini
                          item={toCartItem(p)}
                          className="flex h-10 w-10 translate-y-2 items-center justify-center rounded-full border border-secondary text-secondary opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-secondary hover:text-on-secondary"
                        />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <SocialProof />
      </main>

      <Footer />
      <CartDrawer />
    </div>
  );
}