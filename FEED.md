# Daily feed contract
App reads `data/index.json` (stores + categories), then each store's `data/<store>.json`. Edit only the store files; the app updates on next open, no reinstall.

Store file: `{"store":"jumia","updated":"YYYY-MM-DD","items":[ ... ]}`

Item fields: `id` (unique), `title` (Arabic), `cat` (one of: electronics, home, fashion, beauty, kids, sports, grocery, other), `price` (number), `was` (old price or null), `disc` (percent or null), `cur` (optional, default "ج.م"; use "$" for global stores), `stars` (optional), `img` (https image URL), `link`.

Affiliate rules (enforced by the app): the "affiliate link" label shows only for Jumia links on jmia.io and Amazon links containing tag=egyptdeals0be-21. Noon, Temu, AliExpress links are plain (no commission claimed) until the program is joined; then set `"affiliate": true` for that store in index.json.
Aim for 30+ items per store, 5+ per category.
