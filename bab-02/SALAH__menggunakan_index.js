// SALAH: menggunakan index
{mesin.map((m, i) => <KartuMesin key={i} mesin={m} />)}

// BENAR: menggunakan ID unik
{mesin.map((m) => <KartuMesin key={m.id} mesin={m} />)}
