# n8n-nodes-scrub

This is an n8n community node. It lets you use [TheScrub](https://thescrub.app) in your n8n workflows to validate single or bulk email addresses.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/reference/license/) workflow automation platform.

[Installation](#installation)  
[Operations](#operations)  
[Credentials](#credentials)  
[Compatibility](#compatibility)  
[Usage](#usage)  
[Resources](#resources)  

---

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

1. Go to **Settings > Community Nodes** in your n8n instance.
2. Select **Install**.
3. Enter `n8n-nodes-scrub` in **Enter npm package name**.
4. Agree to the risks of using community nodes and select **Install**.

---

## Operations

### Validate
* **Single**: Validate a single email address (`POST /v1/validate/single`).
  * **Email** *(required)*: The email address to validate.
* **Bulk**: Validate a list of email addresses in one request (`POST /v1/validate/bulk`).
  * **Emails** *(required)*: A JSON array of email strings (e.g., `["a@example.com", "b@example.com"]`).
  * **Response Mode**: Filter which results are returned (`all`, `valid`, or `invalid`). Defaults to `all`.
  * **Dedupe**: Whether to remove duplicate email addresses before validating. Defaults to `true`.

---

## Credentials

To use this node, you need an API key from **TheScrub**:

1. Sign up or log in to your account at [thescrub.app](https://thescrub.app).
2. Generate an API key (prefixed with `sk_`).
3. In n8n, create a new credential of type **TheScrub API** and paste your API key.

The node authenticates requests automatically by sending your key in the `X-API-Key` header.

---

## Compatibility

* Tested with n8n version `1.0.0` and above.
* Requires Node.js `18.17.0` or higher.

---

## Usage

### Validating a list of emails from a previous node
When using the **Validate > Bulk** operation with dynamic data from an earlier node (such as Google Sheets, Airtable, or a Webhook):

1. Aggregate your email column into an array using the **Summarize** or **Aggregate** node, or pass an array expression directly into the **Emails** field:
   ```text
   {{ $json.emails }}
