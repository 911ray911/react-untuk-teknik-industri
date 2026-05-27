# .github/workflows/lighthouse.yml
name: Lighthouse Audit

on:
  deployment_status:

jobs:
  lighthouse:
    if: github.event.deployment_status.state
      == 'success'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: treosh/lighthouse-ci-action@v12
        with:
          urls: |
            ${{ github.event.deployment_status
               .target_url }}
            ${{ github.event.deployment_status
               .target_url }}/inventori
          budgetPath: ./budget.json
          uploadArtifacts: true
