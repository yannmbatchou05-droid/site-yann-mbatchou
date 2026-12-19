import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds, and emits static per-route HTML snapshots for SEO crawlers.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }

          const distIndex = path.resolve(distDir, 'index.html');
          if (fs.existsSync(distIndex)) {
            const baseHtml = fs.readFileSync(distIndex, 'utf8');
            const seoRoutes = [
              {
                slug: 'services',
                title: 'Services – Yann Mbatchou | Expert Marketing Digital, IA &amp; Chef de projet digital',
                description:
                  'Découvrez les 9 services de Yann Mbatchou : stratégie digitale, publicité, branding, contenu, automatisation web, réseaux sociaux et gestion de projets digitaux.',
              },
              {
                slug: 'experiences',
                title: 'Expériences LinkedIn – Yann Mbatchou | Formateur en Marketing Digital et IA',
                description:
                  'Parcours professionnel de Yann Mbatchou : formateur en marketing digital et IA, chef de projet digital, directeur artistique et stratège.',
              },
              {
                slug: 'showreel',
                title: 'Showreel &amp; Carte 3D – Yann Mbatchou | Branding &amp; Motion Design',
                description:
                  'Découvrez la carte de visite interactive 3D et le showreel motion design de Yann Mbatchou, expert digital et branding.',
              },
              {
                slug: 'methode',
                title: 'Méthode – Yann Mbatchou | Stratégie, Identité &amp; Automatisation IA',
                description:
                  'Méthodologie en 3 étapes de Yann Mbatchou : diagnostic stratégique, contenu magnétique et déploiement automatisé par l’IA.',
              },
              {
                slug: 'blog',
                title: 'Blog &amp; Réalisations Clients – Yann Mbatchou | SEO &amp; Marketing Digital',
                description:
                  'Études de cas réelles et résultats des meilleures entreprises accompagnées.',
              },
              {
                slug: 'blog/cabinet-avocats-rodrigue-njike-yaounde',
                title:
                  'Réalisation SEO : Cabinet d’Avocats Rodrigue NJIKE (Top 3 « avocats à Yaoundé ») | Yann Mbatchou',
                description:
                  'Étude de cas complète : création de cabinetrodriguenjike.com, fiche Google Business et référencement local à Yaoundé (RGG3+JF5, Yaoundé). Classé dans le Top 3 sur « avocats à Yaoundé ».',
                image:
                  'https://yannmbatchou.site/assets/blog/cabinet-rodrigue-njike-cour-supreme-yaounde.jpg',
              },
              {
                slug: 'blog/tchoupson-cameroun-materiel-electrique-cameroun',
                title:
                  'Réalisation Web &amp; SEO : Tchoupson Cameroun (Top 10 matériel &amp; appareillage électrique) | Yann Mbatchou',
                description:
                  'Étude de cas Tchoupson Cameroun : avant sans site web ni fiche Google Business, propulsée dans le Top 10 des entreprises de vente et fourniture de matériel et appareillages électriques grâce à tchoupsoncameroun.com.',
                image:
                  'https://yannmbatchou.site/assets/blog/tchoupson-cameroun-appareillage-electrique.jpg',
              },
              {
                slug: 'blog/soie-originale-marketing-digital-ia-reseaux-sociaux',
                title:
                  'Réalisation Marketing Digital &amp; IA : Soie Originale (SEO, Google Business &amp; Réseaux Sociaux) | Yann Mbatchou',
                description:
                  'Accompagnement complet pour Soie Originale à Douala : coffrets cadeaux premium (foulard, lunettes, broche), formateur personnel du PDG en marketing digital et IA, co-responsable SEO et réseaux sociaux (Instagram, TikTok, Facebook).',
                image: 'https://yannmbatchou.site/assets/aistudio/image_175f0592.png',
              },
              {
                slug: 'contact',
                title: 'Contact WhatsApp – Yann Mbatchou | Chef de projet digital &amp; Formateur IA',
                description:
                  'Contactez Yann Mbatchou directement sur WhatsApp pour vos projets digitaux, stratégies marketing ou formations en IA au Cameroun et à l’international.',
              },
            ];

            for (const route of seoRoutes) {
              const routeUrl = `https://yannmbatchou.site/${route.slug}`;
              let routeHtml = baseHtml
                .replace(/<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`)
                .replace(
                  /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
                  `<meta name="description" content="${route.description}" />`
                )
                .replace(
                  /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
                  `<link rel="canonical" href="${routeUrl}" />`
                )
                .replace(
                  /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
                  `<meta property="og:url" content="${routeUrl}" />`
                )
                .replace(
                  /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
                  `<meta property="og:title" content="${route.title}" />`
                )
                .replace(
                  /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
                  `<meta property="og:description" content="${route.description}" />`
                );

              if ('image' in route && route.image) {
                routeHtml = routeHtml
                  .replace(
                    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
                    `<meta property="og:image" content="${route.image}" />`
                  )
                  .replace(
                    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
                    `<meta name="twitter:image" content="${route.image}" />`
                  );
              }

              const routeDir = path.resolve(distDir, route.slug);
              fs.mkdirSync(routeDir, {recursive: true});
              fs.writeFileSync(path.resolve(routeDir, 'index.html'), routeHtml, 'utf8');
            }
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
