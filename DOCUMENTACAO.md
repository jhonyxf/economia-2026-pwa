# Documentação Técnica - Economia 2026 PWA

## Visão Geral

A Economia 2026 é uma Progressive Web App (PWA) desenvolvida com HTML5, CSS3 e JavaScript vanilla, projetada para rastrear economias ao parar de beber durante o ano de 2026.

## Arquitetura

### Estrutura de Arquivos

```
economia-2026-pwa/
├── public/                 # Arquivos servidos estaticamente
│   ├── index.html         # Página HTML principal
│   ├── app.js             # Lógica da aplicação
│   ├── styles.css         # Estilos CSS
│   ├── manifest.json      # Configuração PWA
│   └── sw.js              # Service Worker
├── package.json           # Dependências do projeto
└── README.md              # Documentação de uso
```

## Componentes Principais

### 1. index.html
- Estrutura semântica HTML5
- Meta tags para PWA (manifest, theme-color, apple-mobile-web-app-capable)
- Elementos do DOM para calendário, modal e resumo
- Referências aos arquivos CSS e JavaScript

### 2. app.js
Arquivo principal contendo toda a lógica da aplicação:

#### Constantes
- `STORAGE_KEY`: Chave para localStorage ('savings_2026')
- `MONTH_NAMES`: Array com nomes dos meses em português
- `DAY_NAMES`: Array com nomes dos dias em português

#### Estado da Aplicação
```javascript
appState = {
  currentYear: 2026,
  currentMonth: 0-11,
  selectedDate: 'YYYY-MM-DD',
  savingsData: { 'YYYY-MM-DD': value, ... }
}
```

#### Funções Principais

**init()**
- Inicializa a aplicação
- Carrega dados do localStorage
- Renderiza o calendário
- Anexa event listeners

**loadData()**
- Recupera dados do localStorage
- Trata erros de parsing JSON

**saveData()**
- Persiste dados no localStorage
- Atualiza resumo
- Re-renderiza calendário

**renderCalendar()**
- Gera grid do calendário para o mês atual
- Destaca dia atual em verde
- Marca dias com valores registrados com ✓
- Permite navegação entre meses

**updateSummary()**
- Calcula total economizado
- Conta dias registrados
- Calcula média por dia
- Atualiza elementos do DOM

**openModal(date)**
- Abre modal para registrar/editar valor
- Exibe data formatada
- Mostra valor atual se existir
- Mostra botão de deletar se aplicável

**saveValue()**
- Valida entrada do usuário
- Salva valor no appState
- Persiste dados
- Fecha modal

**deleteValue()**
- Solicita confirmação
- Remove valor do appState
- Persiste dados
- Fecha modal

**previousMonth() / nextMonth()**
- Navega entre meses
- Trata transição de ano
- Re-renderiza calendário

**clearAllData()**
- Solicita confirmação
- Limpa todos os dados
- Persiste mudanças

### 3. styles.css
Estilos responsivos com:
- Design mobile-first
- Paleta de cores verde (#10B981)
- Animações suaves
- Suporte a dark mode (via CSS variables)
- Layout flexbox e grid

#### Classes Principais
- `.app-container`: Container principal
- `.app-header`: Header com gradiente
- `.summary-card`: Card de resumo
- `.calendar-wrapper`: Wrapper do calendário
- `.day-button`: Botões dos dias
- `.modal-overlay`: Overlay do modal
- `.btn`: Estilos de botões

### 4. manifest.json
Configuração PWA:
- Nome e descrição do app
- Ícones (192x192, 512x512)
- Tema e cores de fundo
- Modo display: standalone
- Orientação: portrait

### 5. sw.js
Service Worker para funcionamento offline:
- Cache de arquivos estáticos
- Estratégia cache-first
- Fallback para index.html
- Limpeza de caches antigos

## Fluxo de Dados

```
1. Usuário clica em um dia
   ↓
2. openModal() é chamado
   ↓
3. Modal é exibido com data formatada
   ↓
4. Usuário digita valor e clica "Salvar"
   ↓
5. saveValue() valida e salva em appState
   ↓
6. saveData() persiste em localStorage
   ↓
7. updateSummary() recalcula totais
   ↓
8. renderCalendar() atualiza visual
   ↓
9. Modal fecha
```

## Persistência de Dados

### localStorage
- **Chave**: `savings_2026`
- **Formato**: JSON
- **Estrutura**:
```json
{
  "2026-01-15": 50.50,
  "2026-01-21": 75.00,
  "2026-02-10": 100.00
}
```

### Limitações
- ~5-10MB por domínio
- Dados perdidos ao limpar cache
- Não sincroniza entre dispositivos
- Específico do navegador/domínio

## PWA Features

### Instalação
- Manifesto JSON com ícones
- Meta tags para iOS
- Suporte a "Add to Home Screen"

### Offline
- Service Worker cacheando arquivos
- Estratégia cache-first
- Funciona sem conexão

### Responsividade
- Mobile-first design
- Media queries para diferentes tamanhos
- Touch-friendly buttons

## Performance

### Otimizações
- Sem frameworks pesados (vanilla JS)
- CSS minificado
- Sem dependências externas
- Carregamento rápido

### Tamanho
- HTML: ~4KB
- CSS: ~7KB
- JS: ~7KB
- Total: ~18KB (sem compressão)

## Segurança

### Considerações
- Dados armazenados localmente (não enviados para servidor)
- Sem autenticação necessária
- Sem requisições HTTP (exceto carregamento inicial)
- Sem vulnerabilidades CORS

## Compatibilidade

### Navegadores Suportados
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Plataformas
- Desktop (Windows, macOS, Linux)
- Mobile (iOS, Android)
- Tablet

## Testes Realizados

✅ Registro de valores
✅ Cálculo de totais
✅ Persistência de dados
✅ Navegação entre meses
✅ Edição de valores
✅ Deleção de valores
✅ Responsividade mobile
✅ Funcionamento offline

## Melhorias Futuras

- [ ] Gráficos de progresso
- [ ] Exportação de dados (CSV, PDF)
- [ ] Sincronização com nuvem
- [ ] Notificações de motivação
- [ ] Múltiplos anos
- [ ] Categorias de economia
- [ ] Metas de economia
- [ ] Temas personalizáveis

## Troubleshooting

### Dados não persistem
- Verificar se localStorage está habilitado
- Limpar cache do navegador
- Verificar limite de armazenamento

### Modal não abre
- Verificar console para erros
- Recarregar página
- Limpar cache

### Calendário não renderiza
- Verificar se JavaScript está habilitado
- Verificar console para erros
- Recarregar página

## Contato e Suporte

Para reportar bugs ou sugerir melhorias, abra uma issue no repositório.

---

**Última atualização**: Janeiro 2026
**Versão**: 1.0.0
