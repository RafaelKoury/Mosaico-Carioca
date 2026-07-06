
# Mosaico Carioca - Herança em Peças

Um jogo de quebra-cabeça educativo e interativo sobre os bens tombados da cidade do Rio de Janeiro. Desenvolvido com Next.js, ShadCN UI e Tailwind CSS.

## 🚀 Como Rodar Localmente

1. **Baixe o projeto:**
   Clique no botão de download/exportar na interface do Firebase Studio para obter o código.
   
2. **Extraia e Instale:**
   Abra o terminal na pasta do projeto e execute:
   ```bash
   npm install
   ```

3. **Inicie o servidor:**
   ```bash
   npm run dev
   ```
   Acesse [http://localhost:9002](http://localhost:9002).

## 📦 Como criar um arquivo ZIP (Liberando Espaço)

Se você está recebendo erro de falta de espaço ao tentar compactar, execute este comando no terminal. Ele apagará as pastas pesadas (que podem ser reinstaladas depois com `npm install`) e criará o arquivo ZIP:

```bash
rm -rf .next node_modules && zip -r mosaico-carioca.zip . -x ".git/*"
```

*Importante: Após rodar este comando, o preview no Firebase Studio pode parar de funcionar até que o sistema reinstale as dependências automaticamente.*

---

## 🏛️ Funcionalidades
- **Acervo Oficial:** 47 bens tombados com descrições históricas e localização.
- **Galeria Dinâmica:** Os monumentos aparecem em ordem aleatória a cada acesso.
- **Guia Inteligente:** Sistema "pressione para ver" para auxiliar na montagem.
- **Logos Institucionais:** Presença fixa nos cantos superiores de todas as telas.
