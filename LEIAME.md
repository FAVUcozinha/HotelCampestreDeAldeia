# Hotel Campestre de Aldeia: site

Site informativo com solicitação de reserva pelo WhatsApp. São arquivos simples, sem banco de dados, e funcionam em qualquer hospedagem.

## Estrutura

```
hotel-site/
├── index.html                 Página do site
├── assets/
│   ├── css/site.css           Visual (computador, tablet e celular)
│   ├── js/content.js          ★ TEXTOS, FOTOS, TELEFONE E WHATSAPP: edite aqui
│   ├── js/site.js             Funcionamento: menu, galerias, vídeo e reserva
│   ├── img/                   Fotos melhoradas (NOME.jpg = grande, NOME-sm.jpg = leve) e logos
│   ├── video/                 Vídeo da capa (hotel.mp4 no computador, hotel-mobile.mp4 no celular)
│   └── fonts/                 Montserrat e Cormorant Garamond (licença livre OFL)
└── LEIAME.md
```

## Organização da página

1. **Capa:** vídeo do hotel, nome e localização. No computador, logo abaixo, há uma barra rápida de reserva (datas, hóspedes e quartos).
2. **O Hotel:** apresentação e números (temperatura, altitude e distâncias).
3. **Acomodações:** comodidades, os 4 tipos de acomodação (cada um abre uma janela com fotos e o botão de reserva) e as informações das diárias.
4. **Lazer:** os 12 destaques do site original com ícones e uma galeria de fotos.
5. **Gastronomia:** café da manhã, bar e restaurante e diária completa.
6. **Eventos:** tabela dos salões (dimensões e área), fotos e pedido de orçamento pelo WhatsApp.
7. **Localização:** texto, distâncias, endereço e mapa.
8. **Chamada final e rodapé:** contato e redes sociais.

A barra **Reserve sua acomodação** fica fixa no rodapé da tela e abre o painel de reserva, que sobe de baixo.

## Reserva

O cliente informa:

- **Datas e horários:** check-in e check-out, com horário previsto de chegada e de saída.
- **Quartos:** um ou mais, cada um com acomodação, adultos e crianças. O Duplo aceita até 2 pessoas e o Triplo até 3.
- **Tipo de diária:** com café da manhã ou completa.
- **Dados:** nome e observações.

Ao enviar, abre o WhatsApp do hotel com a mensagem organizada. O site não mostra preços e não guarda dados.

## Fotos e vídeo

- **Fotos:** foram ampliadas 4 vezes com inteligência artificial (Real-ESRGAN) a partir das originais do site. Isso deixa as imagens mais nítidas e com menos ruído de compressão. As fotos que eram muito pequenas (370 px) ficaram bem melhores, mas não chegam à qualidade de uma foto nova.
- **Vídeo:**
  - **Letreiros removidos:** o vídeo original tem textos gravados na imagem ("Bem-Vindos", "Vasta área plana"…), que foram retirados por recorte.
  - **Duas versões:** uma larga para o computador e uma vertical para o celular.
  - **Tratamento:** a transição borrada do final foi cortada, e o vídeo recebeu redução de ruído, ajuste de cor e nitidez.
  - **Limite:** o original tem só 652 × 358 pixels. Para um resultado realmente premium, o ideal é gravar imagens novas em 4K.

## Alterar conteúdo

Abra `assets/js/content.js` num editor de texto e altere o que estiver entre aspas. Por exemplo, o WhatsApp que recebe as reservas fica em `whatsapp: "5581999742429"` (só números, com 55 e DDD).

Para trocar uma foto, salve a nova em `assets/img/` com o mesmo nome, nas duas versões: `NOME.jpg`, com até 2400 px de largura, e `NOME-sm.jpg`, com até 1200 px.

## Colocar no ar

Envie a pasta `hotel-site` inteira para a hospedagem, mantendo a estrutura. O `index.html` é a página inicial.
