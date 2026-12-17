O Service Worker funciona num contexto de execução separado da aplicação React. Pode intercetar pedidos HTTP e decidir como responder, utilizando a rede ou os recursos armazenados localmente.

<h3> Stack </h3>

IndexedDB é uma base de dados disponibiliza pelo browser. Não necessita de servidor, instalação adicional ou ligação à internet. <br>
<b>Dexie.js</b> é uma biblioteca que simplifica significativamente a utilização da IndexedDB.

```cmd
npm install dexie dexie-react-hooks
```


<b>Papa Parse</b> gera CSV's. <br>
<b>JSZip</b> cria pastas ZIP. <br>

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

Estudar open code - ficheiro para definir modelos locais - ficheiro para definir permissões - agents.md

```cmd
"C:\Users\Admin\llama.cpp\build-inkling\bin\Release\llama-server.exe" -m "C:\Users\Admin\Desktop\IP Estágio Curricular\AI MODELS\LLM\Inkling 2 Mini 26B\Inkling-2-Mini-UD-Q2_K_XL.gguf" -c 250000 --jinja --temp 0.6 -ngl 99 --log-file "C:\Users\Admin\Desktop\snot-inventory\AGENTS.txt" --host 127.0.0.1 --port 8080 -fa on -ctk q8_0 -ctv q8_0
```

Implementar datas na database <br>
Manage clean database Talvez adicionar um botão no pop up para resetar <br>
Aprofundar papaparse <br>
Adicionar validações.. dados vazios não podem ser enviados <br>
Inputs continuam muito grandes, não dá jeito em telemovel, VER TAMBEM O FOCUS QUE É TERRIVEL EM TELEMOVEL <br>
Sempre que sala ou exporta para csv, limpar e sair do popup. neste momento tenho os dois a acontecer mas não nas duas ocasiões.



Saltar o Actions

```cmd
git commit -m "Mensagem [skip ci]"
```



