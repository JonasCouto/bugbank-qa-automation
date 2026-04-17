const criarUsuario = (massa) => {
  if (!massa.email || !massa.email.includes('@')) {
    return massa;
  }

  const sufixo = Date.now();
  const [localPart, domain] = massa.email.split('@');

  return {
    ...massa,
    email: `${localPart}+${sufixo}@${domain}`,
  };
};

module.exports = {
  criarUsuario,
};
