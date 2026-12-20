# Dutch WordPress & WooCommerce Hosting Readiness Checker & PHP-Worker Calculator

A free, zero-dependency, client-side utility (Dutch & English) for sizing WordPress and WooCommerce hosting resources and verifying Internet.nl (100%) and AVG/GDPR EU-hosting compliance.

**Live tool:** https://abdulaltawekji97.github.io/nl-wordpress-hosting-readiness/

## Features

- **Bilingual UI (NL / EN):** Instant switch between Dutch and English.
- **PHP-Worker & Server Sizing Calculator:** Models peak uncached request concurrency (using Little's Law plus headroom buffer) for brochure sites, blogs, WooCommerce shops, and LMS/membership sites. Estimates:
  - Recommended PHP workers (minimum and safe peak)
  - PHP `memory_limit` and worker memory pool
  - Database & Redis object cache memory
  - Total server RAM, vCPU cores, and NVMe storage estimate
  - Practical bottleneck warnings (e.g., high plugin count without object cache, CPU saturation when workers exceed cores)
  - Copy-ready sizing specification summary
- **Internet.nl & AVG/GDPR Readiness Checklist:** Interactive 18-point checklist saved in `localStorage` across:
  1. Domain & Web Security (DNSSEC, IPv6, HTTPS/HSTS, TLS 1.2/1.3, security headers, `security.txt`)
  2. Email Security (SPF, 2048-bit DKIM, DMARC, STARTTLS/DANE, MTA-STS/TLS-RPT)
  3. AVG/GDPR & Dutch Hosting Sovereignty (EU datacenter location, DPA/verwerkersovereenkomst, daily off-site EU backups, staging with `blog_public=0`, supported PHP 8.2/8.3+, OpCache/Redis)
- **Starter DNS & `security.txt` Generator:** Enter your domain and contact email to generate clean starter SPF, DMARC, CAA, and `security.txt` records ready to review before publishing.

## Usage

Open the live GitHub Pages URL above, or clone this repository and open `index.html` directly in any browser. No build step, backend, or external CDN is required.

```bash
git clone https://github.com/abdulaltawekji97/nl-wordpress-hosting-readiness.git
cd nl-wordpress-hosting-readiness
# Open index.html directly in your browser
```

## Credits

Maintained as an open-source utility by [Heijsen](https://heijsen.nl), Dutch managed WordPress and WooCommerce hosting with direct support.

## License

MIT License. See [LICENSE](LICENSE).
