# THOR CONTROL V4 — Elite Performance System
PWA estático (HTML/CSS/JS modular, IndexedDB), sem backend. Dados ficam só no aparelho.

## Publicar no GitHub Pages
1. Substitua os arquivos do repositório pelo conteúdo desta pasta (mantendo `index.html` na raiz).
2. Settings › Pages › branch `main`, pasta `/ (root)`. Todas as URLs são relativas (funciona em subdiretório).
3. A cada nova publicação, altere `V` em `sw.js` (ex.: `v4.0.1`).

## Atualizar da V3 para a V4
Abra o mesmo endereço no mesmo navegador. Na primeira abertura a V4 copia os dados `thor-v1` (localStorage) para o IndexedDB: registros, séries, saúde e fotos (convertidas para Blob). A migração é idempotente, valida contagens e **não apaga** o `thor-v1` (cópia de segurança; também guardada em `meta/v1-backup`). Se aparecer erro, nada é alterado. Se o app já estava instalado, aparecerá o aviso "Nova versão disponível": toque em Atualizar.
Antes de atualizar, exporte um backup na V3 (Ajustes › Exportar backup JSON) por precaução.

## Configuração pessoal (privada)
Importe seu arquivo em Mais › Ajustes › Configuração pessoal. Nunca o publique no GitHub (`.gitignore` já ignora `config-pessoal*.json`). Modelo em `data/config-pessoal.exemplo.json`.

## Backup e recuperação
Mais › Backup: exporta por grupos, com senha opcional (PBKDF2-SHA256 250 mil iterações + AES-GCM). **Perdeu a senha = sem recuperação.** Restauração mostra prévia, valida o arquivo e permite mesclar (por ID) ou substituir. PIN não é criptografia e não foi implementado.

## Testes
`npm test` (Node 20+) roda `tests/core.test.mjs`. Veja `TEST-REPORT.md`.
