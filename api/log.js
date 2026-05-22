// API/LOG.JS

export default async function handler(req, res) {

  if(req.method !== 'POST'){
    return res.status(405).json({
      erro:'Método não permitido'
    });
  }

  const dados = req.body;

  console.log("NOVO ACESSO");
  console.log("Login:", dados.login);
  console.log("IP:", req.headers['x-forwarded-for']);
  console.log("Dispositivo:", req.headers['user-agent']);
  console.log("Horário:", new Date().toLocaleString());

  res.status(200).json({
    mensagem:'Recebido'
  });

}