# Liga de Futevôlei - BDR

Pequeno site estático para registrar partidas e gerar ranking de pontos por vitórias.

Funcionalidades principais:
- Lista dos jogadores: Devon, Binho, Mateus, Magrão, Haunyr, Gean, Alef, Fransérgio
- Registrar partidas com data e vencedor
- Apenas partidas em segunda-feira e sexta-feira geram pontos (ranqueadas)
- Pontos por vitória ranqueada podem ser ajustados no formulário
- Dados salvos no `localStorage` do navegador

Como abrir

Opção 1 — abrir direto (pode não funcionar em alguns navegadores por CORS):

```bash
explorer index.html
```

Opção 2 — rodar um servidor local simples (recomendado):

Python 3:
```bash
python -m http.server 8000
# depois abra http://localhost:8000
```

Como usar

- Abra a página, selecione o vencedor e a data, clique em "Registrar partida".
- Ajuste "Pontos por vitória ranqueada" se quiser alterar a pontuação.
- O ranking soma os pontos apenas para partidas em segunda e sexta.

Quer melhorias?
- Posso adicionar edição de partidas, filtro por períodos, paginação ou exportar CSV.
