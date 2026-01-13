# Guia de Deployment - Economia 2026 PWA

## Opções de Deployment

### 1. Vercel (Recomendado para PWA)

```bash
npm i -g vercel
vercel
```

Vercel oferece suporte nativo a PWA, HTTPS automático, CDN global e é grátis para projetos pequenos.

### 2. Netlify

```bash
npm i -g netlify-cli
netlify deploy --prod --dir=public
```

Netlify também suporta PWA, oferece HTTPS automático e é grátis para projetos pequenos.

### 3. GitHub Pages

Crie um repositório no GitHub e configure em Settings → Pages para servir os arquivos da branch main.

### 4. Servidor Próprio (Node.js)

```bash
npm install -g http-server
http-server public -p 8080 -c-1
```

### 5. Docker

Crie um arquivo Dockerfile para containerizar a aplicação e fazer deploy em qualquer servidor.

## Pré-requisitos para Deployment

Antes de fazer o deployment, certifique-se de que todos os arquivos em `public/` estão corretos, o `manifest.json` tem ícones válidos, o `sw.js` está funcionando, HTTPS está habilitado e o Service Worker está registrado.

## Checklist de Deployment

Teste a aplicação em navegador local, teste offline, teste a instalação como app, verifique o console para erros, verifique a Network tab, teste em mobile e verifique a performance usando Lighthouse.

## Lighthouse Score

Para verificar a qualidade da PWA, abra DevTools (F12), vá para Lighthouse e clique em "Analyze page load". As metas são Performance, Accessibility, Best Practices, SEO e PWA, todos acima de 90.

## Monitoramento

Ferramentas recomendadas incluem Google Analytics para rastrear usuários ativos, Sentry para error tracking e Datadog para performance.

## Troubleshooting

Se a PWA não instala, verifique HTTPS, manifest.json, Service Worker e ícones. Se o Service Worker não funciona, verifique o console, limpe o cache, verifique HTTPS e recarregue a página. Se os dados não persistem, verifique localStorage, o limite de armazenamento e o modo incógnito.

## Segurança

Certifique-se de que HTTPS está habilitado, headers de segurança estão configurados, CORS está configurado e Content Security Policy está definida.

## Performance

Habilite Gzip, configure cache headers, otimize imagens e minifique CSS/JS.

---

**Última atualização**: Janeiro 2026
