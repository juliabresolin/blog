const DAYS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'] as const

// "Bom sábado", "Boa segunda"... Sábado e domingo são masculinos; os outros dias, femininos.
export function greetingFor(date: Date) {
  const day = date.getDay()
  return { salutation: day === 0 || day === 6 ? 'Bom' : 'Boa', day: DAYS[day] }
}

// Mesmo cálculo, como texto para o script inline do index.html, que corrige a
// saudação antes da primeira pintura (o HTML é gerado no build, num dia qualquer).
export const greetingInlineScript = `(function(){var d=new Date().getDay();var n=${JSON.stringify(DAYS)};var s=document.getElementById('g-sal'),a=document.getElementById('g-day');if(s)s.textContent=(d===0||d===6)?'Bom':'Boa';if(a)a.textContent=n[d];})();`
