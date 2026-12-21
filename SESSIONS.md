<h3> Sessões </h3>

| Sessão  | Tempo  |  Tokens |  Modelo  | Quantização | Motor Inferência | GPU |
|---------|--------|---------|----------|-------------|------------------|-----|
| 16/12 | 61.40 min | 74920 | <a href = "https://huggingface.co/thinkingmachines/Inkling-2-Mini"> thinkingmachines/Inkling-2-Mini </a> | Q2_K_XL | llama.cpp | NVIDIA A4000 |
| 18/12 | 60.25 min | 65040 | <a href = "https://huggingface.co/Qwen/Qwen3.8-27B"> Qwen/Qwen3.8-27B </a>                               | IQ2_S   | llama.cpp | NVIDIA A4000 |
| 21/12 | 52.00 min | 59117 | <a href = "https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B"> meta-models/Muse-Glimmer-1.5-30B </a> | IQ2_XXS | llama.cpp | NVIDIA A4000 |
| 21/12 | - | 39497 | GPT-6.3 Astra | - | - | - |



<hr>
<h3> Comandos das Sessões </h3>

<h5> Sessão 16/12 </h5>

```cmd
"C:\Users\Admin\llama.cpp\build-inkling\bin\Release\llama-server.exe" -m "C:\Users\Admin\Desktop\IP Estágio Curricular\AI MODELS\LLM\Inkling 2 Mini 26B\Inkling-2-Mini-UD-Q2_K_XL.gguf" -c 100000 --jinja --temp 0.6 -ngl 99 --log-file "C:\Users\Admin\Desktop\snot-inventory\AGENTS.txt" --host 127.0.0.1 --port 8080 -fa on -ctk q8_0 -ctv q8_0
```

<h5> Sessão 18/12 </h5>

```cmd
"C:\Users\Admin\llama.cpp\build-inkling\bin\Release\llama-server.exe" -m "C:\Users\Admin\Desktop\IP Estágio Curricular\AI MODELS\LLM\Qwen 3.8 27B\Qwen3.8-27B-UD-IQ2_S.gguf" -c 100000 --jinja --temp 0.6 -ngl 99 --log-file "C:\Users\Admin\Desktop\snot-inventory\AGENTS.txt" --host 127.0.0.1 --port 8080 -fa on -ctk q8_0 -ctv q8_0
```

<h5> Sessão 21/12 </h5>

```cmd
"C:\Users\Admin\llama.cpp\build-inkling\bin\Release\llama-server.exe" -m "C:\Users\Admin\Desktop\IP Estágio Curricular\AI MODELS\LLM\Muse Glimmer\Muse-Glimmer-30B-UD-IQ2_XXS.gguf" -c 100000 --jinja --temp 0.6 -ngl 99 --log-file "C:\Users\Admin\Desktop\snot-inventory\AGENTS.txt" --host 127.0.0.1 --port 8080 -fa on -ctk q8_0 -ctv q8_0
```