# WiFiSpeedPro

A free, browser-based WiFi and internet speed test with a large library of
matching network tools — built to be simpler than the big speed-test sites,
in 24 languages plus Roman Urdu.

Maintained by Zaighum Ali Gilani (primary maintainer).

## What it does

- **Speed test** — download, upload, ping, jitter and loaded latency /
  bufferbloat, with per-second, peak and consistency readings. Results are
  measured live in the browser; nothing is faked.
- **Diagnostics** — WiFi Fault Doctor, room-by-room comparison, gaming /
  Zoom / streaming readiness estimates, ISP complaint-letter generator.
- **Network tools** — IP/ISP lookup, DNS tools, subnet and download-time
  calculators, WiFi QR generator, strong password generator, router-login
  directory, and hundreds more calculators and guides in a searchable
  tool library.
- **Smart Assistant** — a rule-based, on-device assistant (not cloud AI)
  that answers common WiFi questions in the visitor's language and asks
  permission before running tests or IP checks.
- **Privacy** — static site, no backend, no database, no accounts, no API
  keys. Tests run in the visitor's browser.

## Honest browser limits

A website cannot do everything a native app can, and this project says so
plainly instead of faking it:

- It cannot read WiFi signal strength (dBm), BSSID, link speed or nearby
  channels.
- It cannot scan the local network for connected devices.
- It cannot run true ICMP ping or traceroute — latency is measured with
  HTTPS/WebRTC timing and labelled as an estimate where appropriate.
- It cannot prove a site is down worldwide, or silently log into a router
  (192.168.1.1) or change router settings.
- Packet loss is reported as an estimate or "not measured", never a fake 0.

## How to run

No build step and no dependencies. Serve the folder with any static file
server, for example:

```sh
python3 -m http.server 8000
# then open http://localhost:8000
```

Opening `index.html` directly also works for most tools; a local server is
recommended so the manifest and asset paths behave like production.

Note: the PNG app icons / social image are not included in this repository
snapshot; the site runs without them.

## License

MIT — see [LICENSE](LICENSE).
