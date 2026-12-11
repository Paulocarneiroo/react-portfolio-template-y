import React, { FormEvent, useState } from 'react';
import '../assets/styles/Contact.scss';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import TextField from '@mui/material/TextField';

const DESTINATION_EMAIL = 'contatodevpaulo073@gmail.com';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildMailto(name: string, email: string, message: string) {
  const subject = encodeURIComponent(`Mensagem do portfólio — ${name}`);
  const body = encodeURIComponent(
    `Olá, meu nome é ${name}.\nMeu email: ${email}\n\n${message}`
  );
  return `mailto:${DESTINATION_EMAIL}?subject=${subject}&body=${body}`;
}

function Contact() {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');

  const [nameError, setNameError] = useState<string>('');
  const [emailError, setEmailError] = useState<string>('');
  const [messageError, setMessageError] = useState<string>('');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [mailtoHref, setMailtoHref] = useState<string>('');

  const validate = () => {
    const nextNameError = name.trim() === '' ? 'Por favor, insira seu nome' : '';
    const nextEmailError =
      email.trim() === ''
        ? 'Por favor, insira seu email'
        : !EMAIL_PATTERN.test(email.trim())
          ? 'Por favor, insira um email válido'
          : '';
    const nextMessageError = message.trim() === '' ? 'Por favor, escreva sua mensagem' : '';

    setNameError(nextNameError);
    setEmailError(nextEmailError);
    setMessageError(nextMessageError);

    return nextNameError === '' && nextEmailError === '' && nextMessageError === '';
  };

  const sendEmail = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatusMessage('');
    setMailtoHref('');

    if (!validate()) {
      return;
    }

    const href = buildMailto(name.trim(), email.trim(), message.trim());
    const link = document.createElement('a');
    link.href = href;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    link.remove();

    setMailtoHref(href);
    setStatusMessage(
      'Seu aplicativo de email foi aberto com a mensagem pronta para envio a partir do seu endereço.'
    );
  };

  return (
    <div id="contact">
      <div className="items-container">
        <div className="contact_wrapper">
          <h1>Vamos conversar?</h1>
          <p>Tem um projeto esperando para sair do papel? Vamos colaborar e torná-lo realidade!</p>
          <Box
            component="form"
            noValidate
            autoComplete="off"
            className="contact-form"
            onSubmit={sendEmail}
          >
            <div className="form-flex">
              <TextField
                required
                id="contact-name"
                name="name"
                label="Seu Nome"
                placeholder="Qual seu nome?"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (nameError) {
                    setNameError(e.target.value.trim() === '' ? 'Por favor, insira seu nome' : '');
                  }
                }}
                error={nameError !== ''}
                helperText={nameError}
              />
              <TextField
                required
                id="contact-email"
                name="email"
                type="email"
                label="Seu email"
                placeholder="Como posso te responder?"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) {
                    const value = e.target.value.trim();
                    setEmailError(
                      value === ''
                        ? 'Por favor, insira seu email'
                        : !EMAIL_PATTERN.test(value)
                          ? 'Por favor, insira um email válido'
                          : ''
                    );
                  }
                }}
                error={emailError !== ''}
                helperText={emailError}
              />
            </div>
            <TextField
              required
              id="contact-message"
              name="message"
              label="Mensagem"
              placeholder="Envie-me quaisquer dúvidas ou perguntas."
              multiline
              rows={10}
              className="body-form"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (messageError) {
                  setMessageError(e.target.value.trim() === '' ? 'Por favor, escreva sua mensagem' : '');
                }
              }}
              error={messageError !== ''}
              helperText={messageError}
            />
            {statusMessage !== '' && (
              <p className="form-status" role="status">
                {statusMessage}{' '}
                {mailtoHref !== '' && (
                  <a href={mailtoHref}>Clique aqui para abrir o email novamente.</a>
                )}
              </p>
            )}
            <Button type="submit" variant="contained" endIcon={<SendIcon />}>
              Enviar
            </Button>
          </Box>
        </div>
      </div>
    </div>
  );
}

export default Contact;
