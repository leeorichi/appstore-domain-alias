# Parallel AppStore website

Serves the same prebuilt AppStore web UI at https://havanlong.cv/ without redirecting visitors to leeorichi.cv. Source and release binaries are maintained in `leeorichi/app-store`. The website is built locally, then the lightweight `site/` snapshot is committed here. GitHub Actions only uploads/deploys static files; it does not compile the site or APKs. Both domains read live Archive data from the same GitHub index.
