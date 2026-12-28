import { createFileRoute } from '@tanstack/react-router';
import { PageIntro, ContactBanner } from '@/components/site/layout';
import { steps, pageHead } from '@/components/site/content';
export const Route=createFileRoute('/metodologia')({head:()=>pageHead('Metodologia','Um fluxo simples, controlado e rastreável, do diagnóstico inicial ao pós-entrega.'),component:Method});
function Method(){return <><PageIntro label="COMO TRABALHAMOS" title="Do primeiro diagnóstico à entrega final." text="Um fluxo simples, controlado e rastreável para que você saiba onde está e qual é o próximo passo."/><section className="container steps-list">{steps.map(([title,text],i)=><article key={title}><span className="step-number">0{i+1}</span><div><h2>{title}</h2><p>{text}</p></div></article>)}<blockquote>“Cada dado utilizado deve ter origem, coerência e finalidade dentro do processo.”<span>Nosso compromisso com a rastreabilidade.</span></blockquote></section><ContactBanner/></>}
