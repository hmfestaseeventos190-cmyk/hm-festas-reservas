HM FESTAS E EVENTOS — SISTEMA DE RESERVAS
=========================================

O que esta versão faz
- Mostra o calendário público com datas bloqueadas indisponíveis.
- Área administrativa protegida por senha.
- Permite bloquear e liberar datas; a mudança é salva no servidor e aparece para todos os visitantes.
- Envia solicitação com data selecionada ao WhatsApp do HM.
- Mantém a galeria e a identidade visual com as fotos e a logo recebidas.

IMPORTANTE
Este pacote é uma aplicação pronta para publicação, mas ainda NÃO está publicada na internet.
Para funcionar para todos, precisa ser hospedada em um serviço que mantenha armazenamento persistente.
O arquivo render.yaml está preparado como configuração inicial para Render com disco persistente.
O plano/serviço de hospedagem pode ter custo.

PUBLICAÇÃO (Render)
1. Crie uma conta no Render e conecte um repositório Git contendo esta pasta.
2. Escolha New > Blueprint e selecione o arquivo render.yaml.
3. Defina ADMIN_PASSWORD como uma senha forte e exclusiva no painel do serviço.
4. Publique o serviço e abra o endereço HTTPS fornecido pelo Render.
5. Teste a área "Área do responsável · gerenciar datas": entre com a senha, selecione uma data futura e bloqueie/libere.
6. Abra o endereço em outro celular/computador para confirmar que o calendário público mostra a mesma alteração.

SEGURANÇA E OPERAÇÃO
- Não compartilhe a senha administrativa com clientes.
- Use HTTPS (o Render fornece HTTPS).
- Faça backup periódico de /var/data/availability.json.
- O calendário controla datas indisponíveis; ele não confirma pagamento nem reserva automaticamente.
- A solicitação pelo WhatsApp continua dependendo da confirmação manual da equipe.

CONFIGURAÇÃO
- WhatsApp atualmente configurado: +55 67 99844-3537.
- Para alterar, edite whatsappNumber no arquivo public/index.html.
- A senha administrativa não está gravada no pacote; configure ADMIN_PASSWORD no ambiente de hospedagem.
