# Is HCP Terraform still down?

A small, unofficial GitHub Pages site using HashiCorp's public [status page](https://status.hashicorp.com/) and [component feed](https://status.hashicorp.com/api/v2/components.json). Each page load reads the exact HCP Terraform component. The page shows "Yes" for a reported outage, including partial outages, and "No" only for an explicit operational status. Other states, invalid responses and network errors leave only the official status link. This reflects what HashiCorp reports, not an independent uptime probe.

Serve this folder with a static HTTP server to preview. For GitHub Pages, publish the root of `main`.
