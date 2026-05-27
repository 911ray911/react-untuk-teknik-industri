# .github/workflows/deploy.yml (lanjutan)
      - run: npm run build
        env:
          VITE_SUPABASE_URL: ${{
            secrets.VITE_SUPABASE_URL }}
          VITE_API_BASE_URL: ${{
            secrets.VITE_API_BASE_URL }}
