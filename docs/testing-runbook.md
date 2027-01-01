# Heritage at Stonebridge testing runbook

Repo-local recipes for smoke and regression checks. Newest notes are appended under each feature.

## Office map embed

**What:** Google Map iframes on the homepage contact strip and footer.

**How to test:**
1. Build the static site and serve `dist/client`.
2. Open `/` and scroll to the contact strip map, then the footer map.
3. Confirm both iframes use `https://maps.google.com/maps?cid=2757819091577376149&z=16&output=embed`.
4. Confirm the pin label is `Heritage Stonebridge | Homes By Dr. Jan Duffy` and nearby streets include Heritage Bend, Woodburn, and Belleforte.

**Safe actions:** Load the public pages and inspect iframe `src` values.

**Destructive actions:** None.

**Setup / seed requirements:** None. The embed is keyless and uses the Google Business Profile CID.

**Cleanup steps:** None.

**Verification commands:**
```bash
python3 - <<'PY'
from pathlib import Path
html = Path("dist/client/index.html").read_text()
assert "cid=2757819091577376149" in html
assert "place_id:" not in html
print("map embed ok")
PY
```
Expected: `map embed ok`. A browser screenshot should show the GBP pin, not a world map. Footer iframe height should be at least 200px (`h-56` is 224px).

## Heritage street listings

**What:** Listing cards labeled as Heritage at Stonebridge homes on `/`, `/buy-heritage-at-stonebridge`, `/heritage-at-stonebridge-homes-for-sale`, `/real-estate`, and other `InnerGuidePage` routes with listings enabled.

**How to test:**
1. Confirm the built HTML already contains Heritage listing cards. The static build fetches RealScout during SSG, then the browser refreshes the same search.
2. Confirm cards show Heritage streets such as Belleforte, Allister Fields, Tony Willis, or Heritage Heights when those homes are For Sale.
3. Confirm office-wide addresses such as Henderson or Utah do not appear in that section.
4. Open a card and confirm the RealScout listing URL returns 200.
5. Confirm the GLVAR disclaimer is visible under the cards.

**Safe actions:** Read-only page loads and RealScout listing clicks.

**Destructive actions:** None.

**Setup / seed requirements:** Network access to `https://drjanduffy.realscout.com/graphql-homebuyer`. Production CSP `connect-src` must include `https://drjanduffy.realscout.com`.

**Cleanup steps:** None.

**Verification commands:**
```bash
curl -sS -X POST "https://drjanduffy.realscout.com/graphql-homebuyer" \
  -H "Content-Type: application/json" \
  --data '{"operationName":"ListingSearch","variables":{"data":{"sort":"NEWEST","ne_lat":36.172,"ne_lon":-115.368,"sw_lat":36.15,"sw_lon":-115.388,"for_sale":true,"for_rent":false,"coming_soon":true,"property_types":["SFR"]}},"query":"query ListingSearch($data: MapSearchInput!) { current_user { basic_search(map_arguments: $data) { listings { address display_price } } } }"}'
```
Expected: JSON with `data.current_user.basic_search.listings`. Filter addresses with the Heritage street patterns in `src/config/community.ts`. ZIP 89138 alone is not enough; Sky Bluff Court and Besame Court are outside the gates.

```bash
python3 - <<'PY'
from pathlib import Path
html = Path("dist/client/index.html").read_text()
assert "Belleforte" in html or "No Heritage at Stonebridge homes" in html
assert "36.1582496" in html
assert "-115.3784089" in html
print("ssr listings and geo ok")
PY
```
Expected: `ssr listings and geo ok`. Schema geo must match the Google Maps CID pin, not the old `36.1716,-115.3384` point.

## Seller titles and market FAQ copy

**What:** `/home-selling-guide`, `/sell-heritage-at-stonebridge`, `/market-analysis`, `/market-reports`.

**How to test:**
1. Confirm `/home-selling-guide` title is `Heritage at Stonebridge Home Selling Guide | Dr. Jan Duffy`.
2. Confirm `/sell-heritage-at-stonebridge` title remains `Sell a Home in Heritage at Stonebridge | Dr. Jan Duffy`.
3. Confirm visible FAQ answers on the selling guide and market pages do not contain `UNKNOWN`.

**Safe actions:** Read page titles and FAQ text.

**Destructive actions:** None.

**Setup / seed requirements:** Built `dist/client` or the production site.

**Cleanup steps:** None.

**Verification commands:**
```bash
python3 - <<'PY'
from pathlib import Path
import re
guide = Path("dist/client/home-selling-guide/index.html").read_text()
sell = Path("dist/client/sell-heritage-at-stonebridge/index.html").read_text()
assert "Heritage at Stonebridge Home Selling Guide | Dr. Jan Duffy" in guide
assert "Sell a Home in Heritage at Stonebridge | Dr. Jan Duffy" in sell
for page in ["home-selling-guide", "market-analysis", "market-reports"]:
    html = Path(f"dist/client/{page}/index.html").read_text()
    assert "UNKNOWN" not in html, page
print("titles and FAQ copy ok")
PY
```
Expected: `titles and FAQ copy ok`.
