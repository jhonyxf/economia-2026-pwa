# Economia 2026 - PWA com Angular

Uma Progressive Web App (PWA) para rastrear sua economia ao parar de beber em 2026. O aplicativo permite registrar valores economizados diariamente em um calendário interativo e visualizar a soma total.

## Funcionalidades

- **Calendário Interativo**: Visualize todos os meses de 2026
- **Registro de Valores**: Clique em qualquer dia para registrar o valor economizado
- **Persistência de Dados**: Todos os dados são salvos em localStorage
- **Resumo Visual**: Veja o total economizado, dias registrados e média diária
- **PWA**: Funciona offline e pode ser instalada como app
- **Responsivo**: Funciona perfeitamente em desktop, tablet e mobile

## Instalação

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build
```

## Uso

1. Abra o aplicativo no navegador
2. Clique em um dia do calendário
3. Digite o valor economizado naquele dia
4. Clique em "Salvar"
5. O valor será salvo automaticamente em localStorage
6. Navegue entre meses usando as setas
7. Visualize o total economizado no topo

## Dados

Os dados são armazenados em localStorage com a chave `savings_2026`. Cada entrada é no formato:

```json
{
  "2026-01-01": 50.50,
  "2026-01-02": 75.00,
  "2026-01-03": 100.00
}
```

## Instalação como PWA

No navegador:
1. Abra o aplicativo
2. Clique no menu (⋮ ou ⋯)
3. Selecione "Instalar app" ou "Adicionar à tela inicial"
4. O app será instalado como um aplicativo nativo

## Tecnologias

- **Angular 21**: Framework web
- **TypeScript**: Linguagem de programação
- **PWA**: Progressive Web App
- **localStorage**: Persistência de dados
- **Service Worker**: Funcionamento offline

## Estrutura do Projeto

```
src/
├── app/
│   ├── components/
│   │   ├── calendar/
│   │   ├── value-modal/
│   │   └── summary/
│   ├── services/
│   │   └── savings.service.ts
│   ├── app.component.ts
│   └── app.module.ts
├── main.ts
└── styles.css
public/
├── manifest.json
├── sw.js
└── index.html
```

## Suporte

Para dúvidas ou sugestões, abra uma issue no repositório.

## Licença

MIT
