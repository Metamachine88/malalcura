import nodemailer from "nodemailer";
import { contact, fileLimitMessage, maxFileBytes, maxFiles } from "../../contact";

export const runtime = "nodejs";

const requestLimit = maxFileBytes + 256 * 1024;
const sendError = "Por ahora no pudimos enviar tu solicitud. Intenta de nuevo o escríbenos por correo.";

function invalid(error, status = 400) {
  return Response.json({ error }, { status });
}

export async function POST(request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.startsWith("multipart/form-data;") || !request.body) {
    return invalid("Revisa el formato de la solicitud.", 415);
  }

  let bytes = 0;
  if (Number(request.headers.get("content-length")) > requestLimit) {
    return invalid(`Revisa los adjuntos. ${fileLimitMessage}`, 413);
  }

  let form;
  try {
    const limitedBody = request.body.pipeThrough(new TransformStream({
      transform(chunk, controller) {
        bytes += chunk.byteLength;
        if (bytes > requestLimit) {
          controller.error(new Error("Solicitud demasiado grande"));
          return;
        }
        controller.enqueue(chunk);
      },
    }));
    form = await new Response(limitedBody, { headers: { "content-type": contentType } }).formData();
  } catch {
    return bytes > requestLimit
      ? invalid(`Revisa los adjuntos. ${fileLimitMessage}`, 413)
      : invalid("Revisa el formato de la solicitud.");
  }

  const name = String(form.get("name") ?? "").trim();
  const email = String(form.get("email") ?? "").trim();
  const phone = String(form.get("phone") ?? "").trim();
  const project = String(form.get("project") ?? "").trim();
  const files = form.getAll("attachments").filter((file) => file instanceof File && (file.name || file.size));

  if (form.get("website")) return invalid("Revisa los datos de tu solicitud.");
  if (!name || name.length > 120 || email.length > 254 || !/^[\w.!#$%&'*+/=?^`{|}~-]+@[a-z\d-]+(?:\.[a-z\d-]+)+$/i.test(email)
    || phone.length > 40 || !project || project.length > 5000) {
    return invalid("Revisa tu nombre, correo y descripción del proyecto.");
  }
  if (files.length > maxFiles || files.reduce((size, file) => size + file.size, 0) > maxFileBytes) {
    return invalid(`Revisa los adjuntos. ${fileLimitMessage}`, 413);
  }

  const host = process.env.SMTP_HOST || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER || contact.email;
  const pass = process.env.SMTP_PASSWORD;
  const secure = (process.env.SMTP_SECURE ?? String(port === 465)) === "true";
  if (!pass) return invalid(sendError, 503);

  try {
    const transport = nodemailer.createTransport({
      host,
      port,
      secure,
      requireTLS: !secure,
      auth: { user, pass },
      connectionTimeout: 10000,
      socketTimeout: 20000,
      disableFileAccess: true,
      disableUrlAccess: true,
    });
    const result = await transport.sendMail({
      from: { name: "Web Malalcura", address: user },
      to: contact.email,
      replyTo: { address: email },
      subject: "Nueva solicitud de cotización | Malalcura",
      text: [`Nombre: ${name}`, `Correo: ${email}`, `Teléfono: ${phone || "Sin indicar"}`, "", "Proyecto:", project].join("\n"),
      attachments: await Promise.all(files.map(async (file) => ({
        filename: file.name.replace(/[\/\\\x00-\x1f\x7f]/g, "_").slice(0, 200) || "adjunto",
        content: Buffer.from(await file.arrayBuffer()),
        contentType: "application/octet-stream",
      }))),
    });
    if (!result.accepted.includes(contact.email)) return invalid(sendError, 502);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Error SMTP en cotización", error.code ?? "UNKNOWN");
    return invalid(sendError, 502);
  }
}
