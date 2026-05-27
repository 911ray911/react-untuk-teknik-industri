# .github/workflows/backup.yml
name: Backup Database

on:
  schedule:
    - cron: '0 19 * * *'
  workflow_dispatch:

jobs:
  backup:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Install Supabase CLI
        run: |
          npm install -g supabase
      - name: Dump database
        run: |
          supabase db dump \
            --db-url ${{ secrets.DATABASE_URL }} \
            -f backup_$(date +%Y%m%d).sql
        env:
          SUPABASE_ACCESS_TOKEN: ${{
            secrets.SUPABASE_ACCESS_TOKEN }}
      - name: Upload ke cloud storage
        run: |
          gcloud storage cp \
            backup_*.sql \
            gs://${{ vars.BACKUP_BUCKET }}/
