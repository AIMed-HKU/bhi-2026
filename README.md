# BHI 2026 · Hands-on Demos

**Multimodal Generative AI for Biomedical Imaging: From GANs to Agentic Workflows**

Student-facing tutorial hub for AIMed-HKU. Intended GitHub Pages URL:

https://aimed-hku.github.io/bhi-2026/

## Contents

- **Demo 1:** Generation with VAEs and GANs — BloodMNIST, reconstruction, generation, and mode collapse.
- **Demo 2:** Reserved; no notebook link yet.
- **Demo 3:** Multimodal Medical Agent.

The page contains three demo entries and a copy-link button. Demo 1 and Demo 3 each display a QR code inside their card, linking directly to the corresponding Colab notebook. Demo 2 displays “QR code coming soon” until its notebook is available. The same QR images are available for presentation slides as `Demo-1-QR.png` / `.svg` and `Demo-3-QR.png` / `.svg`. The website uses no analytics, remote fonts, or external JavaScript. Notebook weights remain in the course's existing Drive resources; this repository only hosts the entry page.

## Update links

Edit `config.js`. To activate Demo 2, fill in its title, description, tags, note, and HTTPS URL, generate its QR image and set `qrImage` to the image filename, then set `available: true`. The hub URL remains unchanged. Regenerate a demo QR image if its Colab URL changes.

## Publish with GitHub Pages

Use the public `AIMed-HKU/bhi-2026` repository. In **Settings → Pages**, select **Deploy from a branch**, **main**, **/(root)**, then Save. All website files belong at the repository root. No build or GitHub Actions secrets are required.

## Local preview

Run `python -m http.server 8766 --bind 127.0.0.1` in this directory and visit http://127.0.0.1:8766/. The standalone QR files point directly to each corresponding Colab notebook, not to this website.

The header logo is the AIMed-HKU organization avatar from https://github.com/AIMed-HKU, used for this organization’s tutorial page.

The QR files were generated with qrcode-generator 1.4.4 by Kazuhiko Arase (MIT). The library is only used offline for artifact generation; the website does not load it. Its license is included in `LICENSE-THIRD-PARTY.txt`.
