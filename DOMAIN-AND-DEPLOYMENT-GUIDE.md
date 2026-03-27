# Domain Name & Deployment — Complete Guide

## Context
The B FIT Gym website is built and ready. The user needs to understand how domain names work, where to buy one, pricing, and how to connect it to a deployed site. This is a knowledge/guidance plan, not a code task.

---

## How Domain Names Work (Simple Explanation)

A **domain name** is just a human-readable address (like `bfitgymmysore.com`) that points to the server where your website files live.

```
You buy: bfitgymmysore.com  (from a registrar)
You host: website files      (on Netlify/Vercel/GitHub Pages — free)
You connect: domain → host   (change DNS settings)

User types bfitgymmysore.com → DNS finds Netlify → Netlify serves your site
```

**Domain ≠ Hosting.** You buy them separately.
- **Domain**: Yearly rental (~₹500–900/year for `.com`)
- **Hosting**: Where files live (Netlify/Vercel = FREE for static sites like yours)

---

## Where to Buy a Domain (India-friendly options)

### Recommended: Namecheap or Cloudflare
| Provider | .com Price (1st year) | Renewal Price | Why Choose |
|----------|----------------------|---------------|------------|
| **Cloudflare Registrar** | ~₹750/year (~$9) | Same price (no markup) | Cheapest renewals, no upselling, includes free DNS & SSL |
| **Namecheap** | ~₹500–700/year (~$6-8) | ~₹900/year (~$11) | Cheap first year, good UI, free WhoisGuard privacy |
| **GoDaddy** | ~₹100–500 first year | ~₹1,200+/year (~$15+) | Looks cheap but expensive renewals, lots of upselling — NOT recommended |
| **Hostinger** | ~₹250 first year | ~₹1,000/year | Cheap entry, decent UI |
| **BigRock** (Indian) | ~₹399 first year | ~₹899/year | Indian company, INR billing, local support |

**Best overall: Cloudflare** — same price every year, no surprise renewal hikes.

### Domain Name Suggestions for B FIT
- `bfitgymmysore.com` (ideal)
- `bfitgym.in` (cheaper, India-specific — ~₹300-500/year)
- `bfitmysore.com`
- `bfitfitness.in`

### How to Check If a Domain is Available
1. Go to https://www.namecheap.com or https://www.cloudflare.com/products/registrar/
2. Type your desired domain name in the search bar
3. It will show if it's available and the price

---

## Step-by-Step: Buy Domain + Deploy

### Step 1: Deploy on Netlify First (FREE, 5 min)
Do this BEFORE buying a domain so you have a working site to point to.

1. Go to https://app.netlify.com → Sign up (free) with GitHub or email
2. Click "Add new site" → "Deploy manually"
3. Drag your `Bfit` folder into the upload area
4. Wait ~10 seconds → you get a URL like `silly-name-123.netlify.app`
5. Test it — your site is now live on the internet!

**Optional**: Click "Site settings" → "Change site name" → set it to `bfitgymmysore` → you get `bfitgymmysore.netlify.app` (free, no domain needed)

### Step 2: Buy a Domain (example using Cloudflare)

1. Go to https://dash.cloudflare.com → Create free account
2. Go to "Domain Registration" → "Register Domain"
3. Search for `bfitgymmysore.com`
4. If available → Add to cart → Pay (~₹750/year, card/PayPal)
5. Domain is now yours for 1 year (auto-renews)

### Step 3: Connect Domain to Netlify

**Option A: Using Netlify DNS (simpler)**
1. In Netlify → Your site → "Domain settings" → "Add custom domain"
2. Type `bfitgymmysore.com` → Verify
3. Netlify will say "Set up Netlify DNS" → Click it
4. Netlify gives you 4 nameservers like:
   ```
   dns1.p07.nsone.net
   dns2.p07.nsone.net
   dns3.p07.nsone.net
   dns4.p07.nsone.net
   ```
5. Go to your domain registrar (Cloudflare/Namecheap) → DNS settings
6. Change nameservers to the 4 Netlify gave you
7. Wait 10-30 minutes for DNS propagation
8. Done! `bfitgymmysore.com` now shows your site
9. Netlify automatically gives you **free SSL** (https://) — no setup needed

**Option B: Using Cloudflare DNS (better performance)**
1. In Cloudflare dashboard → Select your domain → DNS tab
2. Add a CNAME record:
   - Name: `@` (or `bfitgymmysore.com`)
   - Target: `silly-name-123.netlify.app` (your Netlify URL)
   - Proxy: ON (orange cloud)
3. Add another CNAME:
   - Name: `www`
   - Target: `silly-name-123.netlify.app`
   - Proxy: ON
4. In Netlify → Domain settings → Add `bfitgymmysore.com` as custom domain
5. Wait 10-30 minutes → Done!

### Step 4: After Connecting Domain
1. Update the `"url"` field in the JSON-LD schema in `index.html` to your new domain
2. Update `og:image` to use full URL: `https://bfitgymmysore.com/Bfit_logo.jpg`
3. Add `<link rel="canonical" href="https://bfitgymmysore.com/">` to `<head>`
4. Re-deploy on Netlify (drag folder again, or use CLI)

---

## Pricing Summary for the Gym Owner

| Item | Cost | Frequency |
|------|------|-----------|
| Website development (your fee) | ₹5,000–10,000 | One-time |
| Domain name (.com) | ₹500–900 | Per year |
| Hosting (Netlify) | ₹0 (FREE) | Forever |
| SSL certificate (https) | ₹0 (FREE via Netlify/Cloudflare) | Forever |
| Your maintenance fee | ₹500–1,000 | Per month (optional) |
| **Total first year** | **~₹6,000–11,000** | |
| **Total recurring** | **~₹500–900/year** (just domain) | + optional maintenance |

**Key selling point to the gym owner**: "After the initial setup, your website costs less than ₹75/month to keep running — cheaper than a single day's newspaper ad."

---

## Important Notes

- **SSL (https://)**: Both Netlify and Cloudflare give this FREE. Never pay for SSL.
- **Don't buy hosting from GoDaddy/Hostinger**: For a static site like this, Netlify is free and faster. Paid hosting is only needed for sites with databases/backends.
- **Domain privacy (WHOIS)**: Namecheap includes free privacy. Cloudflare includes it by default. This hides your personal info from public WHOIS lookups.
- **Auto-renewal**: Enable it so you don't accidentally lose the domain.
- **To update the site**: Just drag the updated folder to Netlify again, or connect a GitHub repo for automatic deploys on every push.

---

## Verification
After deployment + domain connection:
- [ ] Visit `https://bfitgymmysore.com` — site loads
- [ ] Visit `https://www.bfitgymmysore.com` — redirects to main domain
- [ ] Check for padlock icon (SSL working)
- [ ] Share link on WhatsApp — preview shows B FIT logo + description (Open Graph working)
- [ ] Google "site:bfitgymmysore.com" after a few days — confirms Google indexed it
- [ ] Run Lighthouse audit in Chrome DevTools — aim for 90+ SEO score
