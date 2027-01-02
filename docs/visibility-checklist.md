# Visibility checklist for Sergio

Do these in order. Use the same name and description everywhere.

## Name and description to paste

- **Name:** Serma Web Design
- **Also known as:** Serma, SermaWebDesign
- **Website:** https://sermawebdesign.com
- **Phone:** (512) 774-0374
- **Email:** serma.support@gmail.com
- **Area:** Austin and Central Texas. Service-area business. Do **not** show a home address.
- **Languages:** English and Spanish
- **Short description:** Serma builds websites and runs follow-up for local service businesses in Austin and Central Texas: Google Maps, missed-call texts, reviews, reminders, offers and rewards. English and Spanish. You see the finished site before you pay. Plans from $149 a month.
- **Categories:** Website designer; Marketing agency; Internet marketing service

TODO(owner): confirm the public business name, phone and service area before you publish any listing.

## 1. Google Business Profile (first)

1. Go to https://business.google.com and create or claim the listing.
2. Choose a **service-area business**. Hide the street address.
3. Set the service area to Austin and the Central Texas cities you actually serve.
4. Add the phone, website, hours, services and photos of real work (with permission).
5. Verify the listing the way Google offers (phone, email, video or postcard).
6. After it is live, paste the profile URL into Search Console if asked, and send the URL to whoever maintains the site so it can go in structured data (`sameAs`).

## 2. Google Search Console

Best fit for this Netlify site: **HTML file** or **DNS**.

**HTML file**
1. Open https://search.google.com/search-console and add a URL-prefix property for `https://sermawebdesign.com`.
2. Choose HTML file verification. Download the file Google gives you (`google….html`).
3. Put that file in the site repo under `public/` and deploy `main` (or ask for that one-file change).
4. Click Verify.
5. Open Sitemaps and submit `https://sermawebdesign.com/sitemap.xml`.

**DNS (if you control the domain DNS)**
1. Add a Domain property for `sermawebdesign.com`.
2. Copy the TXT record Google shows.
3. Add that TXT record at the DNS host, wait, then Verify.
4. Submit `https://sermawebdesign.com/sitemap.xml`.

## 3. Bing Webmaster Tools and Bing Places

1. Open https://www.bing.com/webmasters and sign in.
2. Import the site from Google Search Console if that option is offered. Otherwise add `https://sermawebdesign.com` and verify with the XML file, meta tag or DNS, same idea as Google. For a file, put it in `public/` and deploy.
3. Submit `https://sermawebdesign.com/sitemap.xml`.
4. Create or claim Bing Places at https://www.bingplaces.com with the same name, phone, website and service area. Hide the home address.

## 4. Apple Business Connect

1. Go to https://businessconnect.apple.com
2. Add Serma as a service-area business. Hide the home address.
3. Use the same name, phone, website, categories and description.

## 5. Reviews

Ask real clients after a finished site or a good month of service. Send your Google review link. Ask every client, not only the happiest. Do not buy reviews or write them yourself. Reply to every review.

## 6. Other listings (same name, phone, website, description)

- LinkedIn company page
- Facebook page and Instagram profile
- Yelp
- BBB
- Clutch, UpCity, DesignRush
- Austin Chamber, Hispanic chamber if you join, and other local Austin directories you actually want to keep updated

Skip any directory you will not maintain. A wrong phone number hurts more than a missing listing.

## 7. After listings exist

Send the live profile URLs so they can be added to the site as `sameAs`. Until then those fields stay empty on purpose.
