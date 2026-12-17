# Security policy

Hoy3D is a static demonstration, not a production booking platform. The current 1.0 release candidate is the maintained development line. Older ÉLAN demos are superseded and are not promised security updates.

Report suspected vulnerabilities privately via GitHub **Security → Report a vulnerability** when private vulnerability reporting is enabled. The repository owner should enable this feature in **Settings → Code security and analysis** (labels may vary). If unavailable, request a private maintainer contact without exposing exploit details. Include affected version, reproduction steps, impact and suggested fix; use sample data, not credentials or real customer details. Do not test systems without authorization.

The app stores limited local demo records; it does not transmit contact details to a booking service. External photo fallback and setup contact third-party asset hosts. Do not accept arbitrary remote model URLs, add secrets to source, or deploy a real booking service without server-side controls and a security review. The GLB validator rejects external image/buffer URLs and unsupported required compression extensions; it is not a complete sandbox or guarantee against malicious files. Use only trusted models.
