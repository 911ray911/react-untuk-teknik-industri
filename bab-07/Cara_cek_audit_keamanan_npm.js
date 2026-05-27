# Cara cek audit keamanan npm
npm audit

# Output menunjukkan jumlah vulnerability
# per level severity
# Fix otomatis untuk yang bisa:
npm audit fix

# Jika ada breaking changes, review manual:
npm audit fix --dry-run
