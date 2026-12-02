# Apps Script deployment: archive

The Egypt Deals Guide app posts its support form and its anonymous usage events to a Google
Apps Script web app. This folder keeps what we know about that deployment so it can be rebuilt
if the script or the Google account is ever lost.

## Deployment

```
https://script.google.com/macros/s/AKfycbx-NS2SRRwYbIjAw2B5QVmpTfppWTbO4QSMxIyMgZLMZpBklaHGQePnxhmunWgINFbJ/exec
```

The app reads it from `data/index.json` → `support.endpoint`. Nothing else in the app hardcodes it.

## What the client sends

`app.js` → `post()` uses `fetch(endpoint, {method:'POST', mode:'no-cors', headers:{'Content-Type':'text/plain'}, body: JSON.stringify(payload)})`.
No response is read, so the app cannot tell whether a report actually landed. A health probe
(`alive()`) now runs first and blocks the "sent" message when the deployment does not answer.

Report (support form):

```json
{"kind":"report","type":"bug|idea|other","name":"...","contact":"...","message":"...","ref":"...","ua":"..."}
```

Event (analytics, fired from `track()` via `navigator.sendBeacon`):

```json
{"kind":"event","event":"fav|share_app|coupon_copy|...","id":"<deal id or empty>"}
```

## What the deployment answers

Probed 2 December 2026, 8:07 EET, from outside the app:

| Call | Result |
| --- | --- |
| `GET /exec` | `302` → `script.googleusercontent.com/...` → `200`, `text/plain`, body `ok` |
| `POST /exec` (text/plain JSON) | `302`, no body (the client never follows or reads it) |
| Response headers | `access-control-allow-origin: *` on both hops, so a browser can read `ok` |

`GET` returning `ok` is the health check: a deleted or wrong deployment ID answers `404` instead.

## What is not archived

The script source. It is not in this repository, and it is not reachable with the Google scopes
this account has connected: a Drive search for `application/vnd.google-apps.script` in
`inmu175@gmail.com` returns nothing, so the project is most likely bound to a spreadsheet
(`Egypt Deals - Deals Sheet`) or otherwise not exposed to the Drive API.

To pull the real source either:

- grant `https://www.googleapis.com/auth/script.projects` and call
  `script.googleapis.com/v1/projects/{scriptId}/content`, or
- open the project at script.google.com in a signed-in browser and copy `Code.gs` and
  `appsscript.json` here.

`Code.gs` in this folder is a **reconstruction** written from the client's payloads, not the
original. It is a restore path, not a backup.

## Restore

1. New Apps Script project, paste `Code.gs`.
2. Set `SHEET_ID` (the spreadsheet that should collect reports) and `NOTIFY_EMAIL` in the script
   properties.
3. Deploy → Web app → execute as *me*, access *anyone*.
4. Put the new `/exec` URL into `data/index.json` → `support.endpoint` and publish.
5. `GET` the URL: it must answer `ok` before the support form will send again.
