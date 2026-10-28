import "./ConversationCards.css";

const cards = [

{
title:"START A PROJECT",

description:
"Products, websites, brands, immersive experiences and everything in between.",

button:"Begin Project",

href:"mailto:akira@novaversecreatives.com"
},

{
title:"BOOK A CONSULTATION",

description:
"UX reviews, design direction, product strategy and creative feedback.",

button:"Schedule Conversation",

href:"mailto:akira@novaversecreatives.com"
},

{
title:"COLLABORATE",

description:
"Studios, agencies, developers and creative partners are always welcome.",

button:"Let's Collaborate",

href:"mailto:akira@novaversecreatives.com"
}

];

export default function ConversationCards(){

return(

<section className="conversation">

{cards.map(card=>(

<a
className="conversationCard"
href={card.href}
key={card.title}
>

<h2>{card.title}</h2>

<p>{card.description}</p>

<span>

{card.button} &rarr;

</span>

</a>

))}

</section>

);

}
