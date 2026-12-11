import React from "react";
import mock02 from '../assets/images/ipbapp.png';
import mock08 from '../assets/images/smartCVA.png';
import mock09 from '../assets/images/agenda.png';
import mock10 from '../assets/images/DSC.png';
import ucontainerCover from '../assets/images/ucontainer.png';
import rotaFullCover from '../assets/images/rota-full.png';
import minhaGaragemCover from '../assets/images/minha-garagem-club.png';
import '../assets/styles/Project.scss';

function Project() {
    return(
    <>
    <div className="projects-container" id="projects">
        <h1>Projetos reais que já desenvolvi</h1>
        <p className="projects-subtitle">Fui o desenvolvedor principal responsável pelo desenvolvimento destes produtos em uso no mercado.</p>
        <div className="projects-grid">
            <div className="project">
                <a className="project-cover-link" href="https://www.ucontainer.com.br/index.html" target="_blank" rel="noreferrer"><img src={ucontainerCover} className="zoom project-cover" alt="Capa do UContainer" width="100%"/></a>
                <a href="https://www.ucontainer.com.br/index.html" target="_blank" rel="noreferrer"><h2>UContainer</h2></a>
                <p>Plataforma que conecta caminhoneiros a terminais de container em todo o Brasil. Motoristas encontram coletas próximas em tempo real, candidatam-se às cargas, confirmam entregas e recebem com segurança.</p>
            </div>
            <div className="project">
                <a className="project-cover-link" href="https://play.google.com/store/apps/details?id=br.com.approta&hl=pt_BR" target="_blank" rel="noreferrer"><img src={rotaFullCover} className="zoom project-cover project-cover--rota" alt="Capa do Rota Full" width="100%"/></a>
                <a href="https://play.google.com/store/apps/details?id=br.com.approta&hl=pt_BR" target="_blank" rel="noreferrer"><h2>Rota Full</h2></a>
                <p>Aplicativo de viagem que calcula rotas, mostra postos de combustível ao longo do caminho e compara preços por região em tempo real. Também permite registrar veículos, acompanhar o consumo e monitorar a economia em cada abastecimento.</p>
            </div>
            <div className="project">
                <a className="project-cover-link" href="https://www.minhagaragemclub.com/" target="_blank" rel="noreferrer"><img src={minhaGaragemCover} className="zoom project-cover" alt="Capa do Minha Garagem Club" width="100%"/></a>
                <a href="https://www.minhagaragemclub.com/" target="_blank" rel="noreferrer"><h2>Minha Garagem Club</h2></a>
                <p>Assistente do carro no WhatsApp. Ajuda a tirar dúvidas, receber lembretes, registrar manutenções e encontrar oficinas de confiança, com histórico organizado e painel para consulta.</p>
            </div>
        </div>
    </div>
    <div className="projects-container" id="personal-projects">
        <h1>Projetos Pessoais</h1>
        <div className="projects-grid">
            <div className="project">
                <a className="project-cover-link" href="https://github.com/Paulocarneiroo/DSCommerceFrontend?tab=readme-ov-file" target="_blank" rel="noreferrer"><img src={mock10} className="zoom project-cover" alt="Capa do DSCommerce" width="100%"/></a>
                <a href="https://github.com/Paulocarneiroo/DSCommerceFrontend?tab=readme-ov-file" target="_blank" rel="noreferrer"><h2>DSCommerce</h2></a>
                <p>DSCommerce é uma aplicação Full Stack de e-commerce desenvolvida com Spring Boot e React. O projeto simula uma loja virtual, com navegação, layout responsivo e consumo de dados dinâmicos do backend, aplicando boas práticas de desenvolvimento web.</p>
            </div>
            <div className="project">
                <a className="project-cover-link" href="https://github.com/Paulocarneiroo/Projeto-Agenda/tree/master" target="_blank" rel="noreferrer"><img src={mock08} className="zoom project-cover" alt="Capa do SmartCV Analyzer" width="100%"/></a>
                <a href="https://github.com/Paulocarneiroo/Projeto-Agenda/tree/master" target="_blank" rel="noreferrer"><h2>SmartCV Analyzer</h2></a>
                <p>Aplicação web para análise inteligente de currículos, que compara o perfil do candidato com os requisitos de uma vaga. A ferramenta realiza o upload de currículos em PDF e retorna um score de compatibilidade, além de pontos fortes e pontos de melhoria. O projeto foi desenvolvido com FastAPI no backend e Flutter Web no frontend.</p>
            </div>
            <div className="project">
                <a className="project-cover-link" href="https://github.com/Paulocarneiroo/Data-Pipeline" target="_blank" rel="noreferrer"><img src={mock09} className="zoom project-cover" alt="Capa do Projeto Agenda de Contatos" width="100%"/></a>
                <a href="https://github.com/Paulocarneiroo/Data-Pipeline" target="_blank" rel="noreferrer"><h2>Projeto Agenda de Contatos</h2></a>
                <p>Projeto de CRUD de Agenda de contatos desenvolvido para fins de estudo. O CRUD permite adicionar, remover, editar e listar contatos, além de poder criar e logar em uma conta. O projeto utiliza MongoDB como base de dados rodando em Docker.</p>
            </div>
            <div className="project">
                <a className="project-cover-link" href="https://github.com/Paulocarneiroo/2-IPB-APP" target="_blank" rel="noreferrer"><img src={mock02} className="zoom project-cover project-cover--ipb" alt="Capa do IPB Mobile App" width="100%"/></a>
                <a href="https://github.com/Paulocarneiroo/2-IPB-APP" target="_blank" rel="noreferrer"><h2>IPB Mobile App</h2></a>
                <p>Aplicativo desenvolvido em React Native com o propósito de centralizar recursos cristãos da Igreja Presbiteriana do Brasil (IPB) em um só lugar.
                    O app oferece acesso rápido à Bíblia Sagrada, Catecismo Maior de Westminster, Hinário Presbiteriano, Manual Presbiteriano e links úteis para membros e visitantes.</p>
            </div>
        </div>
    </div>
    </>
    );
}

export default Project;
