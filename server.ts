import 'dotenv/config';
import express from 'express';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const ALLOWED_TIME_SLOTS = new Set([
  '10:00 ~ 12:00',
  '12:00 ~ 14:00',
  '14:00 ~ 16:00',
  '16:00 ~ 18:00',
]);

const ALLOWED_UNIT_INTERESTS = new Set([
  '83㎡ A1 (4Bay 판상형)',
  '83㎡ A2 (실속형)',
  '83㎡ B (타워형)',
  '전체 타입 상담',
]);

interface ReservationPayload {
  name?: unknown;
  phone?: unknown;
  visitDate?: unknown;
  visitTime?: unknown;
  unitInterest?: unknown;
  memo?: unknown;
  agreed?: unknown;
  smsConsent?: unknown;
}

function formatKoreanPhone(digits: string): string {
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

function buildSolapiAuthHeader(apiKey: string, apiSecret: string): string {
  const date = new Date().toISOString();
  const salt = crypto.randomBytes(16).toString('hex');
  const signature = crypto
    .createHmac('sha256', apiSecret)
    .update(date + salt)
    .digest('hex');
  return `HMAC-SHA256 apiKey=${apiKey}, date=${date}, salt=${salt}, signature=${signature}`;
}

async function sendSolapiSms(
  to: string,
  from: string,
  text: string,
  apiKey: string,
  apiSecret: string,
): Promise<boolean> {
  const cleanTo = to.replace(/\D/g, '');
  const cleanFrom = from.replace(/\D/g, '');
  if (!cleanTo || !cleanFrom) return false;

  try {
    const response = await fetch('https://api.solapi.com/messages/v4/send', {
      method: 'POST',
      signal: AbortSignal.timeout(8000),
      headers: {
        'Content-Type': 'application/json',
        Authorization: buildSolapiAuthHeader(apiKey, apiSecret),
      },
      body: JSON.stringify({
        message: {
          to: cleanTo,
          from: cleanFrom,
          text,
        },
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '32kb' }));

  // Reservation + SMS notification endpoint
  app.post('/api/reservations', async (req, res) => {
    const body = (req.body ?? {}) as ReservationPayload;

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    if (name.length < 2 || name.length > 30) {
      res.status(400).json({ ok: false, error: '성함을 2자 이상 30자 이하로 입력해 주세요.' });
      return;
    }

    const rawPhone = typeof body.phone === 'string' ? body.phone.replace(/\D/g, '') : '';
    if (!/^01[016789]\d{7,8}$/.test(rawPhone)) {
      res.status(400).json({ ok: false, error: '올바른 휴대폰 번호(010-XXXX-XXXX)를 입력해 주세요.' });
      return;
    }

    const visitDate = typeof body.visitDate === 'string' ? body.visitDate.trim() : '';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(visitDate)) {
      res.status(400).json({ ok: false, error: '올바른 희망 방문일자를 선택해 주세요.' });
      return;
    }

    const visitTime =
      typeof body.visitTime === 'string' && ALLOWED_TIME_SLOTS.has(body.visitTime)
        ? body.visitTime
        : '14:00 ~ 16:00';

    const unitInterest =
      typeof body.unitInterest === 'string' && ALLOWED_UNIT_INTERESTS.has(body.unitInterest)
        ? body.unitInterest
        : '83㎡ A1 (4Bay 판상형)';

    const memo = typeof body.memo === 'string' ? body.memo.trim().slice(0, 200) : '';
    const agreed = body.agreed === true;
    const smsConsent = body.smsConsent !== false;

    if (!agreed) {
      res.status(400).json({ ok: false, error: '개인정보 수집 및 이용 동의가 필요합니다.' });
      return;
    }

    const formattedPhone = formatKoreanPhone(rawPhone);
    const reservationId = `TR-${Date.now().toString().slice(-6)}`;
    const reservation = {
      id: reservationId,
      name,
      phone: formattedPhone,
      visitDate,
      visitTime,
      unitInterest,
      memo,
      smsConsent,
      createdAt: new Date().toISOString(),
    };

    const reservationSmsText =
      `[방문예약]\n` +
      `이름: ${name}\n` +
      `전화번호: ${formattedPhone}\n` +
      `방문일자: ${visitDate}`;

    const apiKey = process.env.SOLAPI_API_KEY?.trim() || '';
    const apiSecret = process.env.SOLAPI_API_SECRET?.trim() || '';
    const senderPhone = process.env.SOLAPI_SENDER_PHONE?.trim() || '';
    const adminPhone = process.env.ADMIN_NOTIFY_PHONE?.trim() || '01026397525';
    const receiverPhoneDisplay = formatKoreanPhone(adminPhone.replace(/\D/g, ''));

    const isSmsConfigured = Boolean(apiKey && apiSecret && senderPhone);

    let adminSent = false;
    let customerSent = false;

    if (isSmsConfigured) {
      adminSent = await sendSolapiSms(
        adminPhone,
        senderPhone,
        reservationSmsText,
        apiKey,
        apiSecret,
      );

      if (smsConsent) {
        customerSent = await sendSolapiSms(
          rawPhone,
          senderPhone,
          reservationSmsText,
          apiKey,
          apiSecret,
        );
      }
    }

    res.status(201).json({
      ok: true,
      reservation,
      sms: {
        configured: isSmsConfigured,
        adminSent,
        customerSent,
        receiverPhone: receiverPhoneDisplay,
        smsText: reservationSmsText,
      },
    });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
