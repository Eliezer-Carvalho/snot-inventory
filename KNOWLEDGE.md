O Service Worker funciona num contexto de execução separado da aplicação React. Pode intercetar pedidos HTTP e decidir como responder, utilizando a rede ou os recursos armazenados localmente.

<h3> Stack </h3>

IndexedDB é uma base de dados disponibiliza pelo browser. Não necessita de servidor, instalação adicional ou ligação à internet. <br>
<b>Dexie.js</b> é uma biblioteca que simplifica significativamente a utilização da IndexedDB.

```cmd
npm install dexie dexie-react-hooks
```


<b>Papa Parse</b> gera CSV's. <br>
<b>JSZip</b> cria pastas ZIP. <br>
<b>lucide-react</b> logos e icones para botoes etc. <br>

```cmd
npm install lucide-react
```

```cmd
npm install papaparse
```

```cmd
npm create @vite-pwa/pwa@latest
```

```js
// https://vitejs.dev/config/
export default defineConfig({
  base: "/snot-inventory/", // IMPORTANTE! Deve ter o mesmo nome que o rep do GitHub para acionar GitHub Pages
  plugins: [react(), VitePWA({
    registerType: 'autoUpdate', // Define a estratégia de atualização da aplicação. // Quando existe uma nova versão, o novo Service Worker pode ficar em espera até que a aplicação autorize a sua ativação. // 'registerType: prompt' não cria automaticamente uma notificação visual. // Outra opção é 'registerType: autoUpdate' que atualiza automaticamente mas pode interromper operações em curso. // Eu vou usar 'autoUpdate' porque eu nunca vou atualizar a aplicação num horário comum de atualização.
    injectRegister: 'auto',

    pwaAssets: {
    // Recursos Visuais
      disabled: false, // Ou true para desativar os assets, se ainda não tivermos um logo definido
      config: false,
    },

    manifest: {
    // manifest é um ficheiro JSON que fornece ao browser informações sobre a identidade e apresentação da aplicação quando esta é instalada. // Há imensas opções! // Isto não altera o CSS, apenas altera o icone da aplicação quando a mesma está no dispositivo do utilizador. 
      name: 'snot-inventory',
      short_name: 'snot',
      description: 'snot-inventory',
      theme_color: '#ffffff',
    },

    workbox: {
    // Biblioteca que simplifica a implementação de Service Workers e estratégias de caching.
      globPatterns: ['**/*.{js,css,html,svg,png,ico}'],
      cleanupOutdatedCaches: true,
      clientsClaim: true,
    },

    devOptions: {
    // Configuração do Ambiente de Desenvolvimento
      enabled: false, // Desativa o Service Worker durante o ambiente de desenvolvimento
      navigateFallback: 'index.html',
      suppressWarnings: true,
      type: 'module',
    },
  })],
})

```
Na parte de salvar a pasta, ao clicar no botão para exportar aparece "tem a certeza" e depois um botão, guardar e exportar.

Estudar open code - ficheiro para definir modelos locais - ficheiro para definir permissões - agents.md <br>
Mudar o opencode.json durante a execução funciona!




Aprofundar papaparse <br>




Saltar o Actions

```cmd
git commit -m "Mensagem [skip ci]"
```


<h1> Corrigido e Adicionado 17/12 </h1>

- Database renovada
- Adicionado botões
- Adicionada opção de limpar base de dados
- Alterado nome de ficheiro de exportação
- Adicionada lógica de install vs não install

<h1> Corrigido e Adicionado 18/12 </h1>

- Correção de um bug que quando adicionávamos linhas à tabela e depois queriamos guardar na base de dados, dava erro porque aparecia que havia valores vazios. Era um bug na maneira como a linha nova da tabela é criada!
- Adicionada uma guardrail quando o utilizador limpa a base de dados, caso a base de dados já esteja vazia, não há necessidade de limpar nada. Surge uma mensagem a avisar.

<hr>

<p align = "center">  <img width = "1200" height = "380" src = "imgs\Snot Inventário V1.drawio.png">  </p>


## Dicas para escrever melhores MD para Agentes

- Dizer para ler sempre os .jsx para o mesmo perceber em que contexto está.


<h1> npm run dev vs npm run build </h1>

Um é mais para testar, outro é mais para versão final porque otimiza o código.


```
git tag -a v1.0.0 -m "Initial Release"
```