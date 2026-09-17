import "./FAQ.css";

const faqs = [

"How long does a project take?",

"Do you work internationally?",

"Can you work with agencies?",

"Do you sign NDAs?",

"What software do you use?"

];

export default function FAQ(){

return(

<section className="faq">

<h2>

COMMON QUESTIONS

</h2>

{faqs.map(question=>(

<div
key={question}
className="faqItem"
>

<span>

{question}

</span>

<span>

+

</span>

</div>

))}

</section>

);

}