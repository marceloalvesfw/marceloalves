THOR CONTROL v1 — instalação
1. Extraia o ZIP. Para testar no computador, execute na pasta: python -m http.server 8000
2. Abra http://localhost:8000 no navegador. Para instalar no celular, publique os arquivos em hospedagem estática HTTPS (por exemplo GitHub Pages ou Netlify). Não publique backups pessoais.
3. No Android Chrome, abra o endereço HTTPS e use menu > Instalar aplicativo. No iPhone Safari, Compartilhar > Adicionar à Tela de Início.
4. Após o primeiro carregamento bem-sucedido, o service worker permite acesso offline. Dados ficam no navegador/dispositivo. Exporte backups regularmente. Não há sincronização entre aparelhos.
5. O app não substitui orientação médica. Os dados iniciais são referências do Projeto Thor. Relatório usa regras simples, sem IA ou integração Garmin. Cardápio de referência não possui cálculo automático de alimentos.

--- v2 (melhorias) ---
- Service worker atualiza em segundo plano (cache thor-v2). Ao publicar nova versão, aumente o número em CACHE.
- Armazenamento persistente solicitado ao navegador (reduz risco de perda de dados).
- Histórico limita a 60 linhas por tabela (backup mantém tudo); restauração de backup completa campos ausentes.
- Manifest com ícones maskable; HTML com ícone iOS; CSS com foco visível, safe-area e impressão limpa; vibração ao fim do descanso.
