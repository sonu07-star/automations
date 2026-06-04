# Automations

Automation workflows for Forecast Wallet.

## Forecast Wallet

The requested workflow files are stored in:

- `forecast-wallet/keep-forecast-wallet-awake.yml`
- `forecast-wallet/search-rank-monitor.yml`

GitHub Actions only runs workflows from `.github/workflows`, so runnable copies are also stored there.

## Required Secret

Add this repository secret for the search monitor:

```text
SERPAPI_API_KEY
```

The keepalive workflow does not need a secret.
