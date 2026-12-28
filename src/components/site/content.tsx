import { Leaf, Mountain, Droplets, Trees, Building2, ClipboardCheck } from 'lucide-react';
export const services = [
 {title:'Licenciamento ambiental', icon:Leaf, text:'Segurança técnica em cada etapa da regularização do seu empreendimento.', items:['Análise de enquadramento ambiental','LAS/RAS e LAC 1','RCA/PCA e planos de monitoramento','Dispensas e regularizações','Gestão de condicionantes e prazos']},
 {title:'Mineração e ANM', icon:Mountain, text:'Da viabilidade à organização dos processos e estudos minerários.', items:['Apoio técnico em processos minerários','Compatibilização com uso superficiário','Caracterização de áreas e estruturas','Mapas, memoriais e croquis técnicos','Estudos ambientais e recuperação de áreas']},
 {title:'Recursos hídricos', icon:Droplets, text:'Uso da água com responsabilidade, planejamento e conformidade.', items:['Outorga de direito de uso da água','Cadastro de uso insignificante','Poços tubulares e relatórios de perfuração','Testes de bombeamento','Controle de hidrômetro e horímetro']},
 {title:'Rural e florestal', icon:Trees, text:'Soluções integradas para propriedades rurais e vegetação nativa.', items:['CAR/SICAR e retificação de CAR','Análise de APP e Reserva Legal','PRAD e PRADA','PUP e inventário florestal','Intervenção, compensação e recuperação ambiental']},
 {title:'Saneamento e empreendimentos', icon:Building2, text:'Apoio técnico para operar e crescer de forma sustentável.', items:['Planos e relatórios ambientais','Gestão de resíduos','Apoio a postos, loteamentos e indústrias','Regularização sanitária e ambiental']},
 {title:'Laudos e perícias', icon:ClipboardCheck, text:'Documentos fundamentados para decisões seguras e objetivas.', items:['Laudos técnicos ambientais e de uso do solo','Vistorias de campo','Perícia judicial ambiental e sanitária','Assistência técnica em processos','Pareceres, respostas técnicas e gestão documental']},
];
export const steps = [
 ['Diagnóstico inicial','Levantamos a atividade, a localização, os documentos existentes, o histórico do processo e o objetivo do cliente.'],
 ['Enquadramento e estratégia','Definimos o caminho técnico adequado: licença, outorga, intervenção, regularização, estudo ou laudo.'],
 ['Coleta e conferência','Conferimos documentos, imagens, dados de campo, mapas, matrículas, CAR e informações do empreendimento.'],
 ['Elaboração técnica','Produzimos estudos, relatórios, formulários, memoriais, mapas e todos os anexos necessários.'],
 ['Protocolo e acompanhamento','Organizamos o processo e acompanhamos pendências e informações complementares até a decisão.'],
 ['Pós-entrega','Orientamos o cliente sobre condicionantes e oferecemos suporte para ajustes, complementações e novas etapas.'],
];
export function pageHead(title:string, description:string) { return {meta:[{title:`${title} | MundoVivo Engenharia e Consultoria`},{name:'description',content:description},{property:'og:title',content:`${title} | MundoVivo`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}; }
