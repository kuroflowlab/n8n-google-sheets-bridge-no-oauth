# n8n to Google Sheets Bridge (No OAuth Setup)

Connect a self-hosted local **n8n** workflow to **Google Sheets** in about 3 minutes using a lightweight **Google Apps Script (GAS)** Web App endpoint—without configuring Google Cloud Console projects, OAuth consent screens, or expiring refresh tokens.

Tested on **Windows 11 / Local n8n v2.x / Google Apps Script**. Built as a clean, reproducible baseline for solo builders and automation operators.

---

## Who This Is For (and Not For)

- **Best fit:** Solo builders, operators, and indie makers running self-hosted n8n who want a low-maintenance logging bridge to Google Sheets with minimal setup overhead.
- **Not a fit:** High-frequency, concurrent enterprise pipelines (Google Apps Script enforces daily execution and URL fetch quotas) or organizations requiring centralized IAM/OAuth audit trails.

---

## Architecture

    Local n8n (HTTP Request POST)
      -> Google Apps Script Web App (shared passphrase verification)
        -> Google Sheets (append structured row + return JSON status)

---

## Quick Start (3-Minute Setup)

Download the ready-to-import `Code.gs` and `bridge_starter.json` files from the starter kit below, then follow these steps:

1. Get the free starter kit from [KuroFlowLab Starter Kit on Gumroad](https://kuroflowlab.gumroad.com/l/n8n-sheets-bridge?utm_source=github&utm_medium=readme&utm_campaign=repo_p01_bridge&utm_content=free_starter).
2. Create a target Google Sheet and open **Extensions -> Apps Script**.
3. Paste `Code.gs` into the editor, replace the sample passphrase with your own strong string, and save.
4. Click **Deploy -> New deployment -> Web app** (Execute as: **Me**, Who has access: **Anyone**), then copy the generated Web App `/exec` URL.
5. Import `bridge_starter.json` into your local n8n instance and enter your Web App URL and passphrase in the **HTTP Request** node.
6. Run a single manual test execution in n8n.

### Sample Test Payload

Send a standard JSON body from your n8n HTTP Request node to verify connectivity:

    {
      "passphrase": "YOUR_SHARED_PASSPHRASE",
      "item_id": "TEST-001",
      "title": "Bridge connectivity check",
      "status": "PENDING"
    }

**Expected verification:** The HTTP Request node returns `200 OK` with a JSON success response, and a new row appears at the bottom of your target Google Sheet.

---

## Moving From Prototype to Daily Operations

Logging the first row takes minutes. Running unattended workflows every day introduces operational risks—duplicate dispatches, unreviewed publishing, and silent node failures.

Compare the free starter bridge against the full production baseline:

| Operational Need | Free Starter Bridge (`AF-P01-FREE`) | KuroFlow Command Center (`AF-P01-PRO`) |
| :--- | :--- | :--- |
| **No-OAuth n8n -> Sheets Logging** | Included (`Code.gs` + `bridge_starter.json`) | Included (`Code_Pro.gs` v1.0.1 + format inheritance) |
| **1-Click Human Approval Gate** | Manual sheet edits required | Built-in `PENDING -> APPROVED` queue (`01_enqueue_item.json`) |
| **Duplicate Dispatch Protection** | Build your own lock logic | Pre-built status lock to prevent double posting |
| **Error Shield & Auto-Halt Logging** | Manual inspection in n8n | Included (`02_approved_dispatcher_with_error_shield.json`) |
| **Live KPI & Status Dashboard** | None | Forced-copy dashboard sheet (`/copy` link) |
| **Estimated Setup Time Saved** | Baseline (~3 min setup) | Saves ~3-4 hours of custom guardrail wiring |
| **Price** | **$0+ (Pay What You Want)** | **$14 one-time** |

### Get the Ready-to-Import Kits

- **Start Free ($0+):** [Zero-Cost n8n to Google Sheets Bridge](https://kuroflowlab.gumroad.com/l/n8n-sheets-bridge?utm_source=github&utm_medium=readme&utm_campaign=repo_p01_bridge&utm_content=free_starter) — import as a ready-to-customize template (`Code.gs`, `bridge_starter.json`, and 3-minute setup guide).
- **Skip the Guardrail Build ($14):** [KuroFlow Command Center](https://kuroflowlab.gumroad.com/l/kuroflow-command-center?utm_source=github&utm_medium=readme&utm_campaign=repo_p01_bridge&utm_content=pro_comparison) — full approval OS, error-shield dispatcher workflow, and forced-copy dashboard sheet.

---

## Limitations & Fail-Safe Notes

- **Security hygiene:** Never commit your live Apps Script Web App URL, shared passphrase, or `.env` file to a public repository. Keep them in local environment variables or n8n credentials.
- **Quota & timeout resilience:** Configure HTTP timeouts and retry limits in your n8n HTTP Request node so transient Google Apps Script timeouts do not trigger runaway loops.
- **Fallback path:** Because queue state lives in a standard Google Sheet, you can pause automation at any time and update rows manually without losing queue data.

---

## Recommended Automation Stack

Core platforms we actively test and run our workflows on:

- **[n8n](https://n8n.io/)** — Flexible workflow automation you can self-host locally or run in the cloud.
- **[Make](https://www.make.com/)** — Visual cloud scenario builder for connecting external SaaS apps and scheduled publishing.

*Transparency note: Links in this section point to tools we actively test in our own workflows. Some links may be updated to partner/affiliate links in the future at no extra cost to you.*

---

## About KuroFlowLab

Practical automation kits and lightweight workflow systems built from real bottlenecks—verified in live environments before release.

## License

MIT License.
