import React from "react";
import '@fortawesome/free-regular-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDocker, faReact, faNodeJs} from '@fortawesome/free-brands-svg-icons';
import { faBrain } from '@fortawesome/free-solid-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const WEB_STACK = [
    "Spring Boot",
    "React",
    "Java",
    "NodeJS",
    "TypeScript",
    "Fastify",
    "PostgreSQL",
    "SQL",
];

const DEVOPS_STACK = [
    "Git",
    "Docker",
    "AWS",
    "Linux",
    "Railway",
    "Vercel",
    "Netlify",
];

const MOBILE_STACK = [
    "React Native",
    "Expo",
    "JavaScript",
    "Google Play Console",
    "Apple Store Connect",
];

const AI_STACK = [
    "RAG",
    "LLMs",
    "Prompt Engineering",
    "NLP",
    "APIs de IA",
    "OpenAI",
    "Grok bot",
];

function Expertise(){
    return (
    <div className="container" id="expertise">
        <div className="skills-container">
            <h1>Competências</h1>
            <div className="skills-grid">
                <div className="skill">
                    <FontAwesomeIcon icon={faNodeJs} size="3x"/>
                    <h3>Full Stack Web Development</h3>
                    <p>Desenvolvi uma variedade de aplicações web do zero utilizando tecnologias modernas como Spring Boot e React. Possuo forte domínio do ciclo de vida de desenvolvimento de software (SDLC).</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {WEB_STACK.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faDocker} size="3x"/>
                    <h3>DevOps & Automation</h3>
                    <p>Após a conclusão do desenvolvimento, apoio na estruturação de práticas DevOps, incluindo testes automatizados, pipelines de CI/CD e automação de deploy, assegurando um Go-Live estável e escalável.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {DEVOPS_STACK.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faReact} size="3x"/>
                    <h3>Mobile Development</h3>
                    <p>Desenvolvo aplicações mobile com React Native, cobrindo o ciclo completo: prototipação da interface, componentização, navegação entre telas, consumo de APIs, persistência local, testes e geração de builds para Android.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {MOBILE_STACK.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>

                <div className="skill">
                    <FontAwesomeIcon icon={faBrain} size="3x"/>
                    <h3>Artificial Intelligence</h3>
                    <p>Aplico Inteligência Artificial em produtos reais, como assistentes conversacionais. Integro modelos de linguagem, processamento de linguagem natural e APIs de IA para transformar dados em respostas úteis e automatizar tarefas.</p>
                    <div className="flex-chips">
                        <span className="chip-title">Tech stack:</span>
                        {AI_STACK.map((label, index) => (
                            <Chip key={index} className='chip' label={label} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default Expertise;