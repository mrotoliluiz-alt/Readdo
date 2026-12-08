
import styles from "./index.module.css";
import { useEffect, useRef, useState } from "react";
import CardLivro from "../../componentes/CardLivro";
import api from "../../services/api";

import {
  House,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// Embaralha a lista para que cada carregamento apresente livros diferentes.
const embaralharLivros = (livros) => {
  const livrosEmbaralhados = [...livros];

  for (let indice = livrosEmbaralhados.length - 1; indice > 0; indice -= 1) {
    const indiceAleatorio = Math.floor(Math.random() * (indice + 1));
    [livrosEmbaralhados[indice], livrosEmbaralhados[indiceAleatorio]] = [
      livrosEmbaralhados[indiceAleatorio],
      livrosEmbaralhados[indice],
    ];
  }

  return livrosEmbaralhados;
};


function Home() {
  const scrollRefDescobertas = useRef(null);
  const scrollRefMaisObras = useRef(null);

  const [obras, setObras] = useState([]);
  const [us, setUs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");

  // Busca as obras cadastradas no banco de dados
  const fetchDados = async () => {
    try {
      setLoading(true);

      const responseObra = await api.get("/obras");
      const livros = responseObra.data?.dados ?? [];
      setObras(embaralharLivros(livros));

    } catch (err) {
      console.error("Erro na requisição:", err.message);
      setErro("Não foi possível carregar os dados.");

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const usuario = JSON.parse(localStorage.getItem("usuario"));
    setUs(usuario);
  }, []);



  // Executa as buscas quando a página é aberta.
  useEffect(() => {
    fetchDados();
  }, []);

  // Controla a rolagem horizontal dos livros.
  const rolar = (referencia, direcao) => {
    referencia.current?.scrollBy({
      left: direcao * 400,
      behavior: "smooth",
    });
  };

  //estatus do loading 
  if (loading && obras.length === 0 && us.length === 0) return <p>Carregando os dados...</p>;
  if (erro) return <p style={{ color: "red" }}>{erro}</p>;

  return (
    <div className={styles.Conteiner}>

      <div className={styles.header}>
        <House />
        <h1>Início</h1>
      </div>

      <section className={styles.welcome}>

        <div className={styles.welcomeInfo}>

          <span className={styles.welcomeLabel}>
            SEJA BEM-VINDO AO READDUO
          </span>

          <h2>
            Olá, <span key={us.id} className={styles.distaque}>
              {us.nome}!
            </span>
          </h2>

          <p>
            Que tal continuar sua jornada literária hoje?
            Cada página lida é uma nova conquista!
          </p>

        </div>

      </section>

      <section>
        <h2>Descubra algo novo</h2>

        <div className={styles.areaLivros}>
          
          <button 
        type="button"
        className={`${styles.botaoScroll} ${styles.direitaScroll}`}
        onClick={() => rolar(scrollRefDescobertas, 1)}
        aria-label="Ver próximos livros"
        disabled={loading || obras.length === 0}>
          <ChevronRight size={22} aria-hidden="true" />
        </button>

        {loading ? (
          <p>Carregando...</p>
        ) : (
          <div className={styles.leitCard}
          ref={scrollRefDescobertas}>
            {obras.map((obra) => (
              <CardLivro
                key={obra.Ob_ID ?? obra.id}
                id={obra.Ob_ID ?? obra.id}
                titulo={obra.titulo ?? obra.Ob_titulo}
                autor={obra.autor ?? obra.Ob_autor ?? obra.Autor}
                tipo={obra.genero ?? obra.Genero}
                imagem={obra.imagem ?? obra.Ob_imagem ?? obra.Imagem}
                navigationState={obra}
              />
            ))}
          </div>
        )}
        
        <button 
        type="button"
        className={`${styles.botaoScroll} ${styles.esquerdaScroll}`}
        onClick={() => rolar(scrollRefDescobertas, -1)}
        aria-label="Ver livros anteriores"
        disabled={loading || obras.length === 0}>
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
      
      </ div>
        
        
      </section>

      <section>
        <h2>Mais Obras para você</h2>

        <div className={styles.areaLivros}>
          
          <button 
        type="button"
        className={`${styles.botaoScroll} ${styles.direitaScroll}`}
        onClick={() => rolar(scrollRefMaisObras, 1)}
        aria-label="Ver próximos livros"
        disabled={loading || obras.length === 0}>
          <ChevronRight size={22} aria-hidden="true" />
        </button>

        {loading ? (
          <p>Carregando...</p>
        ) : (
          <div className={styles.leitCard}
          ref={scrollRefMaisObras}>
            {obras.map((obra) => (
              <CardLivro
                key={obra.Ob_ID ?? obra.id}
                id={obra.Ob_ID ?? obra.id}
                titulo={obra.titulo ?? obra.Ob_titulo}
                autor={obra.autor ?? obra.Ob_autor ?? obra.Autor}
                tipo={obra.genero ?? obra.Genero}
                imagem={obra.imagem ?? obra.Ob_imagem ?? obra.Imagem}
                navigationState={obra}
              />
            ))}
          </div>
        )}
        
        <button 
        type="button"
        className={`${styles.botaoScroll} ${styles.esquerdaScroll}`}
        onClick={() => rolar(scrollRefMaisObras, -1)}
        aria-label="Ver livros anteriores"
        disabled={loading || obras.length === 0}>
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
      
      </ div>
        
        
      </section>

     

    </div>
  );
}

export default Home;
