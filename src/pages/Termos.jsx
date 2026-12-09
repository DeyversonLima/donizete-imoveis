import React from 'react';
import { motion } from 'framer-motion';

export default function Termos() {
  // Configuração de animação para os blocos de texto surgirem no scroll
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.5 }
  };

  return (
    // Ajustado: bg-white no claro e dark:bg-gray-900 no escuro. Transição suave de cor adicionada.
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
              Termos de Uso
            </h1>
            <p className="text-blue-100 dark:text-#ffffff text-sm md:text-base max-w-xl mx-auto font-medium">
              Última atualização: 17 de Maio de 2026. Este documento rege as regras de navegação e serviços da Donizete Imobiliária.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Conteúdo Jurídico Integrado à Página */}
      {/* Ajustado: dark:prose-invert adicionado para controlar os textos internos automaticamente */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 prose prose-blue dark:prose-invert lg:prose-lg max-w-none">
        
        <motion.p {...fadeInUp} className="lead text-gray-600 dark:text-gray-300 mb-8 text-lg">
          Seja bem-vindo ao portal digital da <strong>Donizete Imobiliária</strong>. Ao navegar, interagir ou utilizar as ferramentas disponibilizadas em nossa plataforma, você concorda de forma irrevogável com os termos, condições e políticas aqui dispostos. Caso discorde de qualquer cláusula, solicitamos que interrompa o uso do site imediatamente.
        </motion.p>

        <hr className="my-8 border-gray-200 dark:border-gray-700" />

        {/* Seção 1 */}
        <motion.section {...fadeInUp} className="mb-12">
          <h2 className="font-display text-xl md:text-2xl font-bold text-primary dark:text-blue-400 mb-4">
            1. Escopo de Aplicação e Aceitação dos Termos
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Estes Termos de Uso aplicam-se a todos os usuários, incluindo visitantes casuais, potenciais clientes compradores ou locatários, proprietários de imóveis parceiros e corretores associados. O aceite digital deste instrumento é requisito indispensável para a fruição de simulações de crédito, agendamento de visitas ou cadastro de propriedades.
          </p>
        </motion.section>

        {/* Seção 2 */}
        <motion.section {...fadeInUp} className="mb-12">
          <h2 className="font-display text-xl md:text-2xl font-bold text-primary dark:text-blue-400 mb-4">
            2. Condições de Uso Qualificado do Portal
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            O usuário compromete-se a utilizar o site estritamente para finalidades lícitas ligadas ao mercado imobiliário. Fica terminantemente proibido:
          </p>
          <ul className="list-disc pl-6 space-y-3 text-gray-600 dark:text-gray-300">
            <li>O uso de robôs, <em className="text-gray-800 dark:text-gray-200">scrapers</em> ou ferramentas automatizadas para extrair dados de imóveis (dados de mercado ou fotos);</li>
            <li>A inserção de informações falsas, simulações fraudulentas ou documentos adulterados nos formulários de contato e propostas;</li>
            <li>Praticar qualquer conduta cibernética que possa comprometer a estabilidade do servidor ou a integridade dos sistemas da Donizete Imobiliária.</li>
          </ul>
        </motion.section>

        {/* Seção 3 */}
        <motion.section {...fadeInUp} className="mb-12">
          <h2 className="font-display text-xl md:text-2xl font-bold text-primary dark:text-blue-400 mb-4">
            3. Propriedade Intelectual e Direitos Autorais
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Todo o ecossistema visual e informativo presente nesta plataforma — incluindo imagens arquitetônicas, vídeos, logomarcas, textos descritivos jornalísticos, códigos-fonte e identidade visual — constituem propriedade intelectual exclusiva da Donizete Imobiliária ou de seus parceiros licenciadores. A reprodução, modificação ou distribuição não autorizada para fins comerciais externos acarretará em sanções civis e criminais cabíveis.
          </p>
        </motion.section>

        {/* Seção 4 */}
        <motion.section {...fadeInUp} className="mb-12">
          <h2 className="font-display text-xl md:text-2xl font-bold text-primary dark:text-blue-400 mb-4">
            4. Isenção de Responsabilidade sobre Anúncios e Valores
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
            A Donizete Imobiliária preza pela máxima fidedignidade dos dados exibidos no site. Contudo, o usuário declara estar ciente de que:
          </p>
          <ul className="list-disc pl-6 space-y-3 text-gray-600 dark:text-gray-300">
            <li>Valores de venda, taxas de condomínio, parcelas de IPTU e disponibilidade de imóveis estão sujeitos a alterações diárias sem aviso prévio, dependendo diretamente da anuência dos proprietários;</li>
            <li>As imagens veiculadas possuem caráter ilustrativo e podem sofrer alterações físicas no decorrer do tempo ou reformas feitas por terceiros;</li>
            <li>A imobiliária não se responsabiliza por eventuais instabilidades técnicas temporárias que interrompam o funcionamento da plataforma.</li>
          </ul>
        </motion.section>

        {/* Seção 5 */}
        <motion.section {...fadeInUp} className="mb-12">
          <h2 className="font-display text-xl md:text-2xl font-bold text-primary dark:text-blue-400 mb-4">
            5. Proteção de Dados e Conformidade com a LGPD
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            A coleta, tratamento e armazenamento de dados pessoais realizados através dos nossos formulários de captação (como nome, telefone, e-mail e dados financeiros para análise de crédito) cumprem integralmente as diretrizes da Lei Geral de Proteção de Dados (Lei nº 13.709/2018). Para mais informações sobre como seus dados são guardados e protegidos, consulte nossa <span className="text-primary dark:text-blue-400 font-semibold underline cursor-pointer">Política de Privacidade</span>.
          </p>
        </motion.section>

        {/* Seção 6 */}
        <motion.section {...fadeInUp} className="mb-12">
          <h2 className="font-display text-xl md:text-2xl font-bold text-primary dark:text-blue-400 mb-4">
            6. Links e Serviços de Terceiros
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Nossa plataforma pode conter redirecionamentos para serviços externos, tais como simuladores de financiamento habitacional bancário (Caixa Econômica, Banco do Brasil, Itaú, etc.) ou mapas de localização (Google Maps). A Donizete Imobiliária não possui ingerência editorial ou técnica sobre tais páginas, ficando isenta de qualquer responsabilidade pelas práticas de privacidade ou transações comerciais efetuadas nesses ambientes externos.
          </p>
        </motion.section>

        {/* Seção 7 */}
        <motion.section {...fadeInUp} className="mb-12">
          <h2 className="font-display text-xl md:text-2xl font-bold text-primary dark:text-blue-400 mb-4">
            7. Alterações Unilaterais do Documento
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Buscando a melhoria contínua e a adequação legislativa, este documento poderá ser revisado ou alterado periodicamente a critério exclusivo da empresa. A nova versão entrará em vigor imediatamente após sua publicação digital. Recomendamos a consulta regular a esta página para ciência de modificações substanciais.
          </p>
        </motion.section>

        {/* Seção 8 */}
        <motion.section {...fadeInUp} className="mb-12">
          <h2 className="font-display text-xl md:text-2xl font-bold text-primary dark:text-blue-400 mb-4">
            8. Foro e Resolução de Conflitos
          </h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            Para a resolução de eventuais litígios ou controvérsias decorrentes da interpretação ou aplicação destes Termos de Uso, as partes elegem o Foro da Comarca de <strong>Brasília, Distrito Federal</strong>, abrindo mão expressa de qualquer outro, por mais privilegiado que venha a ser.
          </p>
        </motion.section>

        {/* Rodapé Interno da Página */}
        <motion.div {...fadeInUp} className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700 text-center text-sm text-gray-500 dark:text-gray-400">
          Dúvidas sobre o funcionamento dos nossos termos? Entre em contato com o nosso setor responsável pelo e-mail:{' '}
          <a href="mailto:juridico@donizeteimobiliaria.com.br" className="text-primary dark:text-blue-400 hover:underline font-medium">
            juridico@donizeteimobiliaria.com.br
          </a>
        </motion.div>
      </div>
    </div>
  );
}