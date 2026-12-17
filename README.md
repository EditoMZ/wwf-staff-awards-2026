# WWF Moçambique · Staff Recognition Awards 2026

Aplicação de votação (PWA) para o Dia de Encerramento de Natal. Abre a partir de um link simples, sem conta, e pode ser instalada no ecrã inicial do telemóvel.

- 8 categorias com os nomeados do documento oficial, abstenção por categoria, exemplo opcional.
- Um voto por nome e um voto por telemóvel; ninguém vota em si próprio.
- Boletins confidenciais: só a comissão (contas Google autorizadas) os lê.
- Código do evento opcional, anunciado na sala, para impedir votos de fora.
- Painel da comissão: participação ao vivo, encerrar votação, revelar os vencedores categoria a categoria em todos os telemóveis, copiar resultados e boletins (CSV), apagar votos de teste.

Pré-visualização sem servidor: abra `index.html?mock` (dados de teste em memória).

## Configuração (cerca de 15 minutos)

### 1. Firebase (base de dados gratuita)
1. Em https://console.firebase.google.com crie um projecto (pode desactivar o Google Analytics).
2. **Build > Authentication > Get started**. Em *Sign-in method* active **Anonymous** e **Google**.
3. **Build > Firestore Database > Create database**, modo *production*, região mais próxima (ex.: `africa-south1` Joanesburgo).
4. Em Firestore, separador **Rules**: cole o conteúdo de `firestore.rules`, troque `comissao@exemplo.org` pelos e-mails Google da comissão (ex.: `['nome1@gmail.com', 'nome2@wwf.org.mz']`) e clique **Publish**.
5. **Project settings (engrenagem) > Your apps > Web (</>)**: registe a app e copie o objecto `firebaseConfig` para o ficheiro `config.js`.

### 2. Publicar no GitHub Pages
1. Coloque estes ficheiros num repositório **público** do GitHub.
2. **Settings > Pages**: *Source* = `Deploy from a branch`, branch `main`, pasta `/ (root)`. Em 1 a 2 minutos o link fica activo: `https://<utilizador>.github.io/<repositório>/`.
3. No Firebase, **Authentication > Settings > Authorized domains**: adicione `<utilizador>.github.io` (necessário para o acesso da comissão com Google).

### 3. Testar antes do dia
1. Abra o link, vote como teste.
2. No fundo da página toque **Acesso da comissão** e entre com uma conta Google autorizada.
3. No separador **Comissão**: veja o voto, experimente encerrar e revelar, e depois **Apagar todos os votos**.

## No dia
1. (Opcional) Defina um código do evento no painel e anuncie-o.
2. Partilhe o link (ou um QR code) com o pessoal.
3. Acompanhe "Quem ainda não votou" e encerre a votação.
4. Projecte o separador de votação (não o painel) e use **Revelar** no painel, noutro dispositivo, para cada prémio.

## Notas
- "(2 pessoas)" no documento foi interpretado como 2 vencedores (categorias 1 a 5) e "(1 pessoa)" como 1 vencedor (6 a 8). Empates partilham o lugar.
- A escolha do nome é por confiança: um nome só pode votar uma vez, mas a aplicação não verifica a identidade. O código do evento e a lista "quem ainda não votou" ajudam a detectar abusos.
- O SDK do Firebase (v13.4.0) está incluído em `vendor/`.
