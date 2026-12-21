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
      -> Google Apps Script Web App (LockService + shared token verification)
        -> Google Sheets (auto-create "Log" sheet if missing, append row + return JSON)

---

## Quick Start (3-Minute Setup)

Use `Code.gs` and `bridge_starter.json` directly from this repository, or grab the packaged ZIP + starter guide from [KuroFlowLab Starter Kit on Gumroad](https://kuroflowlab.gumroad.com/l/n8n-sheets-bridge?utm_source=github&utm_medium=readme&utm_campaign=repo_p01_bridge&utm_content=free_starter), then follow these steps:

1. Create a target Google Sheet and open **Extensions -> Apps Script**.
2. Paste `Code.gs` into the editor, replace `SECRET_TOKEN` (`CHANGE_ME_TO_A_STRONG_SECRET_KEY`) with your own strong secret string, and save.
3. Click **Deploy -> New deployment -> Web app** (Execute as: **Me**, Who has access: **Anyone**), then copy the generated Web App `/exec` URL.
4. Import `bridge_starter.json` into your local n8n instance and open the **`1. Set Config & Payload`** node.
5. Replace `gas_exec_url` with your Web App `/exec` URL and `secret_token` with the exact token you set in `Code.gs`.
6. Click **Test workflow** (manual trigger) to run a single connectivity check.

### Sample Test Payload

The **`2. Send to Google Sheets (GAS)`** HTTP Request node sends this JSON structure to your Apps Script endpoint:

    {
      "token": "CHANGE_ME_TO_A_STRONG_SECRET_KEY",
      "title": "Bridge connectivity check",
      "category": "Test",
      "notes": "Sent from local n8n without Google Cloud OAuth",
      "status": "Logged"
    }

**Expected verification:** The HTTP Request node returns `200 OK` with a JSON body containing `"ok": true`, `"sheet": "Log"`, `"rowAdded"`, and `"timestamp"`, and a new row appears in the `Log` tab (auto-created with headers `Timestamp`, `Title`, `Category`, `Notes`, `Status` on the first run).

*Note: Google Apps Script Web Apps typically return HTTP `200` even on auth failures—always confirm `"ok": true` in the JSON response rather than status code alone.*

---

## Moving From Prototype to Daily Operations

Logging the first row takes minutes. Running unattended workflows every day introduces operational risks—duplicate dispatches, unreviewed publishing, and silent node failures.

Compare the free starter bridge against the full production baseline:

| Operational Need | Free Starter Bridge (`AF-P01-FREE`) | KuroFlow Command Center (`AF-P01-PRO`) |
| :--- | :--- | :--- |
| **No-OAuth n8n -> Sheets Logging** | Included (`Code.gs` + `bridge_starter.json`) | Included (`Code_Pro.gs` v1.0.1 + format inheritance) |
| **1-Click Human Approval Gate** | Manual sheet edits required | Built-in `PENDING -> APPROVED` queue (`01_enqueue_item.json`) |
| **Duplicate Dispatch Protection** | Script lock only (`LockService`) | Pre-built status lock to prevent double posting |
| **Error Shield & Auto-Halt Logging** | Manual inspection in n8n | Included (`02_approved_dispatcher_with_error_shield.json`) |
| **Live KPI & Status Dashboard** | None | Forced-copy dashboard sheet (`/copy` link) |
| **Estimated Setup Time Saved** | Baseline (~3 min setup) | Saves ~3-4 hours of custom guardrail wiring |
| **Price** | **$0+ (Pay What You Want)** | **$14 one-time** |

### Get the Ready-to-Import Kits

- **Start Free ($0+):** [Zero-Cost n8n to Google Sheets Bridge](https://kuroflowlab.gumroad.com/l/n8n-sheets-bridge?utm_source=github&utm_medium=readme&utm_campaign=repo_p01_bridge&utm_content=free_starter) — packaged ZIP (`Code.gs`, `bridge_starter.json`, and 3-minute setup guide).
- **Skip the Guardrail Build ($14):** [KuroFlow Command Center](https://kuroflowlab.gumroad.com/l/kuroflow-command-center?utm_source=github&utm_medium=readme&utm_campaign=repo_p01_bridge&utm_content=pro_comparison) — full approval OS, error-shield dispatcher workflow, and forced-copy dashboard sheet.

---

## Limitations & Fail-Safe Notes

- **Security hygiene:** Never commit your live Apps Script Web App URL, `SECRET_TOKEN`, or `.env` file to a public repository. Keep them in local environment variables or n8n credentials.
- **Quota & timeout resilience:** The starter HTTP Request node sets a `15000` ms timeout. Configure retry limits carefully so transient Google Apps Script timeouts do not trigger runaway loops.
- **Fallback path:** Because rows are stored in a standard Google Sheet (`Log` tab), you can pause automation at any time and update rows manually without losing data.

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
