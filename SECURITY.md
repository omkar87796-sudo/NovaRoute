# Security Policy

## Supported Versions

| Version | Supported          |
|---------|--------------------|
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

If you discover a security vulnerability in NovaRoute, please report it responsibly.

**Do not** open a public issue for security concerns.

Instead, contact the maintainer directly or open a private advisory through GitHub's security advisories tab.

Please include:
- A clear description of the vulnerability
- Steps to reproduce it
- The impact (e.g., rate limit bypass, token exposure, server crash)
- Suggested fix (if any)

We will acknowledge receipt within 48 hours and work with you to resolve the issue.

## Security Notes

- NovaRoute does not store API keys persistently (in-memory only)
- Token usage tracking is per-IP and resets every 24 hours
- Rate limiting is enforced per IP (default: 120 requests/minute)
- No authentication is required by design — all 3 models are free

## Disclosure Policy

We follow responsible disclosure. Please give us reasonable time to fix and deploy a patch before public disclosure.
