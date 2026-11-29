# Changelog
## 4.0.0
- IndexedDB versionado; migração idempotente da V3; fotos como Blob.
- 5 abas (Início, Treino, Nutrição, Evolução, Mais). Início com tendência, média móvel 7d, períodos 7–180d, adesão, recordes.
- Treino: planos editáveis/duplicáveis, sessão ativa (cronômetro por timestamp, pausa, tipos de série, dor, últimas cargas, dupla progressão conservadora, 1RM Epley, resumo, recordes).
- Nutrição: alimentos por 100 g com cálculo por gramas, refeições configuráveis, coerência de macros, proteína por refeição.
- Evolução: avaliação corporal completa (oficial/teste/pós-treino/eventual), fotos.
- Cardio com pace/velocidade; Saúde com THOR READINESS; Exames; Medicamentos; Relatórios + Thor Coach; backup criptografado; tema claro.
- Service worker: sem skipWaiting automático, exclusão restrita ao namespace, sem fallback HTML para JS/CSS/imagens.
