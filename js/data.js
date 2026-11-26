/* Conteúdo editável da clínica em um único lugar. */
const PETVIDA_DATA = {
  clinic: {
    name: "PetCamp Clínica Veterinária",
    shortName: "PetCamp",
    location: "Sena Madureira – AC",
    address: "Rua das Castanheiras, 245 — Centro, Sena Madureira – AC",
    phoneDisplay: "(68) 99999-9999",
    whatsapp: "5568999999999",
    hours: [
      { days: "Segunda a sexta", open: "08:00", close: "18:00" },
      { days: "Sábado", open: "08:00", close: "12:00" },
      { days: "Domingo", closed: true }
    ],
    mapUrl: "https://maps.google.com/?q=Rua+das+Castanheiras+245+Sena+Madureira+AC"
  },
  services: [
    { id: "banho", name: "Banho e higiene", description: "Banho cuidadoso e escovação para deixar seu pet limpo, confortável e tranquilo.", image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=900&q=85", alt: "Golden retriever sendo escovado após o banho", icon: "assets/img/icon-bath.svg" },
    { id: "tosa", name: "Tosa", description: "Cuidado com a pelagem e o visual, sempre respeitando o conforto do seu pet.", image: "https://images.unsplash.com/photo-1782022491533-267c13b410bf?auto=format&fit=crop&w=900&q=85", alt: "Cão recebendo cuidados de pelagem em um ambiente de banho e tosa", icon: "assets/img/icon-scissors.svg" },
    { id: "vacinacao", name: "Vacinação", description: "Proteção e prevenção para acompanhar cada fase da vida do seu animal.", image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=900&q=85", alt: "Profissional veterinário examinando um cão com cuidado", icon: "assets/img/icon-shield.svg" },
    { id: "consulta", name: "Consulta veterinária", description: "Acompanhamento atencioso da saúde e do bem-estar do seu melhor amigo.", image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=85", alt: "Cão recebendo atenção durante uma consulta veterinária", icon: "assets/img/icon-stethoscope.svg" }
  ],
  steps: [
    { title: "Escolha o serviço", description: "Selecione banho, tosa, vacinação ou consulta veterinária." },
    { title: "Conte o básico", description: "Informe tutor, pet, contato e o dia e horário que prefere." },
    { title: "Revise e envie", description: "Confira tudo e envie sua solicitação para a equipe pelo WhatsApp." }
  ],
  requestTimes: ["08:00", "09:30", "11:00", "13:30", "15:00", "16:30"],
  faqs: [
    { question: "O horário fica confirmado quando eu envio?", answer: "Ainda não. O site envia uma solicitação pelo WhatsApp. A equipe da PetVida conversa com você para confirmar a disponibilidade." },
    { question: "Preciso criar uma conta?", answer: "Não. Você só informa os dados básicos do tutor e do pet para que a equipe possa responder." },
    { question: "Posso tirar uma dúvida antes de solicitar?", answer: "Sim. Use o botão do WhatsApp para conversar com a equipe da clínica." }
  ]
};
