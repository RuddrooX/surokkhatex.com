# SurokkhaTEX website

Static site (HTML, CSS, JavaScript). No build step. Works on GitHub Pages or Vercel.

## 1. Put it on GitHub and Vercel
1. Create a new GitHub repository and upload every file in this folder (keep the folders `assets`, `videos`, `apps-script`).
2. On vercel.com: **Add New > Project**, pick the repository, leave all settings as they are, press **Deploy**.
   (Or GitHub Pages: repository **Settings > Pages > Deploy from branch > main / root**.)

## 2. Turn on real pre-orders (Google Sheet, free)
1. Create a Google Sheet named "SurokkhaTEX Orders".
2. **Extensions > Apps Script**, delete the sample code, paste `apps-script/Code.gs`, save.
3. **Deploy > New deployment > Web app**. Execute as: **Me**. Who has access: **Anyone**. Deploy and copy the URL.
4. Paste the URL into `config.js` as `ordersEndpoint: "https://script.google.com/macros/s/.../exec"`. Commit; Vercel redeploys.

Every pre-order (individuals and hospitals) lands in the **Preorders** tab, with a Buyer column (B2C / B2B), with a **Verified** column set to `NO`.
Check the TrxID in your bKash merchant app (or confirm a cash order by phone), then type `YES`.
The counter on the website counts **only verified orders**, so it always shows real numbers.

## 3. Pre-order & waitlist list
The list, charts and totals come from `data.js` (made from your spreadsheet). To update, edit `data.js` or send the new sheet to rebuild it.
Names show as "Rafio T." by default; set `showFullNames: true` in `config.js` for full names.
New verified website orders (from the Google Sheet) are added on top automatically.

## 3a. Supporters wall (website orders)
Buyers can tick "Show my first name on the supporters wall". Once you mark their order Verified = YES, their first name, type (Doctor, Nurse, Medical student, hospital name) and items appear on the site. Nothing appears without a real, verified order.

## 3b. Doctor videos
The four doctor videos and the story video are already in ``. To add more, put the file in `` (keep each under 25 MB) and write the file name in `config.js`,
or upload to YouTube (unlisted is fine) and paste the link. Add a `quote` only with the doctor's exact words and permission.

## 4. Change prices or products
Edit `config.js`. Prices: head mask Tk 20, handkerchief Tk 30, combo Tk 45, gown Tk 450, bed-sheet Tk 550, curtain Tk 1,250, starter kit Tk 1,800 per bed.

## 5. Certificates
When a report arrives, put the scan in `` (JPG or PNG), then in `config.js` set that certificate's `img` to the path and `status` to `"Received"`.

## Notes
- bKash: buyers pay to the merchant number with **Payment** and enter their TrxID. Verify each one before marking `YES`.
- Do not state a germ-kill result until the certified lab report is in.
