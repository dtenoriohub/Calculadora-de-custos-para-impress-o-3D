# Calculadora de Impressão 3D (Creality, Anycubic e Bambu Lab)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

Calculadora **gratuita**, em **tema escuro**, para descobrir quanto custa uma impressão 3D e quanto cobrar por ela. Feita para quem usa impressoras **FDM** da **Creality, Anycubic e Bambu Lab**: escolha o modelo, informe os dados da peça e veja o preço sugerido em tempo real.

Funciona 100% no navegador — sem cadastro, servidor, internet ou dependências.

---

## 📸 Prévia

### Tela principal

![Calculadora de impressão 3D com tema escuro](docs/tela-principal.png)

### Painel de resultado

![Preço sugerido, custo total, lucro, margem e detalhamento](docs/painel-resultado.png)

### Versão para celular

![Layout responsivo no celular](docs/tela-celular.png)

---

## ✨ Funcionalidades

- **53 modelos FDM** agrupados por marca no seletor: **Creality** (Ender-3, Ender-3 V3 KE, K1, K1 Max, CR-10, CR-200B etc.), **Anycubic Kobra** (Kobra, Kobra Go/Neo/Plus/Max, Kobra 2 Neo/Pro/Plus/Max, Kobra 3, Kobra X, Kobra S1) e **Bambu Lab** (A1 mini, A1, A2L, P1P, P1S, P2S, X1 Carbon, X1E, X2D, H2S, H2D, H2C). O **consumo médio é preenchido automaticamente** ao selecionar o modelo.
- Consumo editável manualmente, caso você tenha medido o da sua máquina.
- Cálculo de **filamento, energia, falhas, mão de obra, custos fixos, embalagem e frete**.
- **Lucro em % ou valor fixo** e **taxas/impostos embutidos** no preço final.
- Frete pode ser **repassado sem lucro** ou **somado ao custo**.
- Resultado em tempo real com custo, lucro, margem real, gráfico de composição e detalhamento.
- Atalhos de percentuais, botão para copiar o resumo e restauração dos padrões.
- Valores salvos automaticamente no navegador.
- Layout responsivo para celular e desktop.

---

## 🚀 Tutorial de uso

### 1. Escolha a impressora

No campo **Modelo da impressora**, selecione o seu modelo — a lista está agrupada por marca (Creality, Anycubic, Bambu Lab e Outros). O **consumo médio (W)** é preenchido automaticamente e aparece destacado em verde abaixo do campo.

Se você já mediu o consumo real da sua impressora, edite o campo **Consumo médio** — o aviso passará a indicar que o valor foi ajustado manualmente.

### 2. Informe o filamento

- **Material de referência:** escolha PLA, ABS, PETG, TPU etc. O preço por kg é sugerido, mas pode ser alterado.
- **Preço do filamento:** coloque o valor que você realmente paga por kg (ex.: `89,90`).
- **Quantidade utilizada:** veja os gramas no fatiador, incluindo suportes e purga (ex.: `150`).

### 3. Defina tempo e energia

- **Tempo de impressão:** preencha horas e minutos (ex.: `5` h e `30` min).
- **Valor do kWh:** use o valor da sua conta de luz, já com a bandeira tarifária do mês (ex.: `0,90`).

### 4. Ajuste os custos extras (opcional)

- **Mão de obra:** preparação, remoção de suportes e acabamento.
- **Custos fixos:** bicos, manutenção, energia em standby etc., rateados por peça.
- **Taxa de falhas:** reserva para impressões que dão errado (5% a 10% é comum).

Deixe em `0` o que não se aplicar.

### 5. Embalagem e frete (opcional)

Ative o interruptor para incluir **embalagem por peça** e **frete**. Escolha se o frete será:

- **Repassar ao cliente:** entra no fim do preço, sem lucro nem taxas.
- **Somar ao custo:** entra no custo e também gera lucro.

### 6. Lucro e taxas

- Escolha **lucro em % sobre o custo** ou **valor fixo em R$** e informe o quanto quer ganhar (ex.: `30%`).
- Informe **taxas e impostos** em % (imposto, comissão de marketplace, taxa da maquininha). Elas são acrescentadas ao preço para que o seu lucro não diminua.

### 7. Leia o resultado

O painel lateral mostra:

- **Preço de venda sugerido**
- **Custo total**, **lucro** e **margem real**
- Gráfico com a participação de cada item no preço final
- Detalhamento linha a linha do custo

Use **Copiar resumo** para gerar um texto com os dados do orçamento.

---

## 🧮 Exemplo prático

Usando os valores padrão da calculadora:

| Dado | Valor |
|---|---|
| Impressora | Ender-3 V3 KE (280 W) |
| Filamento | PLA Basic — R$ 89,90/kg, 150 g |
| Tempo | 5h30 |
| Energia | R$ 0,90/kWh |
| Falhas | 5% |
| Lucro | 30% sobre o custo |

**Resultado:**

| Item | Valor |
|---|---|
| Filamento | R$ 13,49 |
| Energia | R$ 1,39 |
| Reserva para falhas | R$ 0,78 |
| **Custo total** | **R$ 15,65** |
| Lucro (30%) | R$ 4,70 |
| **Preço sugerido** | **R$ 20,35** |
| Margem real | 23,1% |

---

## 📐 Como o cálculo funciona

- **Filamento:** `(preço do kg ÷ 1000) × gramas`
- **Energia:** `(consumo em W × horas ÷ 1000) × R$/kWh`
- **Falhas:** `(filamento + energia) × F ÷ (100 − F)`
- **Custo total:** itens acima + mão de obra + custos fixos + embalagem (+ frete, se somado ao custo)
- **Preço:** `(custo + lucro) ÷ (1 − taxas%)`
- **Margem real:** `lucro ÷ preço final`

---

## 💾 Privacidade

Todos os cálculos acontecem no seu navegador. Os campos preenchidos ficam salvos apenas no `localStorage` do aparelho — nenhum dado é enviado para servidores.

---

## 📁 Estrutura do projeto

```text
calculadora de impressão 3d/
├── index.html          # estrutura e formulário
├── styles.css          # tema escuro e layout responsivo
├── app.js              # catálogo, cálculos e persistência
├── docs/               # capturas de tela usadas neste README
│   ├── tela-principal.png
│   ├── painel-resultado.png
│   └── tela-celular.png
└── README.md
```

---

## ▶️ Como executar

Basta abrir o arquivo `index.html` no navegador (duplo clique).

Se preferir servir localmente:

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

---

## ⚠️ Avisos

- O consumo médio por modelo é uma **referência**. Meça o da sua impressora para maior precisão. Para as Bambu Lab, os valores partem das médias divulgadas pelo fabricante em impressões de PLA; para as demais, são estimativas de consumo em operação.
- Os preços de filamento sugeridos são apenas referência — use os seus valores reais.
- A calculadora é para impressoras **FDM (filamento)**; impressoras de resina não são contempladas.
- O valor do kWh varia conforme distribuidora, faixa de consumo e bandeira tarifária.
