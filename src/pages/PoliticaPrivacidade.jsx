import React from 'react';
import { motion } from 'framer-motion';

export default function PoliticaPrivacidade() {
  // Configuração de animação para os blocos de texto surgirem no scroll
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.5 }
  };

  return (
    // Fundo responsivo ao tema claro/escuro com transição suave
    <div className="pt-20 bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-100 min-h-screen transition-colors duration-300">
      
      {/* Cabeçalho Principal */}
      <div className="bg-primary py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }} 
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
              Política de Privacidade
            </h1>
            <p className="text-blue-100 dark:text-white text-sm md:text-base max-w-xl mx-auto font-medium">
              Última atualização: 17 de Maio de 2026. Saiba como a Donizete Imobiliária protege, trata e respeita os seus dados pessoais.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Conteúdo Jurídico Otimizado e Integrado à Tela */}
      {/* dark:prose-invert garante contraste e leitura perfeita de listas e parágrafos no modo escuro */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 prose prose-blue dark:prose-invert lg:prose-lg max-w-none">
        
        <motion.p {...fadeInUp} className="lead text-gray-600 dark:text-gray-300 mb-8 text-lg">
          Na <strong>Donizete Imobiliária</strong>, privacidade e transparência são valores fundamentais. Esta Política de Privacidade descreve de forma clara e acessível como coletamos, armazenamos, utilizamos e protegemos as suas informações pessoais, em estrita conformidade com a <strong>Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018)</strong>.
        </motion.p>

        <hr className="my-8 border-gray-200 dark:border-gray-700" />

        {/* Seção 1 */}
        <motion.section {...fadeInUp} className="mb-12">
          <h2 className="font-display text-xl md:text-2xl font-bold text-primary dark:text-blue-400 mb-4">
            1. Natureza e Escopo da Coleta de Dados
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            Coletamos informações necessárias para viabilizar a prestação de serviços imobiliários e personalizar sua experiência em nosso portal. Esses dados podem ser divididos em:
          </p>
          <ul className="list-disc pl-6 space-y-3 text-gray-600 dark:text-gray-300">
            <li><strong>Dados Identificatórios:</strong> Nome completo, CPF, RG, estado civil e profissão (quando houver avanço em propostas contratuais);</li>
            <li><strong>Dados de Informação e Contato:</strong> Endereço de e-mail, número de telefone/WhatsApp e endereço residencial atual;</li>
            <li><strong>Dados de Preferência Imobiliária:</strong> Perfil de imóveis pesquisados, faixas de preço de interesse, bairros pretendidos e tipologias de preferência;</li>
            <li><strong>Dados Técnicos Automáticos:</strong> Endereço IP, tipo de navegador, geolocalização aproximada e comportamento de navegação no site (coletados via cookies).</li>
          </ul>
        </motion.section>

        {/* Seção 2 */}
        <motion.section {...fadeInUp} className="mb-12">
          <h2 className="font-display text-xl md:text-2xl font-bold text-primary dark:text-blue-400 mb-4">
            2. Finalidade do Tratamento das Informações
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            O tratamento dos seus dados pessoais baseia-se em bases legais legítimas, como a execução de contratos ou o legítimo interesse, operando para os seguintes fins:
          </p>
          <ul className="list-disc pl-6 space-y-3 text-gray-600 dark:text-gray-300">
            <li>Promover o atendimento personalizado e agendar visitas aos imóveis selecionados;</li>
            <li>Realizar análises de crédito preliminares e simulações de financiamento habitacional junto a instituições bancárias parceiras;</li>
            <li>Enviar alertas de novos imóveis que correspondam estritamente aos filtros salvos ou intenções de busca manifestadas por você;</li>
            <li>Garantir a segurança digital de nossa plataforma contra fraudes, acessos maliciosos e ataques cibernéticos.</li>
          </ul>
        </motion.section>

        {/* Seção 3 */}
        <motion.section {...fadeInUp} className="mb-12">
          <h2 className="font-display text-xl md:text-2xl font-bold text-primary dark:text-blue-400 mb-4">
            3. Compartilhamento Restrito com Terceiros
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            A Donizete Imobiliária não comercializa, aluga ou cede seus dados pessoais a terceiros para fins publicitários. O compartilhamento ocorre exclusivamente em cenários operacionais essenciais: (i) com instituições financeiras parceiras para fins de aprovação de crédito imobiliário; (ii) com cartórios e assessorias jurídicas para a confecção e registro de contratos de compra, venda ou locação; e (iii) quando exigido por ordem judicial ou cumprimento de obrigação legal.
          </p>
        </motion.section>

        {/* Seção 4 */}
        <motion.section {...fadeInUp} className="mb-12">
          <h2 className="font-display text-xl md:text-2xl font-bold text-primary dark:text-blue-400 mb-4">
            4. Protocolos de Segurança da Informação
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Implementamos rígidas medidas técnicas, organizacionais e administrativas de segurança para proteger suas informações contra perdas, interceptações ilegais, acessos não autorizados e modificações. Utilizamos criptografia SSL (HTTPS) em todo o tráfego de dados do site, firewalls atualizados e servidores em nuvem de alta confiabilidade com controle restrito de acesso interno.
          </p>
        </motion.section>

        {/* Seção 5 */}
        <motion.section {...fadeInUp} className="mb-12">
          <h2 className="font-display text-xl md:text-2xl font-bold text-primary dark:text-blue-400 mb-4">
            5. Gestão de Cookies e Tecnologias de Rastreamento
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Utilizamos cookies para entender como você interage com o portal, lembrar de suas preferências de pesquisa e otimizar a velocidade de carregamento. Você possui total autonomia para configurar o seu navegador de internet para recusar todos os cookies ou alertar quando um cookie estiver sendo enviado. Contudo, desativar essas tecnologias pode limitar o funcionamento de ferramentas interativas do nosso site.
          </p>
        </motion.section>

        {/* Seção 6 */}
        <motion.section {...fadeInUp} className="mb-12">
          <h2 className="font-display text-xl md:text-2xl font-bold text-primary dark:text-blue-400 mb-4">
            6. Direitos do Titular dos Dados (Garantias LGPD)
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            Em conformidade com o artigo 18 da LGPD, o usuário, na qualidade de titular dos dados pessoais, pode exercer os seguintes direitos a qualquer momento mediante requisição expressa:
          </p>
          <ul className="list-disc pl-6 space-y-3 text-gray-600 dark:text-gray-300">
            <li>Confirmar a existência de tratamento e acessar os dados guardados em nossos sistemas;</li>
            <li>Solicitar a correção de dados incompletos, inexatos ou desatualizados;</li>
            <li>Requerer a anonimização, bloqueio ou eliminação de dados que considere desnecessários ou tratados em desconformidade com a lei;</li>
            <li>Revogar o consentimento previamente concedido para o envio de comunicações de marketing e newsletters.</li>
          </ul>
        </motion.section>

        {/* Seção 7 */}
        <motion.section {...fadeInUp} className="mb-12">
          <h2 className="font-display text-xl md:text-2xl font-bold text-primary dark:text-blue-400 mb-4">
            7. Canal de Atendimento e Encarregado de Dados (DPO)
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Para exercer qualquer um dos seus direitos listados acima, tirar dúvidas sobre as nossas práticas ou enviar sugestões, você pode entrar em contato direto com o nosso Encarregado de Proteção de Dados (DPO) por meio do canal de atendimento exclusivo.
          </p>
        </motion.section>

        {/* Rodapé Interno da Página */}
        <motion.div {...fadeInUp} className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700 text-center text-sm text-gray-500 dark:text-gray-400">
          Contato Exclusivo sobre Privacidade:{' '}
          <a href="mailto:dpo@donizeteimobiliaria.com.br" className="text-primary dark:text-blue-400 hover:underline font-medium">
            dpo@donizeteimobiliaria.com.br
          </a>
        </motion.div>
      </div>
    </div>
  );
}