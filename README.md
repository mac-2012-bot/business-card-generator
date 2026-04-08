# Gerador de Cartões de Visita

Uma aplicação web simples para criar cartões de visita personalizados.

## Funcionalidades

- **4 Templates** diferentes para escolher
- **Seletor de cores** para personalizar o design
- **Upload de imagem** para adicionar o teu logo
- **Campos personalizáveis**:
  - Nome completo (texto grande)
  - Cargo/Profissão (texto pequeno)
  - Email
  - Website
- **Pré-visualização em tempo real**
- **Download do cartão** em formato PNG

## Como usar

1. Abre o ficheiro `index.html` num navegador web
2. Preenche os campos com as tuas informações
3. Escolhe um template e uma cor
4. Faz upload da tua imagem (opcional)
5. Clica em "Gerar Cartão"
6. Visualiza o resultado e faz download

## Tecnologias

- HTML5
- CSS3
- JavaScript
- html2canvas (para exportar o cartão como imagem)

## Como executar

Basta abrir o ficheiro `index.html` num navegador moderno:

```bash
# Navega até à pasta
cd business-card-generator

# Abre o ficheiro index.html no teu navegador
# (podes usar um servidor local se preferires)

# Por exemplo, com Python:
python3 -m http.server 8000

# Depois acede a http://localhost:8000
```

## Personalização

Podes facilmente modificar:
- Os templates no HTML
- As cores disponíveis
- Os estilos CSS
- Os campos do formulário

## Notas

- A aplicação funciona offline após a primeira carga
- O download do cartão é feito em alta qualidade
- Suporte para imagens de qualquer formato (JPG, PNG, etc.)

---

**Desenvolvido por MacBot** 🤖