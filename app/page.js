import Hero from '../components/Hero';
import Services from '../components/Services';
import Products from '../components/Products';
import Portfolio from '../components/Portfolio';
import Pricing from '../components/Pricing';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <Products />
      <Portfolio />
      <Pricing />
      <Contact />

      {/* JSON-LD with breadcrumbs, specific to homepage */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Beranda', item: 'https://rainxstudio.com' },
              { '@type': 'ListItem', position: 2, name: 'Layanan', item: 'https://rainxstudio.com/#services' },
              { '@type': 'ListItem', position: 3, name: 'Produk', item: 'https://rainxstudio.com/#products' },
              { '@type': 'ListItem', position: 4, name: 'Kontak', item: 'https://rainxstudio.com/#contact' },
            ],
          }),
        }}
      />
    </main>
  );
}
