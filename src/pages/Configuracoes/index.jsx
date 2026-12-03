import styles from "./index.module.css";
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from "react";
import { useTheme } from "../../Tema/themeContext.jsx";

import {
  Settings,
  User,
  Star,
  Sun,
  Moon,
  Monitor,
  Lock,
  Smartphone,
  Bell,
  Shield,
  ChevronRight,
  LogOut,
  X,
} from "lucide-react";

const documentos = {
  privacidade: {
    titulo: "Política de Privacidade",
    secoes: [
      ["A presente Política de Privacidade tem como objetivo apresentar as diretrizes relacionadas à coleta, à utilização, ao armazenamento e à proteção dos dados pessoais dos usuários da plataforma READDO. O sistema consiste em uma aplicação web desenvolvida para incentivar a leitura, a escrita e a interação entre usuários por meio de recursos digitais e elementos de gamificação.", "Esta política foi elaborada considerando as características e as funcionalidades previstas para a plataforma, bem como as disposições da Lei nº 13.709/2018, denominada Lei Geral de Proteção de Dados Pessoais (LGPD). Seu propósito é esclarecer quais informações poderão ser tratadas, para quais finalidades serão utilizadas e quais são os direitos dos titulares dos dados.", "Considerando que o READDO ainda se encontra em desenvolvimento e não foi disponibilizado oficialmente ao público, as disposições desta política deverão ser revisadas e atualizadas antes de sua publicação, de acordo com as funcionalidades efetivamente implementadas e os procedimentos adotados para o tratamento de dados pessoais."],
      ["1. Dados pessoais tratados", "Para possibilitar a criação de contas e a utilização das funcionalidades disponíveis, o READDO poderá tratar informações pessoais fornecidas pelos próprios usuários ou geradas durante a utilização da plataforma.", "As informações estão organizadas nas seguintes categorias:", "Dados de cadastro: nome, endereço de e-mail e senha utilizados para a criação e a autenticação da conta.", "Dados de perfil: imagem de perfil, biografia e outras informações que o usuário optar por disponibilizar em sua conta.", "Dados relacionados às obras: informações referentes às obras cadastradas pelos usuários, como título, sinopse, gênero, imagem e conteúdo dos capítulos.", "Dados de leitura: informações relacionadas às obras acessadas, aos capítulos consultados, aos favoritos e ao progresso de leitura.", "Dados de interação: comentários, mensagens e demais informações compartilhadas pelos usuários.", "Dados de gamificação: informações referentes às missões, à pontuação, aos níveis, à experiência acumulada e às conquistas registradas no sistema.", "A coleta e o tratamento dessas informações deverão se limitar ao necessário para disponibilizar as funcionalidades da plataforma. Dados técnicos adicionais, como endereço IP, informações do dispositivo e cookies, somente serão tratados caso sejam efetivamente coletados e utilizados pelo sistema, com a devida informação aos usuários."],
      ["2. Finalidade do tratamento dos dados", "Os dados pessoais tratados pelo READDO poderão ser utilizados para realizar o cadastro, a identificação e a autenticação dos usuários; permitir o acesso às contas e o gerenciamento dos perfis; disponibilizar as funcionalidades de leitura, escrita e publicação de obras; armazenar e organizar obras, capítulos e conteúdos; organizar obras favoritas e acompanhar o progresso de leitura; registrar comentários e possibilitar a interação; registrar missões, pontuações, níveis e conquistas; realizar a manutenção, a correção de erros e o aprimoramento das funcionalidades; e atender solicitações relacionadas à utilização da plataforma e ao exercício dos direitos dos titulares.", "O tratamento deverá ocorrer de acordo com as finalidades informadas e com as bases legais aplicáveis previstas na LGPD, respeitando os princípios da finalidade, adequação, necessidade, transparência e segurança."],
      ["3. Armazenamento e proteção dos dados", "As informações utilizadas pela aplicação serão organizadas e armazenadas em banco de dados relacional, utilizando o sistema gerenciador MySQL, conforme a estrutura tecnológica adotada no desenvolvimento do READDO.", "A plataforma deverá adotar medidas técnicas e administrativas adequadas para proteger os dados pessoais contra acessos não autorizados, perda, alteração indevida, divulgação ou qualquer forma de tratamento inadequado.", "No processo de autenticação, as senhas deverão ser armazenadas por meio de mecanismos de hash, utilizando o algoritmo bcrypt quando implementado, evitando sua manutenção em texto simples no banco de dados.", "O acesso às informações deverá ser restrito às pessoas e aos sistemas que necessitem desses dados para a operação, manutenção e administração da aplicação. Apesar da adoção de medidas de proteção, nenhum sistema conectado à internet está completamente livre de riscos."],
      ["4. Compartilhamento de dados", "O READDO não terá como finalidade a comercialização de dados pessoais de seus usuários.", "O compartilhamento de informações poderá ocorrer quando necessário para a disponibilização das funcionalidades da plataforma, mediante utilização de serviços tecnológicos de terceiros, desde que essa utilização seja efetivamente adotada e respeite a legislação aplicável.", "Os dados também poderão ser compartilhados quando houver obrigação legal, determinação de autoridade competente ou outra hipótese autorizada pela legislação. As informações e os conteúdos disponibilizados publicamente pelos usuários poderão ser visualizados por outros participantes, conforme as funcionalidades e configurações disponíveis."],
      ["5. Conteúdos produzidos pelos usuários", "As obras, os capítulos, os comentários e demais conteúdos publicados no READDO são de responsabilidade de seus respectivos autores. A publicação de conteúdos não representa a transferência da autoria ou dos direitos autorais dos usuários para o READDO.", "Ao utilizar os recursos de publicação, o usuário autoriza a disponibilização de seus conteúdos dentro da plataforma, exclusivamente na medida necessária para permitir o funcionamento das funcionalidades escolhidas, respeitando os direitos autorais e a propriedade intelectual de seus criadores.", "Os usuários deverão publicar somente materiais de sua autoria ou para os quais possuam autorização de utilização, respeitando os direitos de terceiros."],
      ["6. Direitos dos titulares dos dados", "Nos termos da Lei Geral de Proteção de Dados Pessoais (LGPD), os titulares poderão exercer os direitos previstos na legislação, conforme as condições e exceções aplicáveis, incluindo confirmação da existência de tratamento; acesso aos dados pessoais; correção de informações incompletas, inexatas ou desatualizadas; anonimização, bloqueio ou eliminação de dados desnecessários; eliminação dos dados tratados com base no consentimento; informações sobre o compartilhamento; e revogação do consentimento, quando essa for a base legal utilizada.", "As solicitações deverão ser encaminhadas pelo canal de contato disponibilizado pela plataforma, permitindo a identificação do titular e a análise do pedido conforme as exigências legais."],
      ["7. Retenção e exclusão dos dados", "Os dados pessoais deverão ser mantidos pelo período necessário para atender às finalidades para as quais foram coletados, respeitando os prazos e as hipóteses de conservação estabelecidos pela legislação.", "O usuário poderá solicitar o encerramento de sua conta e a exclusão dos dados pessoais associados, por meio do canal de atendimento disponibilizado pelo READDO. Após o recebimento da solicitação, os dados deverão ser analisados considerando eventuais obrigações legais ou outras hipóteses que autorizem sua conservação."],
      ["8. Serviços e links externos", "O READDO poderá utilizar serviços e fontes externas para complementar determinadas funcionalidades. Esses serviços poderão possuir suas próprias políticas de privacidade e condições de utilização, que deverão ser consultadas pelos usuários quando houver interação direta com tais ambientes.", "A plataforma não deverá assumir responsabilidade pelas práticas de tratamento de dados realizadas por serviços externos independentes, sem prejuízo das responsabilidades que lhe forem atribuídas pela legislação aplicável."],
      ["9. Dados de crianças e adolescentes", "Caso a plataforma disponibilize futuramente funcionalidades destinadas especificamente a crianças e adolescentes, deverão ser adotadas medidas adicionais de proteção de dados pessoais, considerando a legislação brasileira e, especialmente, o artigo 14 da LGPD. O tratamento deverá observar o melhor interesse, além das condições legais aplicáveis à faixa etária dos usuários."],
      ["10. Alterações nesta Política de Privacidade", "Esta Política de Privacidade poderá ser atualizada em razão de alterações nas funcionalidades do READDO, mudanças nos procedimentos de tratamento de dados ou modificações na legislação aplicável. Sempre que ocorrerem mudanças relevantes, uma versão atualizada deverá ser disponibilizada na plataforma, com indicação da data da última revisão."],
      ["11. Contato", "Em caso de dúvidas, solicitações ou questionamentos relacionados ao tratamento de dados pessoais, os usuários poderão entrar em contato pelo endereço eletrônico tccreaddo@gmail.com. Antes da disponibilização pública da plataforma, deverão ser identificados os responsáveis pelo tratamento dos dados pessoais e, quando aplicável, o canal destinado ao atendimento das solicitações dos titulares."]
    ]
  },
  termos: {
    titulo: "Termos de Uso",
    secoes: [
      ["Os presentes Termos de Uso estabelecem as condições para acesso e utilização da plataforma READDO, uma aplicação web desenvolvida com o objetivo de incentivar a leitura, a escrita e a interação entre usuários por meio de funcionalidades digitais e recursos de gamificação.", "Ao criar uma conta ou utilizar a plataforma, o usuário declara estar ciente das condições descritas neste documento. Caso não concorde com alguma delas, deverá deixar de utilizar o serviço."],
      ["1. Objetivo da plataforma", "O READDO tem como finalidade oferecer um ambiente digital no qual os usuários possam acessar obras, acompanhar atividades de leitura, produzir conteúdos escritos e interagir com outros participantes. Entre as funcionalidades propostas estão cadastro e gerenciamento de perfil; pesquisa e acesso às obras; organização de obras favoritas; leitura de capítulos; criação, edição e gerenciamento de obras; publicação de comentários; comunicação; e realização de missões para obtenção de pontos, níveis e conquistas.", "A disponibilidade de cada funcionalidade poderá variar conforme o estágio de desenvolvimento e as atualizações da plataforma."],
      ["2. Cadastro e responsabilidade da conta", "Para utilizar as funcionalidades que exigem identificação, o usuário deverá realizar seu cadastro, fornecendo informações verdadeiras e mantendo seus dados atualizados.", "O usuário será responsável por manter a confidencialidade de suas credenciais de acesso e por todas as atividades realizadas por meio de sua conta. Caso identifique acesso não autorizado ou atividade suspeita, deverá comunicar a equipe responsável pelo READDO.", "Não é permitido criar contas com informações falsas, utilizar a identidade de terceiros ou acessar contas sem autorização."],
      ["3. Responsabilidades dos usuários", "Ao utilizar o READDO, o usuário compromete-se a utilizar a plataforma de maneira ética e adequada; respeitar os demais usuários e seus direitos; publicar somente conteúdos que possua autorização para compartilhar; respeitar direitos autorais e propriedade intelectual; não praticar atividades ilegais; não divulgar informações pessoais de terceiros sem autorização; não acessar indevidamente contas, dados ou recursos restritos; e não prejudicar o funcionamento ou a segurança da plataforma.", "O usuário também deverá evitar comportamentos que comprometam a experiência dos demais participantes, como assédio, ameaças, discriminação, perseguição, mensagens abusivas e conteúdos maliciosos."],
      ["4. Publicação de obras e conteúdos", "Os usuários poderão criar, editar e publicar obras, capítulos e comentários, de acordo com as funcionalidades disponíveis. O conteúdo produzido e publicado pertence ao respectivo autor, que permanece responsável por sua originalidade, legalidade e conformidade com os direitos de terceiros.", "Ao publicar um conteúdo, o usuário autoriza sua exibição e disponibilização dentro da plataforma, exclusivamente na medida necessária para permitir o funcionamento dos recursos utilizados, sem transferência de titularidade ou direitos autorais ao READDO.", "É proibida a publicação de conteúdos que violem direitos autorais; apresentem ameaças, discurso de ódio, discriminação ou assédio; contenham materiais ilegais; divulguem dados pessoais de terceiros sem autorização; tenham finalidade de prejudicar usuários ou a plataforma; ou comprometam a segurança do sistema."],
      ["5. Interação e comunicação entre usuários", "Os recursos de comentários, conversas e demais formas de interação deverão ser utilizados de maneira respeitosa. Cada usuário será responsável pelas mensagens e informações que compartilhar.", "Não serão permitidas práticas de perseguição, intimidação, ameaças, divulgação não autorizada de informações pessoais ou utilização dos canais de comunicação para atividades ilícitas. A equipe responsável poderá analisar denúncias e adotar medidas compatíveis com a gravidade da situação."],
      ["6. Moderação e medidas administrativas", "O READDO poderá analisar conteúdos e atividades denunciados ou identificados como incompatíveis com estes Termos de Uso. Quando necessário, poderão ser adotadas medidas como orientação ou advertência; remoção ou ocultação de conteúdo inadequado; restrição temporária de funcionalidades; suspensão ou encerramento da conta em casos graves ou de reincidência."],
      ["7. Direitos autorais e propriedade intelectual", "A estrutura, a identidade visual, os elementos gráficos, os recursos de software e os demais materiais desenvolvidos especificamente para o READDO são protegidos pela legislação aplicável. Não é permitido copiar, modificar, distribuir ou utilizar esses elementos de maneira não autorizada.", "As obras e os textos produzidos pelos usuários continuam pertencendo aos seus respectivos autores. O uso desses conteúdos pela plataforma deverá se limitar ao necessário para disponibilizar as funcionalidades escolhidas."],
      ["8. Disponibilidade e atualizações", "O READDO poderá passar por atualizações, manutenções e modificações destinadas a corrigir erros, melhorar a segurança ou acrescentar funcionalidades. A plataforma poderá apresentar indisponibilidades temporárias em razão de problemas técnicos, manutenção ou fatores externos. Determinadas funcionalidades poderão ser alteradas, suspensas ou disponibilizadas gradualmente."],
      ["9. Serviços e conteúdos de terceiros", "A plataforma poderá utilizar ou apresentar conteúdos e serviços fornecidos por terceiros, como ferramentas de integração e fontes externas de informações sobre obras. Esses serviços possuem suas próprias condições de uso e políticas de privacidade. O READDO não será responsável por alterações, falhas ou indisponibilidades que estejam fora de seu controle."],
      ["10. Funcionalidades gratuitas e pagas", "Caso sejam disponibilizados diferentes planos de utilização, suas características, limitações, benefícios e valores deverão ser apresentados de maneira clara antes da contratação. A existência de planos, anúncios ou recursos adicionais dependerá de sua efetiva implementação e divulgação oficial pela plataforma."],
      ["11. Encerramento da conta", "O usuário poderá solicitar o encerramento de sua conta por meio dos canais disponibilizados pelo READDO. A equipe responsável poderá suspender ou encerrar contas que violem estes Termos de Uso ou comprometam a segurança e o funcionamento da plataforma, observadas as disposições legais aplicáveis. A exclusão da conta e dos dados associados deverá respeitar a Política de Privacidade e as obrigações legais."],
      ["12. Limitação de responsabilidade", "O READDO busca oferecer um ambiente funcional e seguro para leitura, escrita e interação. Entretanto, não garante que a plataforma estará disponível de maneira ininterrupta ou livre de falhas técnicas. Os usuários são responsáveis pelos conteúdos que publicam e pelas interações que realizam."],
      ["13. Alterações nos Termos de Uso", "Estes Termos de Uso poderão ser modificados para acompanhar atualizações da plataforma, inclusão de novas funcionalidades ou alterações na legislação. A versão atualizada deverá ser disponibilizada aos usuários por meio da plataforma."],
      ["14. Legislação aplicável", "Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil, especialmente pelas normas aplicáveis à proteção de dados pessoais, aos direitos autorais e à utilização de serviços digitais. Eventuais conflitos deverão ser tratados conforme a legislação brasileira e perante o foro competente."],
      ["15. Contato", "Em caso de dúvidas, solicitações ou denúncias relacionadas à utilização da plataforma, o usuário poderá entrar em contato pelo e-mail tccreaddo@gmail.com."]
    ]
  }
};


const aparencia = [
  {
    titulo: "Modo Claro",
    descricao: "Tema padrão do Readduo",
    valor: "claro",
    icone: <Sun size={28} />,
  },
  {
    titulo: "Modo Escuro",
    descricao: "Ideal para leituras noturnas",
    valor: "escuro",
    icone: <Moon size={28} />,
  },
];

function Configuracoes() {
  const { tema, setTema } = useTheme();
  const navigate = useNavigate();
  const [documentoAberto, setDocumentoAberto] = useState(null);
  const [ajudaVisivel, setAjudaVisivel] = useState(false);

  useEffect(() => {
    if (!documentoAberto) return undefined;
    const fecharComEsc = (evento) => evento.key === "Escape" && setDocumentoAberto(null);
    document.addEventListener("keydown", fecharComEsc);
    return () => document.removeEventListener("keydown", fecharComEsc);
  }, [documentoAberto]);

  return (
    <div className={styles.container}>

      {/* Cabeçalho */}

      <div className={styles.header}>
        <div className={styles.titulo}>
          <Settings />
          <h1>Configurações</h1>
        </div>

        <p>
          Gerencie sua conta, personalize sua experiência e ajuste suas
          preferências.
        </p>
      </div>

      {/* Layout */}

      <div className={styles.layout}>

        {/* Coluna Esquerda */}

        <div className={styles.left}>

          {/* Aparência */}

          <section className={styles.card}>

            <div className={styles.cardHeader}>
              <h3>Aparência</h3>

              <p>
                Escolha como deseja visualizar o Readduo.
              </p>
            </div>

            <div className={styles.temas}>

              {aparencia.map((item) => {

                const ativo = tema === item.valor;

                return (
                  <button
                    key={item.valor}
                    className={`${styles.tema} ${
                      ativo ? styles.temaAtivo : ""
                    }`}
                    onClick={() => setTema(item.valor)}
                  >

                    <div className={styles.temaIcone}>
                      {item.icone}
                    </div>

                    <strong>
                      {item.titulo}
                    </strong>

                    <span>
                      {item.descricao}
                    </span>

                  </button>
                );

              })}

            </div>

          </section>

        </div>

        {/* Coluna Direita */}

        <div className={styles.right}>


          {/* Sobre */}

          <section className={styles.sideCard}>

            <div className={styles.cardHeader}>
              <h3>Sobre o Readduo</h3>
            </div>

            <div className={styles.sobre}>

              <div className={styles.sobreItem}>
                <User size={18} />
                <span>Conta Premium: Não</span>
              </div>

              <div className={styles.sobreItem}>
                <Star size={18} />
                <span>Versão 1.0.0</span>
              </div>

              <div className={styles.sobreItem}>
                <Settings size={18} />
                <span>Última atualização: Hoje</span>
              </div>

            </div>

          </section>

          {/* Atalhos */}

          <section className={styles.sideCard}>

            <div className={styles.cardHeader}>
              <h3>Atalhos</h3>
            </div>

            <button className={styles.atalho} onClick={() => navigate("/Perfil")}>
              <p>Editar Perfil</p>
              <ChevronRight size={18} />
            </button>

            <button className={styles.atalho} onClick={() => setAjudaVisivel((visivel) => !visivel)}>
              <div className={styles.atalhoTexto}>
                <p>Central de Ajuda</p>
                {ajudaVisivel && <span>tccreaddo@gmail.com</span>}
              </div>
              <ChevronRight size={18} />
            </button>

            <button className={styles.atalho} onClick={() => setDocumentoAberto("privacidade")}>
              <p>Política de Privacidade</p>
              <ChevronRight size={18} />
            </button>

            <button className={styles.atalho} onClick={() => setDocumentoAberto("termos")}>
              <p>Termos de Uso</p>
              <ChevronRight size={18} />
            </button>

          </section>

          <button className={styles.Btn}
          onClick={() => navigate("/") }>
  
          <div className={styles.sign}><LogOut aria-hidden="true" /></div>
          
          <div className={styles.text}>Sair</div>
        </button>

        </div>

      </div>

      {documentoAberto && (
        <div className={styles.overlay} onMouseDown={(evento) => evento.target === evento.currentTarget && setDocumentoAberto(null)}>
          <section className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="documento-titulo">
            <header className={styles.modalHeader}>
              <h2 id="documento-titulo">{documentos[documentoAberto].titulo}</h2>
              <button className={styles.fecharModal} onClick={() => setDocumentoAberto(null)} aria-label="Fechar documento">
                <X size={20} />
              </button>
            </header>
            <div className={styles.modalConteudo}>
              {documentos[documentoAberto].secoes.map((secao, indice) => (
                <section key={`${documentoAberto}-${indice}`} className={styles.modalSecao}>
                  {secao.map((paragrafo, paragrafoIndice) => paragrafoIndice === 0 && /^\d+\./.test(paragrafo) ? (
                    <h3 key={paragrafo}>{paragrafo}</h3>
                  ) : <p key={paragrafo}>{paragrafo}</p>)}
                </section>
              ))}
            </div>
          </section>
        </div>
      )}

    </div>
  );
}

export default Configuracoes;
