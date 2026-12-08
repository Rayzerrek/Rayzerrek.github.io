# Portfolio Kacpra Ficka

Portfolio z projektami i osiągnięciami, zbudowane w SvelteKit. Strona jest dostępna pod adresem <https://rayzerrek.github.io/>.

## Uruchomienie lokalne

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Polecenia `pnpm lint`, `pnpm check` i `pnpm build` uruchamiają te same kontrole co CI. Pliki gotowe do publikacji trafiają do katalogu `build/`.

## Publikacja

W ustawieniach repozytorium wybierz **Settings → Pages → Build and deployment → Source → GitHub Actions**. Opcja **Deploy from a branch** publikuje pliki z repozytorium, a nie stronę wygenerowaną przez SvelteKit.

Workflow **Deploy to GitHub Pages** publikuje katalog `build/` po zmianach w `main`. Można go też uruchomić ręcznie w zakładce **Actions**.
