/**
 * Templates de e-mail do Apaixone-se — Saquarema
 *
 * Centraliza todos os HTMLs transacionais.
 * Para alterar o conteúdo, edite este arquivo; para cores, logo e rodapé, edite layout-email.ts.
 *
 * Padrão:
 *   - Topo, cores, logo e rodapé: layout-email.ts (mesmo padrão dos outros sites da Prefeitura)
 *   - Aqui ficam só os miolos de cada e-mail
 */

import { layoutEmail } from "./layout-email";

/** Estrutura base compartilhada por todos os templates: o layout padrão (topo, faixa de cores e rodapé com LAB-ISA). */
function baseLayout({
  title,
  preheader,
  body,
}: {
  title: string;
  preheader: string;
  body: string;
}): string {
  return layoutEmail({ tituloDocumento: title, previa: preheader, conteudoHtml: body });
}

// =========================================================
// TEMPLATE 1 — Verificação de E-mail
// =========================================================

export interface VerifyEmailTemplateParams {
  nome: string;
  codigo: string;
  verifyPageUrl: string;
}

export function buildVerifyEmailTemplate(
  params: VerifyEmailTemplateParams,
): { subject: string; text: string; html: string } {
  const { nome, codigo, verifyPageUrl } = params;

  const subject = "Confirme seu e-mail — Apaixone-se Saquarema";

  const text = [
    `Olá, ${nome}!`,
    ``,
    `Seu código de verificação é: ${codigo}`,
    ``,
    `Acesse ${verifyPageUrl} e insira o código acima para ativar sua conta.`,
    `Este código expira em 24 horas.`,
    ``,
    `Se você não criou essa conta, ignore este e-mail.`,
  ].join("\n");

  const digits = codigo.split("");
  const digitBoxes = digits
    .map(
      (d) =>
        `<td style="width:48px;height:56px;background:#eef9f8;border:2px solid #0d8a82;
            border-radius:10px;text-align:center;vertical-align:middle;
            font-size:28px;font-weight:700;font-family:monospace;color:#0a4f54;">
          ${d}
        </td>`,
    )
    .join("<td style='width:8px;'></td>");

  const html = baseLayout({
    title: subject,
    preheader: `${nome}, seu código de ativação da conta Apaixone-se é ${codigo}`,
    body: /* html */ `
      <!-- Saudão -->
      <h1 style="margin:0 0 6px;font-size:22px;font-weight:700;color:#0f172a;">Olá, ${nome}! 🌊</h1>
      <p style="margin:0 0 24px;font-size:15px;color:#475569;line-height:1.6;">
        Bem-vindo ao <strong>Apaixone-se Saquarema</strong>! Para ativar sua conta,
        insira o código abaixo na página de verificação:
      </p>

      <!-- Código OTP em caixas individuais -->
      <table cellpadding="0" cellspacing="0" border="0" style="margin:0 auto 28px;">
        <tr>
          ${digitBoxes}
        </tr>
      </table>

      <!-- Validade -->
      <table cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-bottom:28px;">
        <tr>
          <td style="background:#fff7ed;border-left:4px solid #f97316;border-radius:0 8px 8px 0;padding:12px 16px;">
            <p style="margin:0;font-size:14px;color:#7c2d12;">
              ⏰ Este código expira em <strong>24 horas</strong>.
            </p>
          </td>
        </tr>
      </table>

      <!-- Botão / link de acesso -->
      <p style="margin:0 0 8px;font-size:14px;color:#475569;">
        Acesse a página de verificação:
      </p>
      <table cellpadding="0" cellspacing="0" border="0">
        <tr>
          <td style="background:linear-gradient(90deg,#0a4f54,#0d8a82);border-radius:8px;">
            <a href="${verifyPageUrl}"
               style="display:inline-block;padding:12px 28px;font-size:14px;font-weight:600;
                      color:#ffffff;text-decoration:none;border-radius:8px;">
              Verificar meu e-mail
            </a>
          </td>
        </tr>
      </table>

      <p style="margin:24px 0 0;font-size:13px;color:#94a3b8;">
        Ou copie e cole este link no navegador:<br />
        <a href="${verifyPageUrl}" style="color:#0d8a82;word-break:break-all;">${verifyPageUrl}</a>
      </p>
    `,
  });

  return { subject, text, html };
}

// =========================================================
// TEMPLATE 2 — Recuperação de Senha
// =========================================================

export interface ForgotPasswordTemplateParams {
  codigo: string;
}

export function buildForgotPasswordTemplate(
  params: ForgotPasswordTemplateParams,
): { subject: string; text: string; html: string } {
  const { codigo } = params;

  const subject = "Recuperação de Senha — Apaixone-se Saquarema";

  const text = [
    `Olá!`,
    ``,
    `Recebemos uma solicitação para redefinir a sua senha.`,
    `Seu código de recuperação é: ${codigo}`,
    ``,
    `Este código expira em 30 minutos.`,
    `Se você não solicitou a recuperação, ignore este e-mail.`,
    ``,
    `Atenciosamente,`,
    `Equipe Apaixone-se`,
  ].join("\n");

  const digits = codigo.split("");
  const digitBoxes = digits
    .map(
      (d) =>
        `<td style="width:48px;height:56px;background:#fef3c7;border:2px solid #f59e0b;
            border-radius:10px;text-align:center;vertical-align:middle;
            font-size:28px;font-weight:700;font-family:monospace;color:#92400e;">
          ${d}
        </td>`,
    )
    .join("<td style='width:8px;'></td>");

  const html = baseLayout({
    title: subject,
    preheader: `Seu código de recuperação de senha é ${codigo} — válido por 30 minutos`,
    body: /* html */ `
      <!-- Saudão -->
      <h1 style="margin:0 0 6px;font-size:22px;font-weight:700;color:#0f172a;">Recuperação de Senha 🔑</h1>
      <p style="margin:0 0 24px;font-size:15px;color:#475569;line-height:1.6;">
        Recebemos uma solicitação para redefinir a senha da sua conta no
        <strong>Apaixone-se Saquarema</strong>. Use o código abaixo:
      </p>

      <!-- Código OTP em caixas individuais -->
      <table cellpadding="0" cellspacing="0" border="0" style="margin:0 auto 28px;">
        <tr>
          ${digitBoxes}
        </tr>
      </table>

      <!-- Validade -->
      <table cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-bottom:28px;">
        <tr>
          <td style="background:#fff7ed;border-left:4px solid #f97316;border-radius:0 8px 8px 0;padding:12px 16px;">
            <p style="margin:0;font-size:14px;color:#7c2d12;">
              ⏰ Este código expira em <strong>30 minutos</strong>. Não o compartilhe com ninguém.
            </p>
          </td>
        </tr>
      </table>

      <!-- Instruções -->
      <p style="margin:0;font-size:14px;color:#475569;line-height:1.6;">
        Acesse a página de redefinição de senha no site e insira o código acima
        junto com sua nova senha.
      </p>
    `,
  });

  return { subject, text, html };
}
